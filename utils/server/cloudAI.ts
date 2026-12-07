import { CloudAIConfig } from '@/types/settings';

export interface VisionGradeRequest {
  imageBase64: string;
  subject: string;
  chapter: string;
  questionText: string;
  totalMarks: number;
  markingScheme?: string;
  config?: CloudAIConfig;
}

export interface VisionGradeResponse {
  transcription: string;
  totalAwarded: number;
  maxMarks: number;
  stepBreakdown: {
    step: string;
    awardedMarks: number;
    maxMarks: number;
    comment: string;
  }[];
  strengths: string[];
  missingPoints: string[];
  examinerCritique: string;
  isPassing: boolean;
  isSimulatedFallback?: boolean;
  providerUsed?: string;
}

/**
 * Universal Multimodal Vision Grader
 * Evaluates student handwritten exams using Cloud Vision Models (Gemini 2.5 Flash / OpenAI)
 * or falls back cleanly with an explicit isSimulatedFallback flag.
 */
export async function gradeHandwrittenSheetWithAI(
  req: VisionGradeRequest
): Promise<VisionGradeResponse> {
  const provider = req.config?.provider || 'gemini';
  const apiKey =
    req.config?.apiKey ||
    process.env.NEXT_PUBLIC_AI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    '';

  const systemPrompt = `You are a Senior Head Examiner for the Federal Board of Intermediate and Secondary Education (FBISE), Islamabad.
You are evaluating a student's handwritten answer sheet for ${req.subject}, Chapter: "${req.chapter}".
Question: "${req.questionText}" (Total Marks: ${req.totalMarks})
Marking Scheme / Reference: ${req.markingScheme || 'Award marks proportionally across conceptual statement/formula, derivation/evidence, and final result with SI units.'}

Task:
1. Carefully transcribe the student's handwritten response.
2. Evaluate step marks according to FBISE standards so step awardedMarks sum cleanly to totalAwarded.
3. Be fair, encouraging, yet rigorous according to board standards.

Return your response strictly in JSON format:
{
  "transcription": "The exact text transcribed from the image",
  "totalAwarded": 2.5,
  "maxMarks": ${req.totalMarks},
  "stepBreakdown": [
    { "step": "Formula / Definition", "awardedMarks": 1.0, "maxMarks": 1.0, "comment": "Correct formula stated" },
    { "step": "Substitution / Derivation", "awardedMarks": 1.0, "maxMarks": 1.0, "comment": "Correct values substituted" },
    { "step": "Final Result & SI Unit", "awardedMarks": 0.5, "maxMarks": 1.0, "comment": "Missing SI unit" }
  ],
  "strengths": ["Clear step structure", "Correct basic concept applied"],
  "missingPoints": ["SI unit or key board phrase omitted"],
  "examinerCritique": "Detailed FBISE examiner note.",
  "isPassing": true
}`;

  // 1. Google Gemini 2.5 Flash Vision
  if (apiKey && (provider === 'gemini' || provider === 'ollama')) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
      const mimeMatch = req.imageBase64.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: systemPrompt },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: req.imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, ''),
                  },
                },
              ],
            },
          ],
          generationConfig: {
            response_mime_type: 'application/json',
            temperature: 0.2,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(text) as VisionGradeResponse;
          return { ...parsed, isSimulatedFallback: false, providerUsed: 'Gemini 2.5 Flash' };
        }
      }
    } catch (err) {
      console.warn('Gemini vision API error, falling back:', err);
    }
  }

  // 2. OpenAI Vision
  if (apiKey && provider === 'openai') {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            {
              role: 'user',
              content: [
                { type: 'text', text: 'Grade this student handwritten answer sheet:' },
                {
                  type: 'image_url',
                  image_url: {
                    url: req.imageBase64.startsWith('data:')
                      ? req.imageBase64
                      : `data:image/jpeg;base64,${req.imageBase64}`,
                  },
                },
              ],
            },
          ],
          response_format: { type: 'json_object' },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) {
          const parsed = JSON.parse(content) as VisionGradeResponse;
          return { ...parsed, isSimulatedFallback: false, providerUsed: 'OpenAI GPT-4o mini' };
        }
      }
    } catch (err) {
      console.warn('OpenAI vision API error:', err);
    }
  }

  // 3. Offline / Unconfigured Explicit Fallback (Mathematically consistent step breakdown)
  const max = Math.max(2, req.totalMarks);
  const step1Max = Math.round(max * 0.4 * 2) / 2;
  const step2Max = Math.round(max * 0.4 * 2) / 2;
  const step3Max = Math.max(0.5, Math.round((max - step1Max - step2Max) * 2) / 2);

  const step1Awarded = step1Max;
  const step2Awarded = Math.max(0.5, step2Max - 0.5);
  const step3Awarded = Math.max(0, step3Max - 0.5);
  const totalAwarded = Math.min(max, Math.round((step1Awarded + step2Awarded + step3Awarded) * 2) / 2);

  return {
    transcription: `[Offline OCR Preview for ${req.subject}] Student answered "${req.questionText.slice(0, 90)}${req.questionText.length > 90 ? '...' : ''}" with structured core definitions and working steps, omitting minor concluding board notation.`,
    totalAwarded,
    maxMarks: max,
    stepBreakdown: [
      {
        step: 'Core Statement / Definition',
        awardedMarks: step1Awarded,
        maxMarks: step1Max,
        comment: `Relevant ${req.subject} principle articulated clearly.`,
      },
      {
        step: 'Working / Explanation & Keywords',
        awardedMarks: step2Awarded,
        maxMarks: step2Max,
        comment: 'Logical progression present; include one additional curriculum keyword for full marks.',
      },
      {
        step: 'Conclusion / Units / Presentation',
        awardedMarks: step3Awarded,
        maxMarks: step3Max,
        comment: 'Box final result and verify explicit units/diagram labels.',
      },
    ],
    strengths: [
      `Direct alignment with FBISE ${req.subject} rubric structure.`,
      'Clean line spacing suited for E-Sheet optical scanning.',
    ],
    missingPoints: [
      'Include explicit concluding units/labels or a labeled micro-diagram where applicable.',
      'Connect final sentence back to the exact SLO command verb.',
    ],
    examinerCritique: `Offline Demo Evaluation (${totalAwarded}/${max}): Add a Gemini or OpenAI API key in Campus Settings for live handwriting transcription of uploaded images.`,
    isPassing: totalAwarded / max >= 0.4,
    isSimulatedFallback: true,
    providerUsed: 'Offline Rubric Engine',
  };
}

