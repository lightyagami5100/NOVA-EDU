export const DEFAULT_SYSTEM_PROMPT =
  process.env.NEXT_PUBLIC_DEFAULT_SYSTEM_PROMPT ||
  "";

export const OLLAMA_HOST =
  // If OLLAMA_HOST is set but causing issues, try to use it, but fall back to localhost if needed
  (typeof process !== 'undefined' && process.env.OLLAMA_HOST) || 'http://127.0.0.1:11434';

export const DEFAULT_TEMPERATURE = 
  parseFloat(process.env.NEXT_PUBLIC_DEFAULT_TEMPERATURE || "1");

// Timeout for API requests in milliseconds (default: 10 minutes)
export const API_TIMEOUT_DURATION = 
  parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || "600000");

export const DEFAULT_MAX_CONTEXT_MESSAGES = 24;
export const DEFAULT_NUM_PREDICT = 2048;
export const DEFAULT_NUM_CTX = 4096;
export const DEFAULT_REPEAT_PENALTY = 1.1;
export const DEFAULT_TOP_P = 0.9;