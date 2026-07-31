import { NextResponse } from 'next/server';
import { oceanBoySystemPrompt } from 'lib/oceanboy/system-prompt';

// Proveedor de IA configurable (endpoint OpenAI-compatible).
// Por defecto: NVIDIA NIM (https://integrate.api.nvidia.com/v1) con un modelo GLM.
// Variables de entorno:
//   AI_API_KEY       -> tu key de NVIDIA NIM (o compatible)
//   AI_API_BASE_URL  -> base del endpoint (default NVIDIA NIM)
//   AI_MODEL         -> id exacto del modelo en el catálogo (ej: "zai-org/glm-4.6")
// Fallback legacy: si sólo existe OPENROUTER_API_KEY, usa OpenRouter.
const API_KEY = process.env.AI_API_KEY || process.env.NVIDIA_NIM_API_KEY || process.env.OPENROUTER_API_KEY;
const USING_OPENROUTER = !process.env.AI_API_KEY && !process.env.NVIDIA_NIM_API_KEY && !!process.env.OPENROUTER_API_KEY;
const BASE_URL = (
  process.env.AI_API_BASE_URL || (USING_OPENROUTER ? 'https://openrouter.ai/api/v1' : 'https://integrate.api.nvidia.com/v1')
).replace(/\/+$/, '');
const MODEL = process.env.AI_MODEL || (USING_OPENROUTER ? 'qwen/qwen3-30b-a3b' : 'z-ai/glm-5.2');

type ChatMessage = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

type ChatRequestBody = {
  messages: ChatMessage[];
};

export async function POST(req: Request) {
  if (!API_KEY) {
    return NextResponse.json(
      { error: 'AI_API_KEY no está configurada (NVIDIA NIM u otro proveedor OpenAI-compatible).' },
      { status: 500 }
    );
  }

  let body: ChatRequestBody;

  try {
    body = (await req.json()) as ChatRequestBody;
  } catch (error) {
    return NextResponse.json({ error: 'Invalid JSON payload.', details: (error as Error).message }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json({ error: 'messages array is required.' }, { status: 400 });
  }

  const payload = {
    model: MODEL,
    messages: [{ role: 'system', content: oceanBoySystemPrompt }, ...body.messages],
    temperature: 0.7
  };

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${API_KEY}`
  };
  // Headers que sólo pide OpenRouter (NVIDIA NIM los ignora, pero los mandamos sólo si aplica).
  if (BASE_URL.includes('openrouter')) {
    headers['HTTP-Referer'] = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://delify.com.ar';
    headers['X-Title'] = process.env.SITE_NAME ?? 'Delify';
  }

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: 'AI provider request failed.', status: response.status, details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ reply: data.choices?.[0]?.message?.content ?? '' });
  } catch (error) {
    return NextResponse.json(
      { error: 'AI provider request encountered an error.', details: (error as Error).message },
      { status: 500 }
    );
  }
}
