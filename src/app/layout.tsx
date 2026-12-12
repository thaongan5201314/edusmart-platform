import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import { EduProvider } from '@/lib/store';
import { AppShell } from '@/components/layout/AppShell';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-be-vietnam',
});

export const metadata: Metadata = {
  title: 'EduSmart Hub — Nền tảng Học tập & Kiểm tra Đa môn',
  description:
    'Hệ thống học tập, luyện đề kiểm tra đa môn và gia sư AI với Next.js, Supabase và Gemini.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="antialiased selection:bg-[#6538e9] selection:text-white">
        <EduProvider>
          <AppShell>{children}</AppShell>
        </EduProvider>
      </body>
    </html>
  );
}
