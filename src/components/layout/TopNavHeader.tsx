'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  BookOpen,
  Bot,
  ClipboardCheck,
  Database,
  Home,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Search,
  UserCheck,
  X,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { BrandLogo } from '@/components/common/BrandLogo';
import type { UserRole } from '@/types/edu';

export function TopNavHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    backendMode,
    isAuthenticated,
    profile,
    searchQuery,
    setSearchQuery,
    switchDemoRole,
    signOut,
  } = useEdu();

  const isTeacher = profile.role === 'teacher';

  const navItems = isTeacher
    ? [
        { href: '/teacher', label: 'Tổng quan GV', icon: Home, match: (p: string) => p === '/teacher' },
        {
          href: '/teacher/subjects',
          label: 'Môn & Bài',
          icon: Layers,
          match: (p: string) => p.startsWith('/teacher/subjects'),
        },
        {
          href: '/teacher/quizzes',
          label: 'Đề thi',
          icon: ClipboardCheck,
          match: (p: string) => p.startsWith('/teacher/quizzes'),
        },
        {
          href: '/subjects',
          label: 'Xem HS',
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
          label: 'Kiểm tra',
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
          label: 'KhaiMinh AI',
          icon: Bot,
          match: (p: string) => p.startsWith('/ai-tutor'),
        },
      ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/subjects');
    setMobileMenuOpen(false);
  };

  const handleSelectRole = (nextRole: UserRole) => {
    switchDemoRole(nextRole);
    router.push(nextRole === 'admin' ? '/admin' : nextRole === 'teacher' ? '/teacher' : '/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E7E2D8]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Trái: Logo + Mobile menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Mở menu điều hướng"
            className="lg:hidden p-2 rounded-xl border border-[#E7E2D8] text-[#1C1917] hover:bg-[#F3EFE8] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link href={isTeacher ? '/teacher' : '/'} className="shrink-0">
            <BrandLogo variant="light" />
          </Link>
        </div>

        {/* Giữa: Thanh điều hướng ngang */}
        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${
                  active
                    ? 'bg-[#FFF1EB] text-[#C2410C] font-bold'
                    : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EFE8] font-semibold'
                }`}
              >
                <Icon size={16} strokeWidth={active ? 2.3 : 2} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Phải: Tìm kiếm nhanh + Demo switcher + Tài khoản */}
        <div className="flex items-center gap-2 shrink-0">
          <form onSubmit={handleSearchSubmit} className="relative hidden xl:block w-48">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#57534E]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm môn, đề..."
              className="w-full h-9 pl-8 pr-3 rounded-xl bg-[#F3EFE8] border border-[#E7E2D8] text-xs text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#C2410C] focus:bg-white transition-colors"
            />
          </form>

          {backendMode === 'demo' && (
            <>
              <span
                title="Chế độ Demo lưu trên trình duyệt (localStorage)"
                className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]"
              >
                <Database size={12} />
                <span>Demo</span>
              </span>
              <select
                aria-label="Chuyển vai trò Demo"
                value={profile.role}
                onChange={(e) => handleSelectRole(e.target.value as UserRole)}
                className="h-8 px-2 rounded-xl bg-[#F3EFE8] hover:bg-[#EAE3D7] border border-[#E7E2D8] text-xs font-bold text-[#1C1917] cursor-pointer focus:outline-none focus:border-[#C2410C]"
              >
                <option value="student">Học sinh</option>
                <option value="teacher">Giáo viên</option>
                <option value="admin">Admin</option>
              </select>
            </>
          )}

          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#E7E2D8]">
            <div className="w-8 h-8 rounded-full bg-[#C2410C] text-white flex items-center justify-center text-xs font-bold">
              {profile.fullName.charAt(0).toUpperCase()}
            </div>
            <div className="leading-tight">
              <div className="text-xs font-bold text-[#1C1917] max-w-[110px] truncate">
                {profile.fullName}
              </div>
              <div className="text-[10.5px] text-[#57534E] flex items-center gap-1">
                <UserCheck size={10} className="text-[#C2410C]" />
                <span>{isTeacher ? 'Giáo viên' : `HS • ${profile.className}`}</span>
              </div>
            </div>
          </div>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut size={14} />
              <span className="hidden md:inline">Đăng xuất</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition-colors"
            >
              <LogIn size={14} />
              <span>Đăng nhập</span>
            </Link>
          )}
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E7E2D8] bg-white px-4 py-3 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#57534E]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm môn học, bài giảng hoặc đề thi..."
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#F3EFE8] border border-[#E7E2D8] text-xs text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
            />
          </form>
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-colors ${
                    active
                      ? 'bg-[#FFF1EB] text-[#C2410C] font-bold'
                      : 'text-[#57534E] bg-[#FAF8F5] font-semibold'
                  }`}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
