export interface CloudAIConfig {
  provider: 'gemini' | 'openai' | 'groq' | 'openrouter' | 'ollama';
  apiKey?: string;
  model?: string;
  endpoint?: string;
}

export interface Settings {
  theme: 'light' | 'dark';
  themeStyle?: 'modern' | 'cygnus';
  monthlyIncome?: number;
  longTermMemory?: string;
  schoolName?: string;
  defaultGrade?: string;
  activeRole?: 'student' | 'teacher' | 'admin' | 'attendance' | 'chat' | 'finance';
  cloudAI?: CloudAIConfig;
}

