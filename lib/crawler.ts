import * as cheerio from 'cheerio';

const MAX_CONTENT_LENGTH = 8000;

export async function crawlUrl(url: string): Promise<{ content: string; title: string }> {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; ProposalBot/1.0)',
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch URL: ${response.status} ${response.statusText}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  // 불필요한 요소 제거
  $('script, style, nav, footer, header, aside, .ad, #ad, [class*="banner"], [class*="cookie"]').remove();

  const title = $('title').text().trim() || $('h1').first().text().trim() || url;

  // 주요 콘텐츠 추출 순서: main > article > body
  let content = '';
  const main = $('main').text() || $('article').text() || $('[role="main"]').text();

  if (main && main.trim().length > 200) {
    content = main;
  } else {
    content = $('body').text();
  }

  // 공백 정리
  content = content
    .replace(/\s+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (!content || content.length < 50) {
    throw new Error('웹사이트에서 충분한 콘텐츠를 추출할 수 없습니다.');
  }

  // 최대 길이 제한
  if (content.length > MAX_CONTENT_LENGTH) {
    content = content.slice(0, MAX_CONTENT_LENGTH) + '...';
  }

  return { content, title };
}
