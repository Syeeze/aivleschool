'use client';

import ReactMarkdown from 'react-markdown';
import GlassCard from './ui/GlassCard';
import Button from './ui/Button';

interface ProposalDisplayProps {
  proposal: string;
}

export default function ProposalDisplay({ proposal }: ProposalDisplayProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(proposal);
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-white font-semibold text-base">생성된 제안서</h2>
        <Button variant="ghost" onClick={handleCopy} className="text-xs px-3 py-1.5">
          복사
        </Button>
      </div>
      <div className="prose prose-invert prose-sm max-w-none text-zinc-300 leading-relaxed">
        <ReactMarkdown>{proposal}</ReactMarkdown>
      </div>
    </GlassCard>
  );
}
