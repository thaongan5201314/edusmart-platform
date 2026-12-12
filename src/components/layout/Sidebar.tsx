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
import { useEdu } from '@/lib/store';
import { BrandLogo } from '@/components/common/BrandLogo';

interface SidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ isOpenMobile, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const { profile } = useEdu();
  const isAdmin = profile.role === 'admin';
  const isTeacher = profile.role === 'teacher';

  const navItems = isAdmin
    ? [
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
          label: 'Trợ lý VinaBot',
          icon: Bot,
          match: (p: string) => p.startsWith('/ai-tutor'),
        },
      ]
    : isTeacher
    ? [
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
          label: 'Trợ lý VinaBot',
          icon: Bot,
          match: (p: string) => p.startsWith('/ai-tutor'),
        },
      ]
    : [
        { href: '/', label: 'Trang chủ', icon: Home, match: (p: string) => p === '/' },
        {
          href: '/subjects',
          label: 'Môn học',
          icon: BookOpen,
          match: (p: string) => p.startsWith('/subjects') || p.startsWith('/lessons'),
        },
        {
          href: '/quizzes',
          label: 'Bài kiểm tra',
          icon: ClipboardCheck,
          match: (p: string) => p.startsWith('/quizzes'),
        },
        {
          href: '/analytics',
          label: 'Thống kê',
          icon: BarChart3,
          match: (p: string) => p.startsWith('/analytics'),
        },
        {
          href: '/ai-tutor',
          label: 'Trợ lý VinaBot',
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
          className="fixed inset-0 z-40 bg-[#0A1D1C]/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-dvh w-[236px] shrink-0 flex flex-col text-white border-r border-[#1B4240] overflow-y-auto bg-[#0F2928] transition-transform duration-300 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng thanh điều hướng"
          className="lg:hidden absolute right-3 top-3 text-[#B7D5D2] hover:text-white cursor-pointer"
        >
          <X size={20} />
        </button>

        <Link
          href={isAdmin ? '/admin' : isTeacher ? '/teacher' : '/'}
          onClick={onCloseMobile}
          className="pt-6 pb-5 px-4 border-b border-[#1A3F3D] flex items-center"
        >
          <BrandLogo variant="dark" />
        </Link>

        <nav aria-label="Điều hướng chính" className="px-3 mt-4 flex flex-col gap-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`relative w-full min-h-[42px] flex items-center gap-3 rounded-xl px-3.5 text-[13.5px] transition-colors duration-200 ${
                  active
                    ? 'bg-[#0D9488] text-white font-bold shadow-[0_6px_16px_rgba(13,148,136,0.28)]'
                    : 'text-[#B7D5D2] hover:text-white hover:bg-[#163837] font-semibold'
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
          className="m-3 mt-auto rounded-2xl p-4 bg-[#163837] hover:bg-[#1D4645] border border-[#245654] transition-colors group"
        >
          <div className="flex items-center gap-2 text-[#5EEAD4] text-xs font-bold mb-1.5">
            <Sparkles size={14} />
            <span>Gia sư VinaBot</span>
          </div>
          <p className="text-[13px] font-medium text-[#E2F1EF] leading-snug">
            Hỏi đáp từng bước theo đúng môn đang học
          </p>
          <span className="inline-flex items-center gap-1 mt-2.5 text-xs font-bold text-[#F59E0B] group-hover:translate-x-0.5 transition-transform">
            <span>Mở trợ lý AI</span>
            <span aria-hidden="true">→</span>
          </span>
        </Link>
      </aside>
    </>
  );
}
