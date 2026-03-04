import GlassCard from '@/components/ui/GlassCard';
import PromptEditor from '@/components/PromptEditor';

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-white">프롬프트 설정</h1>
        <p className="text-zinc-400 text-sm">
          제안서 생성에 사용할 AI 프롬프트를 수정하세요. 변경사항은 브라우저에 저장됩니다.
        </p>
      </div>
      <GlassCard className="p-6">
        <PromptEditor />
      </GlassCard>
    </div>
  );
}
