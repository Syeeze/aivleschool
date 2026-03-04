import OpenAI from 'openai';

function getClient() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function generateProposal(
  systemPrompt: string,
  websiteContent: string
): Promise<string> {
  const response = await getClient().chat.completions.create({
    model: 'gpt-4o',
    max_tokens: 4096,
    messages: [
      { role: 'system', content: systemPrompt },
      {
        role: 'user',
        content: `다음 웹사이트 콘텐츠를 기반으로 제안서를 작성해주세요:\n\n${websiteContent}`,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error('OpenAI API에서 응답을 받지 못했습니다.');
  }

  return content;
}
