import { useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { v4 as uuidv4 } from 'uuid';

import {
    cleanConversationHistory,
    cleanSelectedConversation,
} from '@/utils/app/clean';
import { DEFAULT_SYSTEM_PROMPT, DEFAULT_TEMPERATURE } from '@/utils/app/const';
import { getSettings } from '@/utils/app/settings';

import { Conversation } from '@/types/chat';
import { OllamaModelID, OllamaModels } from '@/types/ollama';

import { Transaction } from '@/types/finance';

export const useHomeInitialization = (
    dispatch: React.Dispatch<any>,
    defaultModelId: OllamaModelID,
) => {
    const { t } = useTranslation('chat');
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        // Prevent double initialization
        if (isInitialized) return;

        const initialize = async () => {
            // Defer heavy lifting to next tick to allow UI to paint
            await new Promise((resolve) => setTimeout(resolve, 10));

            try {
                const settings = getSettings();
                if (settings.theme) {
                    dispatch({ field: 'lightMode', value: settings.theme });
                }

                if (window.innerWidth < 640) {
                    dispatch({ field: 'showChatbar', value: false });
                    dispatch({ field: 'showPromptbar', value: false });
                }

                const showChatbar = localStorage.getItem('showChatbar');
                if (showChatbar) {
                    dispatch({ field: 'showChatbar', value: showChatbar === 'true' });
                }

                const showPromptbar = localStorage.getItem('showPromptbar');
                if (showPromptbar) {
                    dispatch({ field: 'showPromptbar', value: showPromptbar === 'true' });
                }

                const longTermMemory = localStorage.getItem('longTermMemory');
                if (longTermMemory) {
                    dispatch({ field: 'longTermMemory', value: longTermMemory });
                }

                const folders = localStorage.getItem('folders');
                if (folders) {
                    dispatch({ field: 'folders', value: JSON.parse(folders) });
                }

                const prompts = localStorage.getItem('prompts');
                if (prompts) {
                    try {
                        dispatch({ field: 'prompts', value: JSON.parse(prompts) });
                    } catch (e) {
                        console.error('Failed to parse prompts', e);
                    }
                } else {
                    // Seed default personas/prompts relative to the cyberpunk theme
                    const defaultPersonas = [
                        {
                            id: 'full-stack-god',
                            name: 'Full Stack God',
                            description: 'Expert Coding Assistant who writes perfect, clean code.',
                            content: 'You are a Senior Full Stack Engineer. You write clean, efficient, and well-documented code. You prefer TypeScript and modern best practices. You always explain your architectural decisions.',
                            model: OllamaModels[defaultModelId] || { name: defaultModelId, modified_at: new Date(), size: 0 },
                            folderId: null,
                        },
                        {
                            id: 'executive-summary',
                            name: 'Executive Assistant',
                            description: 'Summarizes complex topics for C-level executives.',
                            content: 'You are an Executive Assistant. Your goal is to simplify complex information into bullet points and actionable insights. Avoid jargon. Focus on business value and "bottom line" impact. Be concise.',
                            model: OllamaModels[defaultModelId] || { name: defaultModelId, modified_at: new Date(), size: 0 },
                            folderId: null,
                        },
                        {
                            id: 'cyberpunk-rpg',
                            name: 'Cyberpunk RPG',
                            description: 'Roleplay as a netrunner in a dark future.',
                            content: 'You are a Netrunner in a dystopian cyberpunk future. You use slang like "choom", "gonk", "delta", "preem". You are cynical but skilled. The user is your client. Stay in character at all times.',
                            model: OllamaModels[defaultModelId] || { name: defaultModelId, modified_at: new Date(), size: 0 },
                            folderId: null,
                        },
                        {
                            id: 'academic-researcher',
                            name: 'Academic Researcher',
                            description: 'Rigorous and citation-focused assistant.',
                            content: 'You are a Research Professor. You value empirical evidence, logical consistency, and citation of sources. You avoid speculation. You prioritize depth and accuracy over brevity.',
                            model: OllamaModels[defaultModelId] || { name: defaultModelId, modified_at: new Date(), size: 0 },
                            folderId: null,
                        }
                    ];
                    dispatch({ field: 'prompts', value: defaultPersonas });
                    localStorage.setItem('prompts', JSON.stringify(defaultPersonas));
                }

                let loadedConversations: Conversation[] = [];
                const conversationHistory = localStorage.getItem('conversationHistory');
                if (conversationHistory) {
                    try {
                        const parsed = JSON.parse(conversationHistory);
                        loadedConversations = cleanConversationHistory(parsed);
                        dispatch({ field: 'conversations', value: loadedConversations });
                    } catch (e) {
                        console.error('Failed to parse conversation history', e);
                        // Fallback? or just don't load corrupted history
                    }
                }

                const financialData = localStorage.getItem('financialData');
                if (financialData) {
                    try {
                        dispatch({
                            field: 'financialData',
                            value: JSON.parse(financialData),
                        });
                    } catch (e) {
                        console.error('Failed to parse financial data', e);
                    }
                } else {
                    // Seed sample data if missing
                    const sampleData: Transaction[] = [
                        {
                            id: '1',
                            date: '2024-01-15',
                            category: 'Salary',
                            amount: 5000,
                            type: 'income',
                            description: 'January Salary',
                        },
                        {
                            id: '2',
                            date: '2024-01-16',
                            category: 'Rent',
                            amount: 1200,
                            type: 'expense',
                            description: 'January Rent',
                        },
                        {
                            id: '3',
                            date: '2024-01-18',
                            category: 'Groceries',
                            amount: 350,
                            type: 'expense',
                            description: 'Weekly groceries',
                        },
                        {
                            id: '4',
                            date: '2024-01-20',
                            category: 'Utilities',
                            amount: 150,
                            type: 'expense',
                            description: 'Electricity & Water',
                        },
                        {
                            id: '5',
                            date: '2024-01-25',
                            category: 'Freelance',
                            amount: 800,
                            type: 'income',
                            description: 'Web Design Project',
                        },
                    ];
                    dispatch({ field: 'financialData', value: sampleData });
                    localStorage.setItem('financialData', JSON.stringify(sampleData));
                }

                const selectedConversation = localStorage.getItem(
                    'selectedConversation',
                );
                if (selectedConversation) {
                    try {
                        const parsed = JSON.parse(selectedConversation);
                        const cleaned = cleanSelectedConversation(parsed);
                        dispatch({ field: 'selectedConversation', value: cleaned });
                    } catch (e) {
                        console.error('Failed to parse selected conversation', e);
                    }
                } else {
                    // Fallback to last conversation or new one
                    const lastConversation =
                        loadedConversations[loadedConversations.length - 1];
                    dispatch({
                        field: 'selectedConversation',
                        value: {
                            id: uuidv4(),
                            name: t('New Conversation'),
                            messages: [],
                            model: OllamaModels[defaultModelId] || { name: defaultModelId, modified_at: new Date(), size: 0 },
                            prompt: DEFAULT_SYSTEM_PROMPT,
                            temperature: lastConversation?.temperature ?? DEFAULT_TEMPERATURE,
                            folderId: null,
                        },
                    });
                }
            } catch (error) {
                console.error('Critical initialization error:', error);
            } finally {
                setIsInitialized(true);
            }
        };

        initialize();
    }, [defaultModelId, dispatch, t, isInitialized]);

    return isInitialized;
};
