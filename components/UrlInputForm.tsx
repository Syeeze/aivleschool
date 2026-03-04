'use client';

import { useState } from 'react';
import Button from './ui/Button';

interface UrlInputFormProps {
  onSubmit: (url: string) => void;
  loading: boolean;
}

export default function UrlInputForm({ onSubmit, loading }: UrlInputFormProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://company.com"
        required
        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-white/30 focus:bg-white/8 transition-all"
      />
      <Button type="submit" loading={loading} disabled={!url.trim()}>
        제안서 생성
      </Button>
    </form>
  );
}
