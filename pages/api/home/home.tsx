import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { GetServerSideProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';

import { useCreateReducer } from '@/hooks/useCreateReducer';

import useErrorService from '@/services/errorService';
import useApiService from '@/services/useApiService';

import {
  cleanConversationHistory,
  cleanSelectedConversation,
} from '@/utils/app/clean';
import { DEFAULT_SYSTEM_PROMPT, DEFAULT_TEMPERATURE } from '@/utils/app/const';
import {
  saveConversation,
  saveConversations,
  updateConversation,
} from '@/utils/app/conversation';
import { saveFolders } from '@/utils/app/folders';
import { savePrompts } from '@/utils/app/prompts';
import { getSettings } from '@/utils/app/settings';

import { Conversation } from '@/types/chat';
import { KeyValuePair } from '@/types/data';
import { FolderInterface, FolderType } from '@/types/folder';
import { OllamaModelID, OllamaModels, fallbackModelID } from '@/types/ollama';
import { Prompt } from '@/types/prompt';

import { Chat } from '@/components/Chat/Chat';
import { Chatbar } from '@/components/Chatbar/Chatbar';
import Promptbar from '@/components/Promptbar';
import { CampusNavbar } from '@/components/Campus/CampusNavbar';
import { CampusCommandPalette } from '@/components/Campus/CampusCommandPalette';
import { SettingDialog } from '@/components/Settings/SettingDialog';
import { StudentStudio } from '@/components/Student/StudentStudio';
import { TeacherCockpit } from '@/components/Teacher/TeacherCockpit';
import { AdminCommandCenter } from '@/components/Admin/AdminCommandCenter';
import { AttendanceHub } from '@/components/Campus/AttendanceHub';
import { ReportCardHub } from '@/components/Campus/ReportCardHub';
import { FinancialDashboard } from '@/components/Settings/FinancialDashboard';
import { AppleSummaryHub } from '@/components/Campus/AppleSummaryHub';
import { AppleBookshelfHub } from '@/components/Campus/AppleBookshelfHub';
import { AppleFloatingTabBar } from '@/components/Campus/AppleFloatingTabBar';

import HomeContext from './home.context';
import { HomeInitialState, initialState } from './home.state';

import { v4 as uuidv4 } from 'uuid';

interface Props {
  defaultModelId: OllamaModelID;
}

const Home = ({ defaultModelId }: Props) => {
  const { t } = useTranslation('chat');
  const { getModels } = useApiService();
  const { getModelsError } = useErrorService();
  const [initialRender, setInitialRender] = useState<boolean>(true);

  const contextValue = useCreateReducer<HomeInitialState>({
    initialState,
  });

  const {
    state: {
      lightMode,
      folders,
      conversations,
      selectedConversation,
      prompts,
      temperature,
      themeStyle,
      activeWorkspace,
      selectedGrade,
      showSettingsModal,
    },
    dispatch,
  } = contextValue;

  const stopConversationRef = useRef<boolean>(false);

  const { data, error, refetch } = useQuery({
    queryKey: ['GetModels'],
    queryFn: () => getModels(),
    enabled: true,
    refetchOnMount: false,
  });

  useEffect(() => {
    if (data) dispatch({ field: 'models', value: data });
  }, [data, dispatch]);

  useEffect(() => {
    dispatch({ field: 'modelError', value: getModelsError(error) });
  }, [dispatch, error, getModelsError]);

  // FETCH MODELS ----------------------------------------------

  const handleSelectConversation = (conversation: Conversation) => {
    dispatch({
      field: 'selectedConversation',
      value: conversation,
    });

    saveConversation(conversation);
  };

  // FOLDER OPERATIONS  --------------------------------------------

  const handleCreateFolder = (name: string, type: FolderType) => {
    const newFolder: FolderInterface = {
      id: uuidv4(),
      name,
      type,
    };

    const updatedFolders = [...folders, newFolder];

    dispatch({ field: 'folders', value: updatedFolders });
    saveFolders(updatedFolders);
  };

  const handleDeleteFolder = (folderId: string) => {
    const updatedFolders = folders.filter((f) => f.id !== folderId);
    dispatch({ field: 'folders', value: updatedFolders });
    saveFolders(updatedFolders);

    const updatedConversations: Conversation[] = conversations.map((c) => {
      if (c.folderId === folderId) {
        return {
          ...c,
          folderId: null,
        };
      }

      return c;
    });

    dispatch({ field: 'conversations', value: updatedConversations });
    saveConversations(updatedConversations);

    const updatedPrompts: Prompt[] = prompts.map((p) => {
      if (p.folderId === folderId) {
        return {
          ...p,
          folderId: null,
        };
      }

      return p;
    });

    dispatch({ field: 'prompts', value: updatedPrompts });
    savePrompts(updatedPrompts);
  };

  const handleUpdateFolder = (folderId: string, name: string) => {
    const updatedFolders = folders.map((f) => {
      if (f.id === folderId) {
        return {
          ...f,
          name,
        };
      }

      return f;
    });

    dispatch({ field: 'folders', value: updatedFolders });

    saveFolders(updatedFolders);
  };

  // CONVERSATION OPERATIONS  --------------------------------------------

  const handleNewConversation = () => {
    const lastConversation = conversations[conversations.length - 1];

    const newConversation: Conversation = {
      id: uuidv4(),
      name: t('New Conversation'),
      messages: [],
      model: lastConversation?.model,
      prompt: DEFAULT_SYSTEM_PROMPT,
      temperature: lastConversation?.temperature ?? DEFAULT_TEMPERATURE,
      folderId: null,
    };

    const updatedConversations = [...conversations, newConversation];

    dispatch({ field: 'selectedConversation', value: newConversation });
    dispatch({ field: 'conversations', value: updatedConversations });

    saveConversation(newConversation);
    saveConversations(updatedConversations);

    dispatch({ field: 'loading', value: false });
  };

  const handleUpdateConversation = (
    conversation: Conversation,
    data: KeyValuePair,
  ) => {
    const updatedConversation = {
      ...conversation,
      [data.key]: data.value,
    };

    const { single, all } = updateConversation(
      updatedConversation,
      conversations,
    );

    dispatch({ field: 'selectedConversation', value: single });
    dispatch({ field: 'conversations', value: all });
  };

  // EFFECTS  --------------------------------------------

  useEffect(() => {
    if (window.innerWidth < 640) {
      dispatch({ field: 'showChatbar', value: false });
    }
  }, [selectedConversation, dispatch]);

  useEffect(() => {
    defaultModelId &&
      dispatch({ field: 'defaultModelId', value: defaultModelId });
  }, [defaultModelId, dispatch]);

  useEffect(() => {
    const settings = getSettings();
    if (settings.theme) {
      dispatch({
        field: 'lightMode',
        value: settings.theme,
      });
    }
    if (settings.themeStyle) {
      dispatch({
        field: 'themeStyle',
        value: settings.themeStyle,
      });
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

    const folders = localStorage.getItem('folders');
    if (folders) {
      dispatch({ field: 'folders', value: JSON.parse(folders) });
    }

    const prompts = localStorage.getItem('prompts');
    if (prompts) {
      dispatch({ field: 'prompts', value: JSON.parse(prompts) });
    }

    const savedFinancialData = localStorage.getItem('financialData');
    if (savedFinancialData) {
      try {
        dispatch({ field: 'financialData', value: JSON.parse(savedFinancialData) });
      } catch (e) {}
    }

    const savedActiveWorkspace = localStorage.getItem('activeWorkspace');
    if (savedActiveWorkspace) {
      dispatch({ field: 'activeWorkspace', value: savedActiveWorkspace as any });
    }

    const savedGrade = localStorage.getItem('selectedGrade');
    if (savedGrade) {
      dispatch({ field: 'selectedGrade', value: savedGrade });
    }

    const savedSchoolName = localStorage.getItem('schoolName');
    if (
      savedSchoolName &&
      savedSchoolName !== 'Islamabad Model College / FBISE Campus' &&
      savedSchoolName !== 'Federal Science Academy & College' &&
      savedSchoolName !== 'Federal Science Academy & College Islamabad'
    ) {
      dispatch({ field: 'schoolName', value: savedSchoolName });
    } else {
      dispatch({ field: 'schoolName', value: 'Army Public School and College Pothwar' });
      localStorage.setItem('schoolName', 'Army Public School and College Pothwar');
    }

    const savedLongTermMemory = localStorage.getItem('longTermMemory');
    if (savedLongTermMemory) {
      dispatch({ field: 'longTermMemory', value: savedLongTermMemory });
    }


    const conversationHistory = localStorage.getItem('conversationHistory');
    if (conversationHistory) {
      const parsedConversationHistory: Conversation[] =
        JSON.parse(conversationHistory);
      const cleanedConversationHistory = cleanConversationHistory(
        parsedConversationHistory,
      );

      dispatch({ field: 'conversations', value: cleanedConversationHistory });
    }

    const selectedConversation = localStorage.getItem('selectedConversation');
    if (selectedConversation) {
      const parsedSelectedConversation: Conversation =
        JSON.parse(selectedConversation);
      const cleanedSelectedConversation = cleanSelectedConversation(
        parsedSelectedConversation,
      );

      dispatch({
        field: 'selectedConversation',
        value: cleanedSelectedConversation,
      });
    } else {
      const lastConversation = conversations[conversations.length - 1];
      dispatch({
        field: 'selectedConversation',
        value: {
          id: uuidv4(),
          name: t('New Conversation'),
          messages: [],
          model: OllamaModels[defaultModelId],
          prompt: DEFAULT_SYSTEM_PROMPT,
          temperature: lastConversation?.temperature ?? DEFAULT_TEMPERATURE,
          folderId: null,
        },
      });
    }
  }, [defaultModelId, dispatch, t]);

  useEffect(() => {
    if (typeof window !== 'undefined' && activeWorkspace) {
      localStorage.setItem('activeWorkspace', activeWorkspace);
    }
  }, [activeWorkspace]);

  useEffect(() => {
    if (typeof window !== 'undefined' && selectedGrade) {
      localStorage.setItem('selectedGrade', selectedGrade);
    }
  }, [selectedGrade]);

  // Global Cmd+K / Ctrl+K Command Palette Shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dispatch({ field: 'showCommandPalette', value: true });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (lightMode === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
    }
  }, [lightMode]);

  return (
    <HomeContext.Provider
      value={{
        ...contextValue,
        handleNewConversation,
        handleCreateFolder,
        handleDeleteFolder,
        handleUpdateFolder,
        handleSelectConversation,
        handleUpdateConversation,
      }}
    >
      <Head>
        <title>Nova Edu // Neural Campus OS</title>
        <meta
          name="description"
          content="AI-Powered Educational Operating System for FBISE and Secondary Schools."
        />
        <meta
          name="viewport"
          content="height=device-height ,width=device-width, initial-scale=1, user-scalable=no"
        />
        <link rel="icon" href="/favicon.png" />
      </Head>
      {selectedConversation && (
        <main
          className={`flex h-screen w-screen flex-col text-sm text-slate-900 dark:text-slate-100 ${lightMode === 'dark' ? 'dark' : 'light'} theme-${themeStyle}`}
        >
          <CampusNavbar />

          <div className="flex flex-1 overflow-hidden relative">
            {activeWorkspace === 'summary' && <AppleSummaryHub />}
            {activeWorkspace === 'bookshelf' && <AppleBookshelfHub />}
            {activeWorkspace === 'student' && <StudentStudio />}
            {activeWorkspace === 'teacher' && <TeacherCockpit />}
            {activeWorkspace === 'admin' && <AdminCommandCenter />}
            {activeWorkspace === 'attendance' && <AttendanceHub />}
            {activeWorkspace === 'report_card' && <ReportCardHub />}
            {activeWorkspace === 'finance' && <FinancialDashboard />}
            {activeWorkspace === 'chat' && (
              <div className="flex h-full w-full">
                <Chatbar />
                <div className="flex flex-1 min-w-0">
                  <Chat stopConversationRef={stopConversationRef} />
                </div>
                <Promptbar />
              </div>
            )}

            {/* Apple Floating Pill Dock */}
            <AppleFloatingTabBar />
          </div>

          <CampusCommandPalette />
          <SettingDialog
            open={showSettingsModal}
            onClose={() => dispatch({ field: 'showSettingsModal', value: false })}
          />
        </main>
      )}
    </HomeContext.Provider>
  );
};
export default Home;

export const getServerSideProps: GetServerSideProps = async ({ locale }) => {
  const defaultModelId = 
  process.env.DEFAULT_MODEL || fallbackModelID;

  return {
    props: {
      defaultModelId,
      ...(await serverSideTranslations(locale ?? 'en', [
        'common',
        'chat',
        'sidebar',
        'markdown',
        'promptbar',
        'settings',
      ])),
    },
  };
};
