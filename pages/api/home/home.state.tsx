import { Conversation, Message } from '@/types/chat';
import { ErrorMessage } from '@/types/error';
import { FolderInterface } from '@/types/folder';
import { OllamaModel, OllamaModelID } from '@/types/ollama';
import { Prompt } from '@/types/prompt';
import { Transaction } from '@/types/finance';

export type WorkspaceType = 'summary' | 'bookshelf' | 'teacher' | 'student' | 'attendance' | 'report_card' | 'chat' | 'finance' | 'admin';

export interface PendingChatPrompt {
  prompt: string;
  systemPrompt?: string;
  personaId?: string;
  autoSend?: boolean;
}

export interface HomeInitialState {
  loading: boolean;
  lightMode: 'light' | 'dark';
  messageIsStreaming: boolean;
  modelError: ErrorMessage | null;
  models: OllamaModel[];
  folders: FolderInterface[];
  conversations: Conversation[];
  selectedConversation: Conversation | undefined;
  currentMessage: Message | undefined;
  prompts: Prompt[];
  temperature: number;
  showChatbar: boolean;
  showPromptbar: boolean;
  currentFolder: FolderInterface | undefined;
  messageError: boolean;
  searchTerm: string;
  defaultModelId: OllamaModelID | undefined;
  showDashboard: boolean;
  showSettingsModal: boolean;
  showCommandPalette: boolean;
  pendingChatPrompt: PendingChatPrompt | null;
  themeStyle: 'modern' | 'cygnus';
  activeWorkspace: WorkspaceType;
  longTermMemory: string;
  financialData: Transaction[];
  schoolName: string;
  selectedGrade: string;
}

export const initialState: HomeInitialState = {
  loading: false,
  lightMode: 'dark',
  messageIsStreaming: false,
  modelError: null,
  models: [],
  folders: [],
  conversations: [],
  selectedConversation: undefined,
  currentMessage: undefined,
  prompts: [],
  temperature: 1,
  showPromptbar: true,
  showChatbar: true,
  currentFolder: undefined,
  messageError: false,
  searchTerm: '',
  defaultModelId: undefined,
  showDashboard: false,
  showSettingsModal: false,
  showCommandPalette: false,
  pendingChatPrompt: null,
  themeStyle: 'modern',
  activeWorkspace: 'summary',
  longTermMemory: '',
  financialData: [],
  schoolName: 'Army Public School and College Pothwar',
  selectedGrade: '10',
};

