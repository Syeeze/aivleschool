import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const geist = Geist({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI 제안서 생성기',
  description: 'URL을 입력하면 AI가 전문 제안서를 자동으로 생성합니다.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${geist.className} antialiased bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 min-h-screen text-white`}>
        <Navbar />
        <main className="pt-14">{children}</main>
      </body>
    </html>
  );
}
