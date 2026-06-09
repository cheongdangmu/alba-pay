import type { Metadata } from 'next';
import './globals.css';
import { BottomNav } from '@/components/BottomNav';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'albapay',
  description: '알바 급여 관리 서비스',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <div className="flex h-screen justify-center bg-slate-200">
          {/* 모바일 프레임 (뷰포트 높이 고정 → 하단바 고정, main 만 스크롤) */}
          <div className="relative flex h-screen w-full max-w-[420px] flex-col overflow-hidden bg-[#F5F7FB] shadow-xl">
            <main className="flex-1 overflow-y-auto pb-24">{children}</main>
            <BottomNav />
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
