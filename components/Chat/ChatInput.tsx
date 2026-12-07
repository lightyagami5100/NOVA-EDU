import {
  IconArrowDown,
  IconBolt,
  IconFileTypePdf,
  IconPaperclip,
  IconPhoto,
  IconPlayerStop,
  IconRepeat,
  IconSend,
  IconMicrophone,
  IconX,
} from '@tabler/icons-react';
import {
  KeyboardEvent,
  MutableRefObject,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import * as React from 'react';

import { useTranslation } from 'next-i18next';
import toast from 'react-hot-toast';

import { Message } from '@/types/chat';
import { Prompt } from '@/types/prompt';

import HomeContext from '@/pages/api/home/home.context';

import { PromptList } from './PromptList';
import { VariableModal } from './VariableModal';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useSoundEffects } from '@/hooks/useSoundEffects';

interface Props {
  onSend: (message: Message, imagesBase64?: string[]) => void;
  onRegenerate: () => void;
  onScrollDownClick: () => void;
  stopConversationRef: MutableRefObject<boolean>;
  textareaRef: MutableRefObject<HTMLTextAreaElement | null>;
  showScrollDownButton: boolean;
}

export const ChatInput = ({
  onSend,
  onRegenerate,
  onScrollDownClick,
  stopConversationRef,
  textareaRef,
  showScrollDownButton,
}: Props) => {
  const { t } = useTranslation('chat');

  const {
    state: { selectedConversation, messageIsStreaming, prompts },

    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const [content, setContent] = useState<string>();
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showPromptList, setShowPromptList] = useState(false);
  const [activePromptIndex, setActivePromptIndex] = useState(0);
  const [promptInputValue, setPromptInputValue] = useState('');
  const [variables, setVariables] = useState<string[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [attachedFile, setAttachedFile] = useState<Message['file'] | null>(null);
  const [attachedImages, setAttachedImages] = useState<string[]>([]);
  const [isParsingFile, setIsParsingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sound Effects
  const { playClick, playHover, playSend } = useSoundEffects();

  // Voice Recognition Hook
  const { isListening, transcript, startListening, stopListening, resetTranscript } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setContent((prev) => (prev ? prev + ' ' + transcript : transcript));
      resetTranscript();
    }
  }, [transcript, resetTranscript]);

  const toggleListening = () => {
    playClick();
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const promptListRef = useRef<HTMLUListElement | null>(null);

  const filteredPrompts = React.useMemo(() => prompts.filter((prompt) =>
    prompt.name.toLowerCase().includes(promptInputValue.toLowerCase()),
  ), [prompts, promptInputValue]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;

    setContent(value);
    updatePromptListVisibility(value);
  };


  const handleFileAttach = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const rawBase64 = result.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
        setAttachedImages([rawBase64]);
        setAttachedFile({
          name: file.name,
          size: file.size,
          type: file.type,
          metadata: { kind: 'image', preview: 'Image attached for vision analysis' },
        });
        toast.success(`Attached image: ${file.name}`);
      };
      reader.readAsDataURL(file);
      return;
    }

    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      setIsParsingFile(true);
      try {
        const buf = await file.arrayBuffer();
        const res = await fetch('/api/parse-pdf', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/pdf',
            'x-file-name': encodeURIComponent(file.name),
          },
          body: buf,
        });
        if (res.status === 413) {
          toast.error('PDF exceeds the 4.5 MB cloud serverless limit. Try a smaller chapter/excerpt.');
          return;
        }
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          toast.error(data?.message || 'Could not parse PDF');
        } else {
          setAttachedImages([]);
          setAttachedFile({
            name: file.name,
            size: file.size,
            type: file.type,
            metadata: {
              kind: 'pdf',
              pages: data.pages,
              title: data.info?.title,
              contentText: data.text,
              preview: `${data.pages} pages extracted`,
            },
          });
          toast.success(`Extracted ${data.pages} pages from ${file.name}`);
        }
      } catch {
        toast.error('Failed to upload PDF');
      } finally {
        setIsParsingFile(false);
      }
      return;
    }

    // Plain text / markdown / csv
    const text = await file.text();
    setAttachedImages([]);
    setAttachedFile({
      name: file.name,
      size: file.size,
      type: file.type || 'text/plain',
      metadata: {
        kind: 'text',
        contentText: text.slice(0, 30000),
        preview: `${text.length} chars attached`,
      },
    });
    toast.success(`Attached: ${file.name}`);
  };

  const handleSend = () => {
    if (messageIsStreaming) {
      return;
    }

    if (!content?.trim() && !attachedFile) {
      toast.error(t('Please enter a message') || 'Please enter a message');
      return;
    }

    const finalContent =
      content?.trim() ||
      (attachedFile ? `Please analyze the attached file: ${attachedFile.name}` : '');

    playSend();
    onSend(
      {
        role: 'user',
        content: finalContent,
        ...(attachedFile ? { file: attachedFile } : {}),
      },
      attachedImages.length > 0 ? attachedImages : undefined
    );
    setContent('');
    setAttachedFile(null);
    setAttachedImages([]);

    if (window.innerWidth < 640 && textareaRef && textareaRef.current) {
      textareaRef.current.blur();
    }
  };

  const handleStopConversation = () => {
    stopConversationRef.current = true;
    setTimeout(() => {
      stopConversationRef.current = false;
    }, 1000);
  };

  const isMobile = () => {
    const userAgent =
      typeof window.navigator === 'undefined' ? '' : navigator.userAgent;
    const mobileRegex =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i;
    return mobileRegex.test(userAgent);
  };

  const handleInitModal = () => {
    const selectedPrompt = filteredPrompts[activePromptIndex];
    if (selectedPrompt) {
      setContent((prevContent) => {
        const newContent = prevContent?.replace(
          /\/\w*$/,
          selectedPrompt.content,
        );
        return newContent;
      });
      handlePromptSelect(selectedPrompt);
    }
    setShowPromptList(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (showPromptList) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActivePromptIndex((prevIndex) =>
          prevIndex < filteredPrompts.length - 1 ? prevIndex + 1 : prevIndex,
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActivePromptIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : prevIndex,
        );
      } else if (e.key === 'Tab') {
        e.preventDefault();
        setActivePromptIndex((prevIndex) =>
          prevIndex < filteredPrompts.length - 1 ? prevIndex + 1 : 0,
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleInitModal();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setShowPromptList(false);
      } else {
        setActivePromptIndex(0);
      }
    } else if (e.key === 'Enter' && !isTyping && !isMobile() && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    } else if (e.key === '/' && e.metaKey) {
      e.preventDefault();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      // Clear input
      e.preventDefault();
      setContent('');
    } else if (e.key === 'Escape') {
      // Blur input
      e.preventDefault();
      if (textareaRef && textareaRef.current) {
        textareaRef.current.blur();
      }
    } else if (e.key === 'ArrowUp' && !content && !messageIsStreaming) {
      // Recall last user message into composer
      const lastUser = selectedConversation?.messages
        .slice()
        .reverse()
        .find((m) => m.role === 'user');
      if (lastUser) {
        setContent(lastUser.content);
        setTimeout(() => {
          if (textareaRef && textareaRef.current) {
            textareaRef.current.selectionStart = textareaRef.current.value.length;
            textareaRef.current.selectionEnd = textareaRef.current.value.length;
          }
        }, 0);
      }
    }
  };

  const parseVariables = (content: string) => {
    const regex = /{{(.*?)}}/g;
    const foundVariables = [];
    let match;

    while ((match = regex.exec(content)) !== null) {
      foundVariables.push(match[1]);
    }

    return foundVariables;
  };

  const updatePromptListVisibility = useCallback((text: string) => {
    const match = text.match(/\/\w*$/);

    if (match) {
      setShowPromptList(true);
      setPromptInputValue(match[0].slice(1));
    } else {
      setShowPromptList(false);
      setPromptInputValue('');
    }
  }, []);

  const handlePromptSelect = (prompt: Prompt) => {
    const parsedVariables = parseVariables(prompt.content);
    setVariables(parsedVariables);

    if (parsedVariables.length > 0) {
      setIsModalVisible(true);
    } else {
      setContent((prevContent) => {
        const updatedContent = prevContent?.replace(/\/\w*$/, prompt.content);
        return updatedContent;
      });
      updatePromptListVisibility(prompt.content);
    }
  };

  const handleSubmit = (updatedVariables: string[]) => {
    const newContent = content?.replace(/{{(.*?)}}/g, (match, variable) => {
      const index = variables.indexOf(variable);
      return updatedVariables[index];
    });

    setContent(newContent);

    if (textareaRef && textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  useEffect(() => {
    if (promptListRef.current) {
      promptListRef.current.scrollTop = activePromptIndex * 30;
    }
  }, [activePromptIndex]);

  useEffect(() => {
    if (textareaRef && textareaRef.current) {
      textareaRef.current.style.height = 'inherit';
      textareaRef.current.style.height = `${textareaRef.current?.scrollHeight}px`;
      textareaRef.current.style.overflow = `${textareaRef?.current?.scrollHeight > 400 ? 'auto' : 'hidden'
        }`;
    }
  }, [content, textareaRef]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        promptListRef.current &&
        !promptListRef.current.contains(e.target as Node)
      ) {
        setShowPromptList(false);
      }
    };

    window.addEventListener('click', handleOutsideClick);

    return () => {
      window.removeEventListener('click', handleOutsideClick);
    };
  }, []);

  return (
    <div className="absolute bottom-6 left-0 w-full bg-transparent px-4 pb-2 z-50">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        {messageIsStreaming && (
          <button
            className="mb-3 flex w-fit items-center gap-2 rounded-full apple-glass-pill py-2 px-5 text-xs font-medium text-slate-800 dark:text-slate-200 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
            onClick={handleStopConversation}
          >
            <IconPlayerStop size={14} stroke={2} className="text-red-500" /> {t('Stop Generating')}
          </button>
        )}

        {!messageIsStreaming &&
          selectedConversation &&
          selectedConversation.messages.length > 0 && (
            <button
              className="mb-3 flex w-fit items-center gap-2 rounded-full apple-glass-pill py-2 px-5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
              onClick={onRegenerate}
            >
              <IconRepeat size={14} stroke={2} /> {t('Regenerate response')}
            </button>
          )}

        <div className="relative flex w-full flex-col rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/95 dark:bg-[#12151c]/90 shadow-xl backdrop-blur-2xl p-2 transition-all duration-200 focus-within:border-slate-400 dark:focus-within:border-white/25 focus-within:shadow-2xl">
          {attachedFile && (
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 mb-1.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                {attachedFile.metadata?.kind === 'image' ? (
                  <IconPhoto className="w-4 h-4 text-sky-500 shrink-0" />
                ) : (
                  <IconFileTypePdf className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                <span className="font-semibold text-slate-800 dark:text-white truncate">
                  {attachedFile.name}
                </span>
                {attachedFile.metadata?.preview && (
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                    ({attachedFile.metadata.preview})
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setAttachedFile(null);
                  setAttachedImages([]);
                }}
                className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-slate-500"
                title="Remove attachment"
              >
                <IconX className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="flex w-full items-end gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt,.md,.csv,image/*"
              className="hidden"
              onChange={handleFileAttach}
            />
            <button
              type="button"
              disabled={isParsingFile}
              onClick={() => fileInputRef.current?.click()}
              title="Attach PDF textbook, notes, or handwritten image"
              className="p-2 mb-1 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors disabled:opacity-40"
            >
              {isParsingFile ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-sky-500 border-t-transparent" />
              ) : (
                <IconPaperclip size={18} stroke={1.8} />
              )}
            </button>

            <textarea
              ref={textareaRef}
              className="m-0 flex-1 resize-none border-0 bg-transparent px-2 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-0 transition-all font-sans leading-relaxed"
              style={{
                resize: 'none',
                bottom: `${textareaRef?.current?.scrollHeight}px`,
                maxHeight: '400px',
                overflow: `${textareaRef.current && textareaRef.current.scrollHeight > 400
                  ? 'auto'
                  : 'hidden'
                  }`,
              }}
              placeholder={
                t('Ask Nova AI anything about FBISE curriculum, lesson plans, or past papers...') || ''
              }
              value={content}
              rows={1}
              onCompositionStart={() => setIsTyping(true)}
              onCompositionEnd={() => setIsTyping(false)}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />

            <div className="flex items-center gap-1 pb-1 pr-1">
              <button
                className={`p-2 rounded-xl transition-all duration-150 ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse' : 'text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'}`}
                onClick={toggleListening}
                title={isListening ? 'Stop listening' : 'Voice dictation'}
                type="button"
              >
                <IconMicrophone size={18} stroke={1.8} />
              </button>

              <button
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm hover:opacity-90 active:scale-95 transition-all duration-150 disabled:opacity-20 disabled:cursor-not-allowed"
                onClick={handleSend}
                disabled={(!content?.trim() && !attachedFile) && !messageIsStreaming}
                type="button"
              >
                {messageIsStreaming ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-400 border-t-transparent"></div>
                ) : (
                  <IconSend size={16} stroke={2.2} />
                )}
              </button>
            </div>
          </div>



          {showScrollDownButton && (
            <div className="absolute bottom-12 right-0 lg:bottom-0 lg:-right-10">
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 shadow-card hover:shadow-hover border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition-all duration-200 hover:scale-110 group"
                onClick={onScrollDownClick}
              >
                <IconArrowDown size={18} stroke={1.5} className="group-hover:translate-y-0.5 transition-transform duration-200" />
              </button>
            </div>
          )}

          {showPromptList && filteredPrompts.length > 0 && (
            <div className="absolute bottom-12 w-full">
              <PromptList
                activePromptIndex={activePromptIndex}
                prompts={filteredPrompts}
                onSelect={handleInitModal}
                onMouseOver={setActivePromptIndex}
                promptListRef={promptListRef}
              />
            </div>
          )}



          {isModalVisible && (
            <VariableModal
              prompt={filteredPrompts[activePromptIndex]}
              variables={variables}
              onSubmit={handleSubmit}
              onClose={() => setIsModalVisible(false)}
            />
          )}


        </div>
      </div>
      <div className="pt-2 text-center text-[10px] text-gray-400 dark:text-gray-500">
      </div>
    </div>
  );
};
