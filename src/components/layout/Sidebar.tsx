'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  BookOpen,
  Bot,
  ClipboardCheck,
  GraduationCap,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEdu } from '@/lib/store';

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
          label: 'Trợ lý AI',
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
          label: 'Trợ lý AI',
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
          label: 'Trợ lý AI',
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
          className="fixed inset-0 z-40 bg-[#100b2f]/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-dvh w-[230px] shrink-0 flex flex-col text-white border-r border-white/10 overflow-y-auto bg-[linear-gradient(165deg,#2c137d_0%,#23105f_48%,#1a0b51_100%)] shadow-[7px_0_28px_rgba(31,15,95,0.14)] transition-transform duration-300 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng thanh điều hướng"
          className="lg:hidden absolute right-3 top-3 text-white/80 hover:text-white"
        >
          <X size={20} />
        </button>

        <Link
          href={isAdmin ? '/admin' : isTeacher ? '/teacher' : '/'}
          onClick={onCloseMobile}
          className="pt-6 pb-5 px-4 flex flex-col items-center text-center group"
        >
          <span className="relative inline-flex items-center justify-center mb-2.5">
            <span className="absolute inset-0 rounded-2xl bg-[#4bc3ff]/30 blur-xl scale-125" />
            <span className="relative w-12 h-12 rounded-2xl bg-[linear-gradient(135deg,#6538e9,#4ce6ff)] flex items-center justify-center shadow-[0_7px_18px_rgba(5,2,39,0.35)] group-hover:scale-105 transition-transform">
              <GraduationCap size={26} className="text-white" />
            </span>
          </span>
          <span className="text-[19px] font-extrabold tracking-tight leading-tight">
            EduSmart <span className="text-[#FFD44D]">Hub</span>
          </span>
          <span className="text-[11px] text-[#d6cdfd] font-medium mt-1">
            Học & Kiểm tra Đa môn
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="px-3 mt-2 flex flex-col gap-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`relative w-full min-h-[44px] flex items-center gap-3 rounded-[13px] px-3.5 text-[13.5px] transition-all duration-200 ${
                  active
                    ? 'bg-[linear-gradient(90deg,#9257ff,#67acfa)] shadow-[0_5px_17px_rgba(116,66,243,0.44)] text-white font-bold'
                    : 'text-[#d3c8ff] hover:text-white hover:bg-white/10 font-semibold'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-[4px] rounded-r-full bg-[#4ce6ff] shadow-[0_0_10px_#4ce6ff]" />
                )}
                <Icon size={19} strokeWidth={active ? 2.5 : 2} className="shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          href="/ai-tutor"
          onClick={onCloseMobile}
          className="m-3 mt-auto rounded-2xl p-4 bg-white/10 hover:bg-white/15 border border-white/15 transition-colors group"
        >
          <div className="flex items-center gap-2 text-[#4ce6ff] text-xs font-bold uppercase tracking-wider mb-1.5">
            <Sparkles size={14} />
            <span>EduBot Gia Sư</span>
          </div>
          <p className="text-[13px] font-semibold text-white leading-snug">
            Hỏi đáp từng bước theo đúng môn đang học
          </p>
          <span className="inline-block mt-2.5 text-xs font-bold text-[#FFD44D] group-hover:translate-x-0.5 transition-transform">
            Mở trợ lý AI →
          </span>
        </Link>
      </aside>
    </>
  );
}
