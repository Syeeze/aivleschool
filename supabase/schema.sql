-- AI 제안서 생성기 Supabase 스키마

-- proposals 테이블: 생성된 제안서 저장
CREATE TABLE proposals (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  url         TEXT        NOT NULL,
  prompt_used TEXT        NOT NULL,
  content     TEXT        NOT NULL,
  proposal    TEXT        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- prompt_templates 테이블: 편집 가능한 프롬프트 저장
CREATE TABLE prompt_templates (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT        NOT NULL DEFAULT 'default' UNIQUE,
  template   TEXT        NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 기본 프롬프트 시드
INSERT INTO prompt_templates (name, template) VALUES (
  'default',
  '당신은 전문 제안서 작성가입니다. 아래 웹사이트 콘텐츠를 분석하여 고객사에게 제출할 AI 도입 제안서를 작성하세요.

제안서 구조:
1. 회사 개요
2. 현황 분석 및 Pain Points
3. AI 도입 제안 (구체적 솔루션)
4. 기대 효과
5. 추진 일정

전문적이고 설득력 있게 작성하세요.'
);

-- RLS 정책 (인증 없이 읽기/쓰기 허용)
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompt_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations on proposals" ON proposals FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on prompt_templates" ON prompt_templates FOR ALL USING (true) WITH CHECK (true);
