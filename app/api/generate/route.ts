import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateProposal } from '@/lib/openrouter';
import { DEFAULT_PROMPT } from '@/lib/prompts';

const schema = z.object({
  url: z.string().url(),
  content: z.string().min(1),
  prompt: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url: _url, content, prompt } = schema.parse(body);

    const systemPrompt = prompt || DEFAULT_PROMPT;
    const proposal = await generateProposal(systemPrompt, content);

    return NextResponse.json({ proposal });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message ?? '유효하지 않은 입력입니다.' }, { status: 400 });
    }
    const message = error instanceof Error ? error.message : '제안서 생성 중 오류가 발생했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
