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
  title: 'Learnix — Nền tảng Học tập & Kiểm tra Tin học THCS (Lớp 6 – 9)',
  description:
    'Hệ thống học tập, luyện đề kiểm tra Tin học THCS từ lớp 6 đến lớp 9 và gia sư Learnix AI.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="antialiased">
        <EduProvider>
          <AppShell>{children}</AppShell>
        </EduProvider>
      </body>
    </html>
  );
}
