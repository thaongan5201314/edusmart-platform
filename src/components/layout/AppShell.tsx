'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bot, Megaphone, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { TopNavHeader } from './TopNavHeader';
import { NavigationProgress } from './NavigationProgress';
import { ClassOnboardingModal } from '@/components/auth/ClassOnboardingModal';
import { useEdu } from '@/lib/store';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const { announcements, profile, isAuthenticated, isLoading } = useEdu();

  const isAuthRoute = pathname === '/login' || pathname === '/register';

  useEffect(() => {
    if (!isAuthRoute && !isLoading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthRoute, isLoading, isAuthenticated, router]);

  if (isAuthRoute) {
    return (
      <>
        <NavigationProgress />
        {children}
      </>
    );
  }

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F5F4] p-6">
        <div className="text-sm font-bold text-[#58656E]">Đang kiểm tra đăng nhập...</div>
      </div>
    );
  }

  if (profile.isActive === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F5F4] p-6">
        <div className="card-soft max-w-md p-8 text-center space-y-3">
          <h1 className="text-xl font-extrabold text-rose-700">Tài khoản đang bị tạm khóa</h1>
          <p className="text-sm text-[#58656E]">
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
      ? 'bg-[#F2D4DC]/70 text-[#6F2D42]'
      : activeAnnouncement?.level === 'success'
      ? 'bg-[#EBF5ED] text-[#285932]'
      : 'bg-[#EEF6F8] text-[#1D5666]';

  const announcementBanner = activeAnnouncement ? (
    <div
      className={`rounded-2xl px-4 py-3 flex items-start justify-between gap-3 ${bannerColors}`}
    >
      <div className="flex items-start gap-2.5 text-xs sm:text-sm">
        <Megaphone size={17} className="shrink-0 mt-0.5 text-[#2B788B]" />
        <div>
          <span className="font-extrabold mr-1.5">{activeAnnouncement.title}:</span>
          <span>{activeAnnouncement.message}</span>
        </div>
      </div>
      <button
        type="button"
        aria-label="Đóng thông báo"
        onClick={() => setDismissedIds((prev) => [...prev, activeAnnouncement.id])}
        className="p-1 rounded-full hover:bg-black/5 shrink-0 cursor-pointer"
      >
        <X size={15} />
      </button>
    </div>
  ) : null;

  // Admin: giữ thanh bar bên trái
  if (profile.role === 'admin') {
    return (
      <div className="flex min-h-screen bg-[#F6F5F4] text-[#111827]">
        <NavigationProgress />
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

  // Học sinh & Giáo viên: Thanh điều hướng ngang trên cùng
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F4] text-[#111827]">
      <NavigationProgress />
      <TopNavHeader />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {announcementBanner}
        {children}
      </main>

      {!pathname.startsWith('/ai-tutor') && (
        <Link
          href="/ai-tutor"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold shadow-[0_10px_24px_rgba(43,120,139,0.28)] transition-transform hover:-translate-y-0.5"
        >
          <Bot size={16} />
          <span>Hỏi Learnix AI</span>
        </Link>
      )}

      <ClassOnboardingModal
        open={!isLoading && isAuthenticated && profile.role === 'student' && !profile.className.trim()}
        required
      />
    </div>
  );
}
