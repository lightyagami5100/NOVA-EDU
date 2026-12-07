import { OllamaModel } from './ollama';
import { CloudAIConfig } from './settings';

export interface Message {
  role: Role;
  content: string;
  file?: {
    name: string;
    size: number;
    type: string;
    metadata?: {
      pages?: number;
      title?: string;
      author?: string;
      contentText?: string; // full or truncated content not shown in UI
      preview?: string;     // short preview snippet for UI
      kind?: 'pdf' | 'text' | 'markdown' | 'image' | 'other';
    };
  };
}

export type Role = 'assistant' | 'user';

export interface ChatBody {
  model: string;
  system: string;
  prompt: string;
  images?: string[];
  cloudAI?: CloudAIConfig;
  options?: {
    temperature: number;
    num_predict?: number;
    num_ctx?: number;
    repeat_penalty?: number;
    top_p?: number;
  };
}

export interface Conversation {
  id: string;
  name: string;
  messages: Message[];
  model: OllamaModel;
  prompt: string;
  temperature: number;
  folderId: string | null;
}
