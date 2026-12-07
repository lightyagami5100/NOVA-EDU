import {
  IconClearAll,
  IconClipboard,
  IconLayoutSidebarLeftExpand,
  IconPlayerPause,
  IconPlayerPlay,
  IconSettings,
  IconSparkles,
} from '@tabler/icons-react';
import {
  MutableRefObject,
  memo,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import toast, { Toast } from 'react-hot-toast';

import { useTranslation } from 'next-i18next';

import { DEFAULT_MAX_CONTEXT_MESSAGES, DEFAULT_NUM_PREDICT, DEFAULT_NUM_CTX, DEFAULT_REPEAT_PENALTY, DEFAULT_TOP_P, DEFAULT_SYSTEM_PROMPT } from '@/utils/app/const';
import { getEndpoint } from '@/utils/app/api';
import {
  saveConversation,
  saveConversations,
  updateConversation,
} from '@/utils/app/conversation';
import { throttle } from '@/utils/data/throttle';

import { ChatBody, Conversation, Message } from '@/types/chat';

import HomeContext from '@/pages/api/home/home.context';

import Spinner from '../Spinner';
import { ChatInput } from './ChatInput';
import { ChatLoader } from './ChatLoader';
import { ErrorMessageDiv } from './ErrorMessageDiv';
import { ModelSelect } from './ModelSelect';
import { SystemPrompt } from './SystemPrompt';
import { TemperatureSlider } from './Temperature';
import { MemoizedChatMessage } from './MemoizedChatMessage';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { getSettings } from '@/utils/app/settings';
import { EDUCATIONAL_PERSONAS } from '@/data/educationalPresets';



interface Props {
  stopConversationRef: MutableRefObject<boolean>;
}

export const Chat = memo(({ stopConversationRef }: Props) => {
  const { t } = useTranslation('chat');
  const {
    state: {
      selectedConversation,
      conversations,
      models,
      messageIsStreaming,
      modelError,
      loading,
      prompts,
      longTermMemory,
      schoolName,
      selectedGrade,
      pendingChatPrompt,
      showChatbar,
      showPromptbar,
    },
    handleUpdateConversation,
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const [currentMessage, setCurrentMessage] = useState<Message>();
  const [autoScrollEnabled, setAutoScrollEnabled] = useState<boolean>(true);
  const [autoScrollLocked, setAutoScrollLocked] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showScrollDownButton, setShowScrollDownButton] =
    useState<boolean>(false);
  const [activePersonaId, setActivePersonaId] = useState<string>('socratic-tutor');

  const { playReceive } = useSoundEffects();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const buildPromptFromMessages = useCallback((messages: Message[]) => {
    const MAX_CONTEXT_MESSAGES = DEFAULT_MAX_CONTEXT_MESSAGES;
    const recentMessages = messages.slice(-MAX_CONTEXT_MESSAGES);

    const lines: string[] = [];
    for (const m of recentMessages) {
      const role = m.role === 'assistant' ? 'Assistant' : 'User';
      const text = (m.content || '').trim();
      if (text) lines.push(`${role}: ${text}`);
      const attach = m?.file?.metadata?.contentText;
      const fname = m?.file?.name;
      if (attach && fname && m.role === 'user') {
        lines.push(`[Attachment: ${fname}]\n${attach}`);
      }
    }
    return lines.join('\n\n');
  }, []);

  const copyConversation = useCallback(async () => {
    try {
      if (!selectedConversation) return;
      const text = buildPromptFromMessages(selectedConversation.messages);
      if (!text) {
        toast.success(t('Nothing to copy') || 'Nothing to copy');
        return;
      }
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        toast.success(t('Copied conversation') || 'Copied conversation');
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        toast.success(t('Copied conversation') || 'Copied conversation');
      }
    } catch (e) {
      toast.error(t('Failed to copy') || 'Failed to copy');
    }
  }, [selectedConversation, buildPromptFromMessages, t]);

  const showErrorToast = useCallback(
    (
      title: string,
      detail?: string,
      onRetry?: () => void,
    ) => {
      toast.custom((t: Toast) => (
        <div
          className={`max-w-[540px] w-[92vw] md:w-[540px] rounded-lg border border-red-300 bg-white text-red-700 shadow-lg dark:border-red-800/40 dark:bg-[#2a2b32] dark:text-red-300 ${t.visible ? 'animate-enter' : 'animate-leave'
            }`}
        >
          <div className="px-4 py-3">
            <div className="font-semibold mb-1">{title}</div>
            {detail && (
              <div className="text-sm opacity-80 break-words whitespace-pre-wrap">
                {detail}
              </div>
            )}
            <div className="mt-3 flex gap-2">
              {onRetry && (
                <button
                  className="rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700 transition-colors"
                  onClick={() => {
                    toast.dismiss(t.id);
                    onRetry();
                  }}
                >
                  Retry
                </button>
              )}
              <button
                className="rounded-md border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors"
                onClick={() => toast.dismiss(t.id)}
              >
                Dismiss
              </button>
              {detail && typeof navigator !== 'undefined' && navigator.clipboard && (
                <button
                  className="ml-auto rounded-md border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors"
                  onClick={() => navigator.clipboard.writeText(detail)}
                >
                  Copy details
                </button>
              )}
            </div>
          </div>
        </div>
      ), { duration: 8000 });
    },
    [],
  );

  const handleSend = useCallback(
    async (message: Message, deleteCount = 0, imagesBase64?: string[]) => {
      if (selectedConversation) {
        let updatedConversation: Conversation;
        if (deleteCount) {
          const updatedMessages = [...selectedConversation.messages];
          for (let i = 0; i < deleteCount; i++) {
            updatedMessages.pop();
          }
          updatedConversation = {
            ...selectedConversation,
            messages: [...updatedMessages, message],
          };
        } else {
          updatedConversation = {
            ...selectedConversation,
            messages: [...selectedConversation.messages, message],
          };
        }
        homeDispatch({
          field: 'selectedConversation',
          value: updatedConversation,
        });
        homeDispatch({ field: 'loading', value: true });
        homeDispatch({ field: 'messageIsStreaming', value: true });
        // Build a stable transcript with roles and any user attachments inline
        const visiblePrompt = buildPromptFromMessages(updatedConversation.messages);

        // Inject Campus Context & Long Term Memory if available
        const campusContext = `[CAMPUS CONTEXT]: Institution: ${schoolName || 'Army Public School and College Pothwar'} | Active Grade: Class ${selectedGrade || '10'}th (FBISE National Curriculum). Format math formulas in LaTeX ($...$ or $$...$$).`;
        let systemPrompt = updatedConversation.prompt
          ? `${updatedConversation.prompt}\n\n${campusContext}`
          : campusContext;
        if (longTermMemory && longTermMemory.trim().length > 0) {
          systemPrompt += `\n\n[USER MEMORY / FACTS]:\n${longTermMemory}\n[END MEMORY]`;
        }

        const settings = typeof window !== 'undefined' ? getSettings() : undefined;
        const chatBody: ChatBody = {
          model: updatedConversation.model?.name || 'llama3.2:latest',
          system: systemPrompt,
          prompt: visiblePrompt,
          images: imagesBase64 && imagesBase64.length ? imagesBase64 : undefined,
          cloudAI: settings?.cloudAI,
          options: {
            temperature: updatedConversation.temperature,
            num_predict: DEFAULT_NUM_PREDICT,
            num_ctx: DEFAULT_NUM_CTX,
            repeat_penalty: DEFAULT_REPEAT_PENALTY,
            top_p: DEFAULT_TOP_P,
          },
        };
        const endpoint = getEndpoint();
        let body;
        body = JSON.stringify({
          ...chatBody,
        });
        const controller = new AbortController();
        let response: Response;
        try {
          response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            signal: controller.signal,
            body,
          });
          if (!response.ok) {
            homeDispatch({ field: 'loading', value: false });
            homeDispatch({ field: 'messageIsStreaming', value: false });
            let title = 'Request failed';
            let detail: string | undefined;
            try {
              const err = await response.json();
              title = err?.error || title;
              detail = [err?.message, err?.suggestion].filter(Boolean).join('\n');
            } catch { }
            if (!navigator.onLine) {
              detail = (detail ? detail + '\n' : '') + 'You appear to be offline.';
            }
            showErrorToast(title, detail, () => handleSend(message, 1));
            return;
          }
          const data = response.body;
          if (!data) {
            homeDispatch({ field: 'loading', value: false });
            homeDispatch({ field: 'messageIsStreaming', value: false });
            showErrorToast('Empty response', 'No data received from API.', () => handleSend(message, 1));
            return;
          }
          if (!false) {
            if (updatedConversation.messages.length === 1) {
              const { content } = message;
              const customName =
                content.length > 30 ? content.substring(0, 30) + '...' : content;
              updatedConversation = {
                ...updatedConversation,
                name: customName,
              };
            }
            homeDispatch({ field: 'loading', value: false });
            const reader = data.getReader();
            const decoder = new TextDecoder();
            let done = false;
            let isFirst = true;
            let text = '';
            while (!done) {
              if (stopConversationRef.current === true) {
                controller.abort();
                done = true;
                break;
              }
              const { value, done: doneReading } = await reader.read();
              done = doneReading;
              const chunkValue = decoder.decode(value);
              text += chunkValue;
              if (isFirst) {
                isFirst = false;
                playReceive(); // Play notification sound
                const updatedMessages: Message[] = [
                  ...updatedConversation.messages,
                  { role: 'assistant', content: chunkValue },
                ];
                updatedConversation = {
                  ...updatedConversation,
                  messages: updatedMessages,
                };
                homeDispatch({
                  field: 'selectedConversation',
                  value: updatedConversation,
                });
              } else {
                const updatedMessages: Message[] =
                  updatedConversation.messages.map((message, index) => {
                    if (index === updatedConversation.messages.length - 1) {
                      return {
                        ...message,
                        content: text,
                      };
                    }
                    return message;
                  });
                updatedConversation = {
                  ...updatedConversation,
                  messages: updatedMessages,
                };
                homeDispatch({
                  field: 'selectedConversation',
                  value: updatedConversation,
                });
              }
            }
            saveConversation(updatedConversation);
            const updatedConversations: Conversation[] = conversations.map(
              (conversation) => {
                if (conversation.id === selectedConversation.id) {
                  return updatedConversation;
                }
                return conversation;
              },
            );
            if (updatedConversations.length === 0) {
              updatedConversations.push(updatedConversation);
            }
            homeDispatch({ field: 'conversations', value: updatedConversations });
            saveConversations(updatedConversations);
            homeDispatch({ field: 'messageIsStreaming', value: false });
          } else {
            const { answer } = await response.json();
            const updatedMessages: Message[] = [
              ...updatedConversation.messages,
              { role: 'assistant', content: answer },
            ];
            updatedConversation = {
              ...updatedConversation,
              messages: updatedMessages,
            };
            homeDispatch({
              field: 'selectedConversation',
              value: updatedConversation,
            });
            saveConversation(updatedConversation);
            const updatedConversations: Conversation[] = conversations.map(
              (conversation) => {
                if (conversation.id === selectedConversation.id) {
                  return updatedConversation;
                }
                return conversation;
              },
            );
            if (updatedConversations.length === 0) {
              updatedConversations.push(updatedConversation);
            }
            homeDispatch({ field: 'conversations', value: updatedConversations });
            saveConversations(updatedConversations);
            homeDispatch({ field: 'loading', value: false });
            homeDispatch({ field: 'messageIsStreaming', value: false });
          }
        } catch (err) {
          homeDispatch({ field: 'loading', value: false });
          homeDispatch({ field: 'messageIsStreaming', value: false });
          if ((err as any)?.name === 'AbortError') {
            // Silently ignore manual aborts
            return;
          }
          const msg = (err as any)?.message || 'Unexpected error';
          const detail = !navigator.onLine
            ? `${msg}\nYou appear to be offline.`
            : msg;
          showErrorToast('Request error', detail, () => handleSend(message, 1));
          return;
        }
      }
    },
    [
      conversations,
      selectedConversation,
      stopConversationRef,
      homeDispatch,
      showErrorToast,
    ],
  );

  const scrollToBottom = useCallback(() => {
    if (autoScrollEnabled) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      textareaRef.current?.focus();
    }
  }, [autoScrollEnabled]);

  const handleScroll = () => {
    if (chatContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } =
        chatContainerRef.current;
      const bottomTolerance = 30;

      if (scrollTop + clientHeight < scrollHeight - bottomTolerance) {
        setAutoScrollEnabled(false);
        setShowScrollDownButton(true);
      } else {
        if (!autoScrollLocked) {
          setAutoScrollEnabled(true);
        }
        setShowScrollDownButton(false);
      }
    }
  };

  const handleScrollDown = () => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: 'smooth',
    });
  };

  const handleSettings = () => {
    setShowSettings(!showSettings);
  };

  const onClearAll = () => {
    if (
      confirm(t<string>('Are you sure you want to clear all messages?')) &&
      selectedConversation
    ) {
      handleUpdateConversation(selectedConversation, {
        key: 'messages',
        value: [],
      });
    }
  };

  const toggleAutoScroll = () => {
    setAutoScrollLocked((locked) => {
      const next = !locked;
      if (next) {
        setAutoScrollEnabled(false);
      }
      return next;
    });
  };

  const scrollDown = () => {
    if (autoScrollEnabled) {
      messagesEndRef.current?.scrollIntoView(true);
    }
  };
  const throttledScrollDown = throttle(scrollDown, 250);

  useEffect(() => {
    throttledScrollDown();
    selectedConversation &&
      setCurrentMessage(
        selectedConversation.messages[selectedConversation.messages.length - 2],
      );
  }, [selectedConversation, throttledScrollDown]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setAutoScrollEnabled(entry.isIntersecting);
        if (entry.isIntersecting) {
          textareaRef.current?.focus();
        }
      },
      {
        root: null,
        threshold: 0.5,
      },
    );
    const messagesEndElement = messagesEndRef.current;
    if (messagesEndElement) {
      observer.observe(messagesEndElement);
    }
    return () => {
      if (messagesEndElement) {
        observer.unobserve(messagesEndElement);
      }
    };
  }, [messagesEndRef]);

  const handleInputSend = useCallback((message: Message, imagesBase64?: string[]) => {
    setCurrentMessage(message);
    handleSend(message, 0, imagesBase64);
  }, [handleSend]);

  const handleRegenerate = useCallback(() => {
    if (currentMessage) {
      handleSend(currentMessage, 2);
    }
  }, [currentMessage, handleSend]);

  // Consume cross-workspace Socratic / Catch-Up / Textbook prompts
  useEffect(() => {
    if (!pendingChatPrompt || !selectedConversation) return;
    const { prompt, systemPrompt, personaId, autoSend } = pendingChatPrompt;
    homeDispatch({ field: 'pendingChatPrompt', value: null });
    if (personaId) setActivePersonaId(personaId);

    if (systemPrompt) {
      handleUpdateConversation(selectedConversation, {
        key: 'prompt',
        value: systemPrompt,
      });
    }

    if (autoSend !== false) {
      setTimeout(() => {
        handleSend({ role: 'user', content: prompt }, 0);
      }, 60);
    }
  }, [pendingChatPrompt, selectedConversation, homeDispatch, handleUpdateConversation, handleSend]);

  const activePersona =
    EDUCATIONAL_PERSONAS.find((p) => p.id === activePersonaId) || EDUCATIONAL_PERSONAS[0];
  const hasCloudConfigured =
    typeof window !== 'undefined' && Boolean(getSettings().cloudAI?.apiKey?.trim());
  const aiEngineReady = models.length > 0 || hasCloudConfigured;

  return (
    <div className="relative flex-1 overflow-hidden bg-[var(--canvas-bg)] flex flex-col">
      <>
        <div
          className="max-h-full overflow-x-hidden overflow-y-auto select-text pb-32"
          ref={chatContainerRef}
          onScroll={handleScroll}
        >
          {selectedConversation?.messages.length === 0 ? (
            <>
              <div className="mx-auto flex flex-col space-y-5 md:space-y-6 px-4 pt-6 md:pt-10 sm:max-w-[660px]">
                {/* Quick mobile sidebar toggles */}
                <div className="flex items-center justify-between sm:hidden">
                  <button
                    type="button"
                    onClick={() => homeDispatch({ field: 'showChatbar', value: !showChatbar })}
                    className="apple-glass-pill px-3 py-1.5 text-xs flex items-center gap-1.5"
                  >
                    <IconLayoutSidebarLeftExpand className="w-3.5 h-3.5" />
                    History
                  </button>
                  <button
                    type="button"
                    onClick={() => homeDispatch({ field: 'showPromptbar', value: !showPromptbar })}
                    className="apple-glass-pill px-3 py-1.5 text-xs flex items-center gap-1.5"
                  >
                    <IconSparkles className="w-3.5 h-3.5" />
                    Prompts
                  </button>
                </div>

                <div className="text-center space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full apple-glass-pill text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${aiEngineReady ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span>FBISE Class {selectedGrade}th • Neural Core</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Nova Edu Assistant
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                    {models.length > 0
                      ? 'Ask questions across Federal Board textbooks, attach PDFs/images, or activate an educational persona below.'
                      : hasCloudConfigured
                      ? 'Connected via Cloud AI fallback. Select a persona or starter prompt below.'
                      : 'Local Ollama offline — connect Ollama on port 11434 or add a Cloud AI key in Settings.'}
                  </p>
                </div>

                {models.length > 0 && (
                  <div className="apple-glass-card p-5 rounded-2xl w-full max-w-xl mx-auto space-y-4">
                    <div className="space-y-1 border-b border-slate-200/60 dark:border-white/[0.08] pb-3">
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Model & Parameters</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Configure your active model and response creativity</p>
                    </div>

                    <div className="space-y-4">
                      <ModelSelect />

                      <SystemPrompt
                        conversation={selectedConversation}
                        prompts={prompts}
                        onChangePrompt={(prompt) =>
                          handleUpdateConversation(selectedConversation, {
                            key: 'prompt',
                            value: prompt,
                          })
                        }
                      />

                      <TemperatureSlider
                        label={t('Temperature')}
                        onChangeTemperature={(temperature) =>
                          handleUpdateConversation(selectedConversation, {
                            key: 'temperature',
                            value: temperature,
                          })
                        }
                      />
                    </div>
                  </div>
                )}

                <div className="apple-glass-card p-5 rounded-2xl w-full max-w-xl mx-auto space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/[0.08] pb-2.5">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                      FBISE Educational Personas
                    </span>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      Active: {activePersona.title}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {EDUCATIONAL_PERSONAS.map((p) => {
                      const isSelected = activePersonaId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setActivePersonaId(p.id);
                            handleUpdateConversation(selectedConversation, {
                              key: 'prompt',
                              value: p.systemPrompt,
                            });
                            toast.success(`Activated: ${p.title}`);
                          }}
                          className={`p-3 rounded-xl border text-left transition-all space-y-1 group active:scale-[0.99] ${
                            isSelected
                              ? 'bg-sky-500/10 dark:bg-sky-500/20 border-sky-500/40 ring-1 ring-sky-500/30'
                              : 'apple-glass-subtle border-slate-200/70 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1.5 font-semibold text-xs text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300">
                            <span className="flex items-center gap-1.5 truncate">
                              <span>{p.icon}</span>
                              <span className="truncate">{p.title}</span>
                            </span>
                            {isSelected && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-sky-500 text-white font-mono">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-tight">
                            {p.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Starter Suggestions for Selected Persona */}
                  <div className="pt-2 border-t border-slate-200/60 dark:border-white/[0.08] space-y-2">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Quick Starters ({activePersona.title}):
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activePersona.starterSuggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSend({ role: 'user', content: suggestion }, 0)}
                          className="apple-glass-pill px-3 py-1.5 text-xs text-left text-slate-700 dark:text-slate-200 hover:border-sky-500/50 transition-all active:scale-95"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>

          ) : (
            <>
              <div className="sticky top-0 z-10 flex justify-between items-center bg-white/80 dark:bg-[#090a0f]/80 border-b border-slate-200/80 dark:border-white/[0.08] py-2 px-4 backdrop-blur-xl text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => homeDispatch({ field: 'showChatbar', value: !showChatbar })}
                    className="sm:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
                    title="Toggle chat history"
                  >
                    <IconLayoutSidebarLeftExpand size={15} />
                  </button>
                  <span className="text-slate-400 dark:text-slate-500 font-medium">{t('Model')}:</span>
                  <span className="text-slate-900 dark:text-white font-semibold truncate max-w-[140px]">
                    {selectedConversation?.model?.name || 'Cloud / Offline'}
                  </span>
                </div>
                <div className="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 dark:text-slate-500 font-medium">{t('Temp')}:</span>
                  <span className="text-slate-900 dark:text-white font-mono tabular-nums font-semibold">{selectedConversation?.temperature}</span>
                </div>
                <div className="flex items-center gap-1 ml-4">
                  <button
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    onClick={handleSettings}
                    title={t('Settings') as string || 'Settings'}
                  >
                    <IconSettings size={15} />
                  </button>
                  <button
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    onClick={copyConversation}
                    title={t('Copy messages') as string || 'Copy messages'}
                  >
                    <IconClipboard size={15} />
                  </button>
                  <button
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    onClick={onClearAll}
                    title={t('Clear all') as string || 'Clear all'}
                  >
                    <IconClearAll size={15} />
                  </button>
                  <button
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    onClick={toggleAutoScroll}
                    title={autoScrollLocked ? (t('Enable auto-scroll') as string || 'Enable auto-scroll') : (t('Disable auto-scroll') as string || 'Disable auto-scroll')}
                  >
                    {autoScrollLocked ? (
                      <IconPlayerPlay size={15} />
                    ) : (
                      <IconPlayerPause size={15} />
                    )}
                  </button>
                </div>
              </div>
              {showSettings && (
                <div className="flex flex-col space-y-6 md:mx-auto md:max-w-xl md:gap-6 md:py-4 md:pt-8 lg:max-w-2xl lg:px-0 xl:max-w-3xl animate-slide-down">
                  <div className="apple-glass-card p-6 rounded-2xl">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Model Settings</h3>
                    <ModelSelect />
                  </div>
                </div>
              )}

              <div className="space-y-3 py-2">
                {selectedConversation?.messages.map((message, index) => (
                  <MemoizedChatMessage
                    key={index}
                    message={message}
                    messageIndex={index}
                    onEdit={(editedMessage) => {
                      const currentMessage = selectedConversation.messages[index];
                      const deleteCount = selectedConversation.messages.length - index;
                      handleSend(editedMessage, deleteCount);
                    }}
                    onSend={(message) => handleSend(message, 0)}
                  />
                ))}
              </div>

              {loading && <ChatLoader />}

              <div
                className="h-[180px] bg-transparent"
                ref={messagesEndRef}
              />
            </>
          )}
        </div>

        <ChatInput
          stopConversationRef={stopConversationRef}
          textareaRef={textareaRef}
          onSend={handleInputSend}
          onScrollDownClick={handleScrollDown}
          onRegenerate={handleRegenerate}
          showScrollDownButton={showScrollDownButton}
        />
      </>
    </div>
  );
});
Chat.displayName = 'Chat';