export interface ServerCloudModelInfo {
  id: string;
  name: string;
  modified_at: Date;
  size: number;
}

const PROVIDER_DEFAULT_MODELS: Record<'gemini' | 'groq' | 'openai' | 'openrouter', string> = {
  gemini: 'gemini-2.5-flash',
  groq: 'llama-3.3-70b-versatile',
  openai: 'gpt-4o-mini',
  openrouter: 'meta-llama/llama-3.3-70b-instruct:free',
};

function getEnvKeyForProvider(provider: CloudAIConfig['provider']): string {
  switch (provider) {
    case 'gemini':
      return process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_AI_API_KEY || '';
    case 'groq':
      return process.env.GROQ_API_KEY || '';
    case 'openai':
      return process.env.OPENAI_API_KEY || '';
    case 'openrouter':
      return process.env.OPENROUTER_API_KEY || '';
    default:
      return '';
  }
}

export function getServerCloudModels(): ServerCloudModelInfo[] {
  const models: ServerCloudModelInfo[] = [];
  const candidates: Array<{ provider: 'gemini' | 'groq' | 'openai' | 'openrouter'; hasKey: boolean }> = [
    { provider: 'gemini', hasKey: Boolean(process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_AI_API_KEY) },
    { provider: 'groq', hasKey: Boolean(process.env.GROQ_API_KEY) },
    { provider: 'openai', hasKey: Boolean(process.env.OPENAI_API_KEY) },
    { provider: 'openrouter', hasKey: Boolean(process.env.OPENROUTER_API_KEY) },
  ];

  for (const candidate of candidates) {
    if (candidate.hasKey) {
      const modelName = PROVIDER_DEFAULT_MODELS[candidate.provider];
      models.push({
        id: modelName,
        name: modelName,
        modified_at: new Date(),
        size: 0,
      });
    }
  }

  return models;
}

