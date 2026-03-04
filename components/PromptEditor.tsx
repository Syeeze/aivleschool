'use client';

import { useState, useEffect } from 'react';
import Button from './ui/Button';
import { DEFAULT_PROMPT } from '@/lib/prompts';

const STORAGE_KEY = 'ai_proposal_prompt_v2';

export default function PromptEditor() {
  const [template, setTemplate] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setTemplate(stored || DEFAULT_PROMPT);
  }, []);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, template);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setTemplate(DEFAULT_PROMPT);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="space-y-4">
      <textarea
        value={template}
        onChange={(e) => setTemplate(e.target.value)}
        rows={14}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-zinc-200 text-sm leading-relaxed focus:outline-none focus:border-white/30 resize-none font-mono"
      />
      <div className="flex items-center gap-3">
        <Button onClick={handleSave}>저장</Button>
        <Button variant="ghost" onClick={handleReset}>기본값으로 초기화</Button>
        {saved && <span className="text-zinc-400 text-sm">저장되었습니다.</span>}
      </div>
    </div>
  );
}
