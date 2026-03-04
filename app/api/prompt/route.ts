import { NextResponse } from 'next/server';
import { DEFAULT_PROMPT } from '@/lib/prompts';

// 프롬프트는 클라이언트(localStorage)에서 관리
// 이 엔드포인트는 기본값만 반환
export async function GET() {
  return NextResponse.json({ template: DEFAULT_PROMPT });
}
