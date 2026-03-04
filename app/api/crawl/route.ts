import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { crawlUrl } from '@/lib/crawler';

const schema = z.object({
  url: z.string().url('올바른 URL 형식이 아닙니다.'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = schema.parse(body);

    const result = await crawlUrl(url);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message ?? '유효하지 않은 입력입니다.' }, { status: 400 });
    }
    const message = error instanceof Error ? error.message : '크롤링 중 오류가 발생했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
