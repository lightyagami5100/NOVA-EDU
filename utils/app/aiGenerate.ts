import { getEndpoint } from '@/utils/app/api';
import { getSettings } from '@/utils/app/settings';

export interface GenerateCampusAIOptions {
  prompt: string;
  systemPrompt?: string;
  modelName?: string;
  temperature?: number;
  timeoutMs?: number;
}

/**
 * Calls `/api/chat` with active Ollama model or configured Cloud AI fallback.
 * Returns `null` cleanly if offline / no AI daemon is available so UI modules
 * can fall back to deterministic FBISE pedagogical engines without hanging.
 */
export async function generateCampusAIResponse({
  prompt,
  systemPrompt = 'You are Nova Edu, an expert FBISE Islamabad academic assistant.',
  modelName = 'llama3.2:latest',
  temperature = 0.4,
  timeoutMs = 12000,
}: GenerateCampusAIOptions): Promise<string | null> {
  if (typeof window === 'undefined') return null;

  const settings = getSettings();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(getEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: modelName,
        system: systemPrompt,
        prompt,
        cloudAI: settings.cloudAI,
        options: { temperature },
      }),
    });

    window.clearTimeout(timer);
    if (!res.ok || !res.body) return null;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let result = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      result += decoder.decode(value, { stream: true });
    }
    result += decoder.decode();
    return result.trim() || null;
  } catch {
    window.clearTimeout(timer);
    return null;
  }
}

