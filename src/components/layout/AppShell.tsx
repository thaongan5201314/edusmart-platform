'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Megaphone, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { TopNavHeader } from './TopNavHeader';
import { useEdu } from '@/lib/store';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const { announcements, profile } = useEdu();

  const isAuthRoute = pathname === '/login' || pathname === '/register';
  if (isAuthRoute) {
    return <>{children}</>;
  }

  if (profile.isActive === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] p-6">
        <div className="max-w-md rounded-2xl bg-white border border-rose-200 p-8 text-center space-y-3 shadow-sm">
          <h1 className="text-xl font-extrabold text-rose-700">Tài khoản đang bị tạm khóa</h1>
          <p className="text-sm text-[#57534E]">
            Tài khoản của bạn hiện đã bị Quản trị viên tạm khóa. Vui lòng liên hệ nhà trường hoặc quản trị viên hệ thống để được hỗ trợ.
          </p>
        </div>
      </div>
    );
  }

  const activeAnnouncement = announcements.find(
    (a) => a.isActive && !dismissedIds.includes(a.id)
  );

  const bannerColors =
    activeAnnouncement?.level === 'warning'
      ? 'bg-amber-50 border-amber-200 text-amber-900'
      : activeAnnouncement?.level === 'success'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
      : 'bg-[#FFF1EB] border-[#FBD5C3] text-[#7C2D12]';

  const announcementBanner = activeAnnouncement ? (
    <div
      className={`rounded-2xl border px-4 py-3 flex items-start justify-between gap-3 ${bannerColors}`}
    >
      <div className="flex items-start gap-2.5 text-xs sm:text-sm">
        <Megaphone size={17} className="shrink-0 mt-0.5 text-[#C2410C]" />
        <div>
          <span className="font-extrabold mr-1.5">{activeAnnouncement.title}:</span>
          <span>{activeAnnouncement.message}</span>
        </div>
      </div>
      <button
        type="button"
        aria-label="Đóng thông báo"
        onClick={() => setDismissedIds((prev) => [...prev, activeAnnouncement.id])}
        className="p-1 rounded-lg hover:bg-black/5 shrink-0 cursor-pointer"
      >
        <X size={15} />
      </button>
    </div>
  ) : null;

  // Admin: giữ thanh bar bên trái
  if (profile.role === 'admin') {
    return (
      <div className="flex min-h-screen bg-[#FAF8F5] text-[#1C1917]">
        <Sidebar isOpenMobile={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
        <div className="flex-1 min-w-0 flex flex-col">
          <Header onOpenMobileMenu={() => setMobileOpen(true)} />
          <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
            {announcementBanner}
            {children}
          </main>
        </div>
      </div>
    );
  }

  // Học sinh & Giáo viên: Thanh điều hướng ngang trên cùng (không dùng sidebar trái)
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <TopNavHeader />
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {announcementBanner}
        {children}
      </main>

      {!pathname.startsWith('/ai-tutor') && (
        <Link
          href="/ai-tutor"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#292524] text-white text-xs font-bold shadow-[0_10px_24px_rgba(28,25,23,0.22)] transition-transform hover:-translate-y-0.5"
        >
          <Bot size={16} className="text-[#FB923C]" />
          <span>Hỏi KhaiMinh AI</span>
        </Link>
      )}
    </div>
  );
}
