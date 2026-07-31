import { NextResponse } from 'next/server';
import { oceanBoySystemPrompt } from 'lib/oceanboy/system-prompt';

const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';
const OPENROUTER_MODEL = 'qwen/qwen3-30b-a3b';

type ChatMessage = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

type ChatRequestBody = {
  messages: ChatMessage[];
};

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'OPENROUTER_API_KEY is not configured.' }, { status: 500 });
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
    model: OPENROUTER_MODEL,
    messages: [{ role: 'system', content: oceanBoySystemPrompt }, ...body.messages],
    temperature: 0.7
  };

  try {
    const response = await fetch(OPENROUTER_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL ?? 'https://delify.com.ar',
        'X-Title': process.env.SITE_NAME ?? 'Delify'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        {
          error: 'OpenRouter request failed.',
          status: response.status,
          details: errorText
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ reply: data.choices?.[0]?.message?.content ?? '' });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'OpenRouter request encountered an error.',
        details: (error as Error).message
      },
      { status: 500 }
    );
  }
}
