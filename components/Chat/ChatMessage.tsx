import {
  IconCheck,
  IconCopy,
  IconEdit,
  IconRobot,
  IconTrash,
  IconUser,
  IconFileTypePdf,
  IconVolume,
  IconPlayerStop,
} from '@tabler/icons-react';
import { FC, memo, useContext, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

import { useTranslation } from 'next-i18next';

import { updateConversation } from '@/utils/app/conversation';

import { Message } from '@/types/chat';

import HomeContext from '@/pages/api/home/home.context';

import { CodeBlock } from '../Markdown/CodeBlock';
import { MemoizedReactMarkdown } from '../Markdown/MemoizedReactMarkdown';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

import { renderKatexToHtml } from '@/utils/app/katexRender';

import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

export interface Props {
  message: Message;
  messageIndex: number;
  onEdit?: (editedMessage: Message) => void;
  onSend?: (message: Message) => void;
}

export const ChatMessage: FC<Props> = memo(({ message, messageIndex, onEdit, onSend }) => {
  const { t } = useTranslation('chat');

  const {
    state: { selectedConversation, conversations, currentMessage, messageIsStreaming },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [messageContent, setMessageContent] = useState(message.content);
  const [messagedCopied, setMessageCopied] = useState(false);

  const { isSpeaking, speak, cancel } = useTextToSpeech();
  const [isMessageSpeaking, setIsMessageSpeaking] = useState(false);

  useEffect(() => {
    if (!isSpeaking) {
      setIsMessageSpeaking(false);
    }
  }, [isSpeaking]);

  const handleSpeak = () => {
    if (isMessageSpeaking) {
      cancel();
      setIsMessageSpeaking(false);
    } else {
      speak(message.content);
      setIsMessageSpeaking(true);
    }
  };


  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const toggleEditing = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessageContent(event.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'inherit';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const handleEditMessage = () => {
    if (message.content != messageContent) {
      if (selectedConversation && onEdit) {
        onEdit({ ...message, content: messageContent });
      }
    }
    setIsEditing(false);
  };

  const handleDeleteMessage = () => {
    if (!selectedConversation) return;

    const { messages } = selectedConversation;
    const findIndex = messages.findIndex((elm) => elm === message);

    if (findIndex < 0) return;

    const deleteCount =
      findIndex < messages.length - 1 &&
      messages[findIndex + 1].role === 'assistant'
        ? 2
        : 1;

    const updatedMessages = [
      ...messages.slice(0, findIndex),
      ...messages.slice(findIndex + deleteCount),
    ];

    const updatedConversation = {
      ...selectedConversation,
      messages: updatedMessages,
    };

    const { single, all } = updateConversation(
      updatedConversation,
      conversations,
    );
    homeDispatch({ field: 'selectedConversation', value: single });
    homeDispatch({ field: 'conversations', value: all });
  };

  const handlePressEnter = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !isTyping && !e.shiftKey) {
      e.preventDefault();
      handleEditMessage();
    }
  };

  const copyOnClick = () => {
    if (!navigator.clipboard) return;

    navigator.clipboard.writeText(message.content).then(() => {
      setMessageCopied(true);
      toast.success((t('Copied message') as string) || 'Copied message');
      setTimeout(() => {
        setMessageCopied(false);
      }, 2000);
    });
  };

  useEffect(() => {
    setMessageContent(message.content);
  }, [message.content]);


  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'inherit';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [isEditing]);

  return (
    <div
      className={`group md:px-4 mb-6`}
      style={{ overflowWrap: 'anywhere' }}
    >
      <div className={`relative m-auto flex p-4 text-base md:max-w-2xl md:gap-4 lg:max-w-2xl lg:px-4 xl:max-w-3xl rounded-2xl border backdrop-blur-md transition-all duration-200 ${message.role === 'assistant'
        ? 'bg-white/90 dark:bg-[#12151c]/80 border-slate-200/80 dark:border-white/[0.08] shadow-sm'
        : 'bg-slate-100/90 dark:bg-white/[0.05] border-slate-200/60 dark:border-white/[0.06] flex-row-reverse'
        }`}>
        <div className="min-w-[36px] flex justify-center pt-0.5">
          {message.role === 'assistant' ? (
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm">
              <IconRobot size={18} stroke={1.8} />
            </div>
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-200">
              <IconUser size={18} stroke={1.8} />
            </div>
          )}
        </div>

        <div className="prose mt-[-2px] w-full dark:prose-invert">
          {message.role === 'user' ? (
            <div className="flex w-full">
              {isEditing ? (
                <div className="flex w-full flex-col">
                  <textarea
                    ref={textareaRef}
                    className="w-full resize-none whitespace-pre-wrap border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 p-3 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    value={messageContent}
                    onChange={handleInputChange}
                    onKeyDown={handlePressEnter}
                    onCompositionStart={() => setIsTyping(true)}
                    onCompositionEnd={() => setIsTyping(false)}
                    style={{
                      fontFamily: 'inherit',
                      fontSize: 'inherit',
                      lineHeight: 'inherit',
                      margin: '0',
                      overflow: 'hidden',
                    }}
                  />

                  <div className="mt-4 flex justify-center space-x-3">
                    <button
                      className="px-6 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-medium transition-all duration-200 shadow-card hover:shadow-hover disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={handleEditMessage}
                      disabled={messageContent.trim().length <= 0}
                    >
                      {t('Save & Submit') as string || 'Save & Submit'}
                    </button>
                    <button
                      className="px-6 py-2 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium transition-all duration-200"
                      onClick={() => {
                        setMessageContent(message.content);
                        setIsEditing(false);
                      }}
                    >
                      {t('Cancel') as string || 'Cancel'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                  {message.file && (
                    <div className="mb-2 inline-flex items-center gap-2 px-3 py-1.5 bg-slate-200/50 dark:bg-white/[0.06] border border-slate-300/60 dark:border-white/10 rounded-xl">
                      <IconFileTypePdf size={16} className="text-red-500" />
                      <div className="text-sm">
                        <div className="font-medium text-slate-900 dark:text-white">
                          {message.file.name}
                        </div>
                        {message.file.metadata && (
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {message.file.metadata.pages && `${message.file.metadata.pages} PGS`}
                            {message.file.metadata.title && ` • ${message.file.metadata.title}`}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  <div className="prose whitespace-pre-wrap dark:prose-invert font-sans max-w-none text-slate-900 dark:text-slate-100">
                    {message.content}
                  </div>
                </div>
              )}

              {!isEditing && (
                <div className="md:-mr-8 ml-1 md:ml-0 flex flex-col md:flex-row gap-2 md:gap-1 items-center md:items-start justify-end md:justify-start">
                  <button
                    className="invisible group-hover:visible focus:visible text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 group/tooltip"
                    onClick={handleSpeak}
                    title={isMessageSpeaking ? "Stop speaking" : "Speak message"}
                  >
                    {isMessageSpeaking ? (
                      <IconPlayerStop size={18} stroke={1.5} className="text-red-500 animate-pulse" />
                    ) : (
                      <IconVolume size={18} stroke={1.5} className="group-hover/tooltip:scale-125 transition-transform duration-200" />
                    )}
                  </button>
                  <button
                    className="invisible group-hover:visible focus:visible text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 group/tooltip"
                    onClick={toggleEditing}
                    title={`${t('Edit message') || 'Edit message'}`}
                  >
                    <IconEdit size={18} stroke={1.5} className="group-hover/tooltip:rotate-12 transition-transform duration-200" />
                  </button>
                  <button
                    className="invisible group-hover:visible focus:visible text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 group/tooltip"
                    onClick={copyOnClick}
                    title={`${t('Copy message') || 'Copy message'}`}
                  >
                    <IconCopy size={18} stroke={1.5} className="group-hover/tooltip:scale-125 transition-transform duration-200" />
                  </button>
                  <button
                    className="invisible group-hover:visible focus:visible text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 hover:scale-110 group/tooltip"
                    onClick={handleDeleteMessage}
                    title={`${t('Delete message') || 'Delete message'}`}
                  >
                    <IconTrash size={18} stroke={1.5} className="group-hover/tooltip:rotate-12 transition-transform duration-200" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-row">
              <MemoizedReactMarkdown
                className="prose dark:prose-invert flex-1 max-w-none"
                remarkPlugins={[remarkGfm, remarkMath]}
                components={{
                  pre({ children }: any) {
                    return <>{children}</>;
                  },
                  code({ node, className, children, ...props }: any) {
                    if ((className || '').includes('language-math')) {
                      const isDisplay = (className || '').includes('math-display');
                      const tex = String(children).replace(/\n$/, '').replace('`▍`', '').replace('▍', '');
                      const html = renderKatexToHtml(tex, isDisplay);
                      return isDisplay ? (
                        <div
                          className="my-3 overflow-x-auto py-1 text-center"
                          dangerouslySetInnerHTML={{ __html: html }}
                        />
                      ) : (
                        <span
                          className="inline-block align-middle"
                          dangerouslySetInnerHTML={{ __html: html }}
                        />
                      );
                    }
                    const match = /language-(\w+)/.exec(className || '');
                    const inline = !match && !String(children).includes('\n');
                    const childrenArray = Array.isArray(children) ? children : [children];
                    if (childrenArray.length) {
                      if (childrenArray[0] === '▍') {
                        return <span className="animate-pulse cursor-default mt-1">▍</span>
                      }

                      if (typeof childrenArray[0] === 'string') {
                        childrenArray[0] = childrenArray[0].replace("`▍`", "▍");
                      }
                    }



                    return !inline ? (
                      <CodeBlock
                        key={`code-${messageIndex}-${(match && match[1]) || 'txt'}`}
                        language={(match && match[1]) || ''}
                        value={String(children).replace(/\n$/, '')}
                        {...props}
                      />
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                  table({ children }) {
                    return (
                      <table className="border-collapse border border-black px-3 py-1 dark:border-white">
                        {children}
                      </table>
                    );
                  },
                  th({ children }) {
                    return (
                      <th className="break-words border border-black bg-gray-500 px-3 py-1 text-white dark:border-white">
                        {children}
                      </th>
                    );
                  },
                  td({ children }) {
                    return (
                      <td className="break-words border border-black px-3 py-1 dark:border-white">
                        {children}
                      </td>
                    );
                  },
                }}
              >
                {`${message.content.split('[SUGGESTION:')[0]}${messageIsStreaming && messageIndex == (selectedConversation?.messages.length ?? 0) - 1 ? '`▍`' : ''
                  }`}
              </MemoizedReactMarkdown>

              <div className="md:-mr-8 ml-1 md:ml-0 flex flex-col md:flex-row gap-2 md:gap-1 items-center md:items-start justify-end md:justify-start">
                <button
                  className="invisible group-hover:visible focus:visible text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 group/tooltip"
                  onClick={handleSpeak}
                  title={isMessageSpeaking ? "Stop speaking" : "Speak message"}
                >
                  {isMessageSpeaking ? (
                    <IconPlayerStop size={18} stroke={1.5} className="text-red-500 animate-pulse" />
                  ) : (
                    <IconVolume size={18} stroke={1.5} className="group-hover/tooltip:scale-125 transition-transform duration-200" />
                  )}
                </button>
                {messagedCopied ? (
                  <div className="p-2 rounded-xl bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 animate-scale-in">
                    <IconCheck size={18} stroke={1.5} />
                  </div>
                ) : (
                  <button
                    className="invisible group-hover:visible focus:visible text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 group/tooltip"
                    onClick={copyOnClick}
                    title={`${t('Copy message') || 'Copy message'}`}
                  >
                    <IconCopy size={18} stroke={1.5} className="group-hover/tooltip:scale-125 transition-transform duration-200" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Generative Follow-up Chips */}
          {message.role === 'assistant' && !isEditing && (
            (() => {
              const suggestionRegex = /\[SUGGESTION:\s*(.*?)\]/g;
              const suggestions = Array.from(message.content.matchAll(suggestionRegex), m => m[1]);

              if (suggestions.length > 0) {
                return (
                  <div className="flex flex-wrap gap-2 mt-3 pt-2 border-t border-slate-200/60 dark:border-white/10">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        className="apple-glass-pill px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white shadow-sm transition-all active:scale-95"
                        onClick={() => onSend?.({ role: 'user', content: suggestion })}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                );
              }
              return null;
            })()
          )}
        </div>
      </div>
    </div>
  );
});
ChatMessage.displayName = 'ChatMessage';
