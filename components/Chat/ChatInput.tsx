import {
  IconArrowDown,
  IconBolt,
  IconPlayerStop,
  IconRepeat,
  IconSend,
  IconMicrophone,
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


  const handleSend = () => {
    if (messageIsStreaming) {
      return;
    }

    if (!content) {
      alert(t('Please enter a message'));
      return;
    }

    playSend();
    onSend({ role: 'user', content });
    setContent('');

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
          prevIndex < prompts.length - 1 ? prevIndex + 1 : prevIndex,
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActivePromptIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : prevIndex,
        );
      } else if (e.key === 'Tab') {
        e.preventDefault();
        setActivePromptIndex((prevIndex) =>
          prevIndex < prompts.length - 1 ? prevIndex + 1 : 0,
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
            className="mb-4 flex w-fit items-center gap-3 rounded-full bg-white dark:bg-[#1a2332] py-2 px-6 text-sm font-medium text-gray-900 dark:text-white shadow-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all border border-gray-200 dark:border-primary-500/30 backdrop-blur-md"
            onClick={handleStopConversation}
          >
            <IconPlayerStop size={16} stroke={2} /> {t('Stop Generating')}
          </button>
        )}

        {!messageIsStreaming &&
          selectedConversation &&
          selectedConversation.messages.length > 0 && (
            <button
              className="mb-4 flex w-fit items-center gap-3 rounded-none bg-panel py-2 px-6 text-sm font-mono text-acid border border-acid shadow-[0_0_10px_rgba(208,0,255,0.2)] hover:bg-acid hover:text-black transition-all"
              onClick={onRegenerate}
            >
              <IconRepeat size={16} stroke={2} /> {t('REGENERATE_RESPONSE')}
            </button>
          )}

        <div className="relative flex w-full flex-col rounded-2xl border border-primary-500/30 bg-[#0e1728]/70 shadow-[0_0_20px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-200 group focus-within:border-primary-500/60 focus-within:bg-[#0e1728]/80 focus-within:shadow-[0_0_25px_rgba(168,85,247,0.15)]">
          <div
            className="absolute left-3 top-3 rounded-none p-2 text-primary-500 opacity-100 transition-all duration-200"
          >
            <span className="font-mono font-bold text-lg">{'>'}</span>
          </div>
          <textarea
            ref={textareaRef}
            className="m-0 w-full resize-none border-0 bg-transparent p-0 py-3 pr-10 pl-10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-transparent transition-all duration-200 md:py-4 md:pl-10 md:pr-12 font-mono"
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
              t('ENTER_COMMAND...') || ''
            }
            value={content}
            rows={1}
            onCompositionStart={() => setIsTyping(true)}
            onCompositionEnd={() => setIsTyping(false)}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />

          <button
            className="absolute right-3 top-3 rounded-none p-2 text-primary-500 hover:bg-acid hover:text-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group border border-transparent hover:border-acid"
            onClick={handleSend}
          >
            {messageIsStreaming ? (
              <div className="h-4 w-4 animate-spin rounded-full border-t-2 border-acid"></div>
            ) : (
              <div className="font-mono font-bold text-xs tracking-widest">SEND</div>
            )}
          </button>

          <button
            className={`absolute right-14 top-3 rounded-none p-2 transition-all duration-200 group border border-transparent hover:border-acid ${isListening ? 'text-red-500 animate-pulse border-red-500' : 'text-primary-500 hover:bg-acid hover:text-black'}`}
            onClick={toggleListening}
            title={isListening ? "Stop listening" : "Start listening"}
          >
            <IconMicrophone size={18} />
          </button>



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
