'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  BookOpen,
  Bot,
  ClipboardCheck,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

interface SidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

/** Thanh bar bên trái dành riêng cho vai trò Quản trị viên (Admin). */
export function Sidebar({ isOpenMobile, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();

  const adminNavItems = [
    { href: '/admin', label: 'Quản trị hệ thống', icon: ShieldCheck, match: (p: string) => p.startsWith('/admin') },
    { href: '/teacher', label: 'Tổng quan GV', icon: Home, match: (p: string) => p === '/teacher' },
    {
      href: '/teacher/subjects',
      label: 'Quản lý Môn & Bài',
      icon: Layers,
      match: (p: string) => p.startsWith('/teacher/subjects'),
    },
    {
      href: '/teacher/quizzes',
      label: 'Quản lý Đề thi',
      icon: ClipboardCheck,
      match: (p: string) => p.startsWith('/teacher/quizzes'),
    },
    {
      href: '/subjects',
      label: 'Xem như Học sinh',
      icon: BookOpen,
      match: (p: string) => p.startsWith('/subjects') || p.startsWith('/lessons'),
    },
    {
      href: '/analytics',
      label: 'Thống kê',
      icon: BarChart3,
      match: (p: string) => p.startsWith('/analytics'),
    },
    {
      href: '/ai-tutor',
      label: 'KhaiMinh AI',
      icon: Bot,
      match: (p: string) => p.startsWith('/ai-tutor'),
    },
  ];

  return (
    <>
      {isOpenMobile && (
        <button
          type="button"
          aria-label="Đóng menu"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-dvh w-[236px] shrink-0 flex flex-col text-white border-r border-[#243B46] overflow-y-auto bg-[#182A33] transition-transform duration-300 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng thanh điều hướng"
          className="lg:hidden absolute right-3 top-3 text-[#B6CAD3] hover:text-white cursor-pointer"
        >
          <X size={20} />
        </button>

        <Link
          href="/admin"
          onClick={onCloseMobile}
          className="pt-6 pb-5 px-4 border-b border-[#243B46] flex items-center"
        >
          <BrandLogo variant="dark" />
        </Link>

        <div className="px-4 pt-4 pb-1 text-[10.5px] font-bold text-[#8FAAB6]">
          Bảng điều khiển Admin
        </div>

        <nav aria-label="Điều hướng quản trị" className="px-3 mt-1 flex flex-col gap-1 flex-1">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`relative w-full min-h-[42px] flex items-center gap-3 rounded-xl px-3.5 text-[13.5px] transition-colors duration-200 ${
                  active
                    ? 'bg-[#2B788B] text-white font-bold shadow-[0_6px_16px_rgba(43,120,139,0.28)]'
                    : 'text-[#C6D7DF] hover:text-white hover:bg-[#223844] font-semibold'
                }`}
              >
                <Icon size={18} strokeWidth={active ? 2.4 : 2} className="shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          href="/ai-tutor"
          onClick={onCloseMobile}
          className="m-3 mt-auto rounded-2xl p-4 bg-[#223844] hover:bg-[#2B4654] border border-[#2F4B59] transition-colors group"
        >
          <div className="flex items-center gap-2 text-[#C3DCE3] text-xs font-bold mb-1.5">
            <Sparkles size={14} />
            <span>KhaiMinh AI</span>
          </div>
          <p className="text-[13px] font-medium text-[#E5EFF3] leading-snug">
            Kiểm tra phản hồi gia sư AI theo từng môn học
          </p>
        </Link>
      </aside>
    </>
  );
}
