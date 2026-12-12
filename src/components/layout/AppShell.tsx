'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Megaphone, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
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
      <div className="min-h-screen flex items-center justify-center bg-[#f7f8ff] p-6">
        <div className="max-w-md rounded-3xl bg-white border border-rose-200 p-8 text-center space-y-3 shadow-sm">
          <h1 className="text-xl font-extrabold text-rose-700">Tài khoản đang bị tạm khóa</h1>
          <p className="text-sm text-[#5c5787]">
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
      : 'bg-violet-50 border-violet-200 text-[#1a0b51]';

  return (
    <div className="flex min-h-screen bg-[#f7f8ff] text-[#211b55]">
      <Sidebar isOpenMobile={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
          {activeAnnouncement && (
            <div
              className={`rounded-2xl border px-4 py-3 flex items-start justify-between gap-3 ${bannerColors}`}
            >
              <div className="flex items-start gap-2.5 text-xs sm:text-sm">
                <Megaphone size={17} className="shrink-0 mt-0.5 text-[#6538e9]" />
                <div>
                  <span className="font-extrabold mr-1.5">{activeAnnouncement.title}:</span>
                  <span>{activeAnnouncement.message}</span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Đóng thông báo"
                onClick={() =>
                  setDismissedIds((prev) => [...prev, activeAnnouncement.id])
                }
                className="p-1 rounded-lg hover:bg-black/5 shrink-0 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
