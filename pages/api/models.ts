import { OLLAMA_HOST } from '@/utils/app/const';
import { getServerCloudModels } from '@/utils/server/cloudAI';

import { OllamaModel } from '@/types/ollama';

export const config = {
  runtime: 'edge',
};

const handler = async (_req: Request): Promise<Response> => {
  const cloudModels = getServerCloudModels();
  const isLocalhostOllama = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?/i.test(OLLAMA_HOST);
  const skipLocalOllama = Boolean(process.env.VERCEL) && isLocalhostOllama;

  if (skipLocalOllama) {
    return new Response(JSON.stringify(cloudModels), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);

  try {
    const url = `${OLLAMA_HOST}/api/tags`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
    });

    if (response.status !== 200) {
      return new Response(JSON.stringify(cloudModels), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const json = await response.json();
    const ollamaModels: OllamaModel[] = Array.isArray(json?.models)
      ? json.models.map((model: any) => ({
          id: model.name,
          name: model.name,
          modified_at: model.modified_at,
          size: model.size,
        }))
      : [];

    const existingNames = new Set(ollamaModels.map((m) => m.name));
    const merged = [
      ...ollamaModels,
      ...cloudModels.filter((m) => !existingNames.has(m.name)),
    ];

    return new Response(JSON.stringify(merged), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify(cloudModels), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } finally {
    clearTimeout(timeout);
  }
};

export default handler;
