'use client';

import { useState, useEffect } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import UrlInputForm from '@/components/UrlInputForm';
import ProposalDisplay from '@/components/ProposalDisplay';
import { DEFAULT_PROMPT } from '@/lib/prompts';

type Step = 'idle' | 'crawling' | 'generating' | 'done' | 'error';

export default function Home() {
  const [step, setStep] = useState<Step>('idle');
  const [proposal, setProposal] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedPrompt, setSavedPrompt] = useState(DEFAULT_PROMPT);

  useEffect(() => {
    const stored = localStorage.getItem('ai_proposal_prompt_v2');
    if (stored) setSavedPrompt(stored);
  }, []);

  const handleGenerate = async (url: string) => {
    setStep('crawling');
    setErrorMsg('');
    setProposal('');

    try {
      // Step 1: 크롤링
      const crawlRes = await fetch('/api/crawl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const crawlData = await crawlRes.json();
      if (!crawlRes.ok) throw new Error(crawlData.error);

      // Step 2: 제안서 생성 (저장된 프롬프트 전달)
      setStep('generating');
      const genRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, content: crawlData.content, prompt: savedPrompt }),
      });
      const genData = await genRes.json();
      if (!genRes.ok) throw new Error(genData.error);

      setProposal(genData.proposal);
      setStep('done');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '오류가 발생했습니다.');
      setStep('error');
    }
  };

  const isLoading = step === 'crawling' || step === 'generating';

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 space-y-6">
      <div className="text-center space-y-2 pb-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">AI 제안서 생성기</h1>
        <p className="text-zinc-400 text-sm">URL을 입력하면 AI가 전문 제안서를 자동으로 생성합니다</p>
      </div>

      <GlassCard className="p-6">
        <UrlInputForm onSubmit={handleGenerate} loading={isLoading} />

        {isLoading && (
          <div className="mt-4 flex items-center gap-3 text-zinc-400 text-sm">
            <span className="w-4 h-4 border-2 border-zinc-400 border-t-transparent rounded-full animate-spin" />
            {step === 'crawling' ? '웹사이트 분석 중...' : 'AI가 제안서를 작성 중...'}
          </div>
        )}

        {step === 'error' && (
          <div className="mt-4 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {errorMsg}
          </div>
        )}
      </GlassCard>

      {step === 'done' && proposal && (
        <ProposalDisplay proposal={proposal} />
      )}
    </div>
  );
}