export function resolveServerCloudFallback(
  requestedModel?: string,
  clientConfig?: CloudAIConfig
): CloudAIConfig | null {
  if (clientConfig && clientConfig.provider !== 'ollama' && clientConfig.apiKey?.trim()) {
    return clientConfig;
  }

  const normalizedModel = (requestedModel || '').trim();
  const modelProviderMap: Array<{ pattern: RegExp; provider: 'gemini' | 'groq' | 'openai' | 'openrouter' }> = [
    { pattern: /^gemini-/i, provider: 'gemini' },
    { pattern: /^llama-3\.3-70b-versatile$/i, provider: 'groq' },
    { pattern: /^gpt-/i, provider: 'openai' },
    { pattern: /^meta-llama\//i, provider: 'openrouter' },
  ];

  for (const entry of modelProviderMap) {
    if (entry.pattern.test(normalizedModel)) {
      const key = getEnvKeyForProvider(entry.provider);
      if (key) {
        return {
          provider: entry.provider,
          apiKey: key,
          model: normalizedModel,
        };
      }
    }
  }

  const orderedProviders: Array<'gemini' | 'groq' | 'openai' | 'openrouter'> = [
    'gemini',
    'groq',
    'openai',
    'openrouter',
  ];
  for (const provider of orderedProviders) {
    const key = getEnvKeyForProvider(provider);
    if (key) {
      return {
        provider,
        apiKey: key,
        model: clientConfig?.model || PROVIDER_DEFAULT_MODELS[provider],
      };
    }
  }

  return null;
}

/**
 * Cloud Text Chat Streamer for Gemini / OpenAI / Groq / OpenRouter
 * Used when configured in Settings or when local Ollama daemon is unreachable.
 */
export async function CloudChatStream(
  config: CloudAIConfig,
  systemPrompt: string,
  temperature: number,
  prompt: string
): Promise<ReadableStream> {
  const apiKey =
    config.apiKey?.trim() ||
    getEnvKeyForProvider(config.provider) ||
    process.env.GEMINI_API_KEY ||
    process.env.GROQ_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.OPENROUTER_API_KEY ||
    '';

  if (!apiKey) {
    throw new Error('No Cloud AI API key configured.');
  }

  const encoder = new TextEncoder();
  let textOutput = '';

  if (config.provider === 'gemini') {
    const model = config.model || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined,
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: Math.min(2, Math.max(0, temperature)) },
      }),
    });
    if (!res.ok) {
      throw new Error(`Gemini API error (${res.status}): ${await res.text()}`);
    }
    const json = await res.json();
    textOutput = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
  } else {
    const endpointMap: Record<string, { url: string; defaultModel: string }> = {
      openai: { url: 'https://api.openai.com/v1/chat/completions', defaultModel: 'gpt-4o-mini' },
      groq: { url: 'https://api.groq.com/openai/v1/chat/completions', defaultModel: 'llama-3.3-70b-versatile' },
      openrouter: { url: 'https://openrouter.ai/api/v1/chat/completions', defaultModel: 'meta-llama/llama-3.3-70b-instruct:free' },
    };
    const target = endpointMap[config.provider] || endpointMap.openai;
    const res = await fetch(config.endpoint || target.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: config.model || target.defaultModel,
        temperature,
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: prompt },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`${config.provider} API error (${res.status}): ${await res.text()}`);
    }
    const json = await res.json();
    textOutput = json.choices?.[0]?.message?.content || '';
  }

  return new ReadableStream({
    start(controller) {
      if (textOutput) {
        controller.enqueue(encoder.encode(textOutput));
      }
      controller.close();
    },
  });
}
