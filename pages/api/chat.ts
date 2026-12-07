import { DEFAULT_SYSTEM_PROMPT, DEFAULT_TEMPERATURE, OLLAMA_HOST } from '@/utils/app/const';
import { OllamaError, OllamaStream } from '@/utils/server';
import { CloudChatStream, resolveServerCloudFallback } from '@/utils/server/cloudAI';
import { ChatBody } from '@/types/chat';

export const config = {
  runtime: 'edge',
};

const handler = async (req: Request): Promise<Response> => {
  try {
    const { model, system, options, prompt, images, cloudAI } = (await req.json()) as ChatBody;

    const promptToSend = system || DEFAULT_SYSTEM_PROMPT;
    const temperatureToUse = options?.temperature ?? DEFAULT_TEMPERATURE;

    // 1. Explicit Cloud AI provider selected by user
    if (cloudAI && cloudAI.provider !== 'ollama' && cloudAI.apiKey?.trim()) {
      const stream = await CloudChatStream(cloudAI, promptToSend, temperatureToUse, prompt);
      return new Response(stream);
    }

    // 2. Vercel serverless (with localhost OLLAMA_HOST) or Cloud model selected from /api/models
    const isLocalhostOllama = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?/i.test(OLLAMA_HOST);
    const isServerCloudModel = /^(gemini-|gpt-|llama-3\.3-70b-versatile|meta-llama\/)/i.test(model || '');

    if ((Boolean(process.env.VERCEL) && isLocalhostOllama) || isServerCloudModel) {
      const resolved = resolveServerCloudFallback(model, cloudAI);
      if (resolved) {
        const stream = await CloudChatStream(resolved, promptToSend, temperatureToUse, prompt);
        return new Response(stream);
      }

      if (Boolean(process.env.VERCEL)) {
        return new Response(
          JSON.stringify({
            error: 'Cloud AI Key Required',
            message: 'Local Ollama cannot run inside Vercel serverless.',
            suggestion: 'Add GEMINI_API_KEY (or GROQ_API_KEY / OPENAI_API_KEY) in Vercel Environment Variables or configure Cloud AI in Campus Settings.',
          }),
          {
            status: 503,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      }
    }

    // 3. Try Ollama, falling back to configured Cloud AI if Ollama is unreachable
    try {
      const stream = await OllamaStream(model, promptToSend, temperatureToUse, prompt, images);
      return new Response(stream);
    } catch (ollamaErr) {
      const resolved = resolveServerCloudFallback(model, cloudAI);
      if (resolved) {
        const stream = await CloudChatStream(resolved, promptToSend, temperatureToUse, prompt);
        return new Response(stream);
      }
      throw ollamaErr;
    }
  } catch (error) {
    console.error('Chat API error:', error);
    if (error instanceof OllamaError) {
      return new Response(
        JSON.stringify({
          error: 'Ollama Error',
          message: error.message,
          suggestion: error.message.includes('OLLAMA_HOST')
            ? 'Try removing the OLLAMA_HOST environment variable or setting it to http://127.0.0.1:11434'
            : 'Check if Ollama is running, or add a Cloud AI key in Settings',
        }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
    return new Response(
      JSON.stringify({
        error: 'Internal Server Error',
        message: error instanceof Error ? error.message : 'Unknown error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

export default handler;
