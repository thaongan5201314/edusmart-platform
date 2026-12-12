'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LogIn,
  LogOut,
  Menu,
  Search,
  UserCheck,
  X,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { BrandLogo } from '@/components/common/BrandLogo';
import { ClassOnboardingModal } from '@/components/auth/ClassOnboardingModal';
import type { UserRole } from '@/types/edu';

export function TopNavHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [classModalOpen, setClassModalOpen] = useState(false);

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
        { href: '/teacher', label: 'Tổng quan', match: (p: string) => p === '/teacher' },
        {
          href: '/teacher/subjects',
          label: 'Môn & Bài',
          match: (p: string) => p.startsWith('/teacher/subjects'),
        },
        {
          href: '/teacher/quizzes',
          label: 'Đề thi',
          match: (p: string) => p.startsWith('/teacher/quizzes'),
        },
        {
          href: '/teacher/classes',
          label: 'Lớp học',
          match: (p: string) => p.startsWith('/teacher/classes'),
        },
        {
          href: '/subjects',
          label: 'Xem HS',
          match: (p: string) => p.startsWith('/subjects') || p.startsWith('/lessons'),
        },
        {
          href: '/analytics',
          label: 'Thống kê',
          match: (p: string) => p.startsWith('/analytics'),
        },
        {
          href: '/ai-tutor',
          label: 'Learnix AI',
          match: (p: string) => p.startsWith('/ai-tutor'),
        },
      ]
    : [
        { href: '/', label: 'Trang chủ', match: (p: string) => p === '/' },
        {
          href: '/subjects',
          label: 'Môn học',
          match: (p: string) => p.startsWith('/subjects') || p.startsWith('/lessons'),
        },
        {
          href: '/quizzes',
          label: 'Kiểm tra',
          match: (p: string) => p.startsWith('/quizzes'),
        },
        {
          href: '/analytics',
          label: 'Thống kê',
          match: (p: string) => p.startsWith('/analytics'),
        },
        {
          href: '/ai-tutor',
          label: 'Learnix AI',
          match: (p: string) => p.startsWith('/ai-tutor'),
        },
      ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/subjects');
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const handleSelectRole = (nextRole: UserRole) => {
    switchDemoRole(nextRole);
    router.push(nextRole === 'admin' ? '/admin' : nextRole === 'teacher' ? '/teacher' : '/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E8EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Trái: Logo + gạch dọc phân cách + nav links tinh gọn */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Mở menu điều hướng"
            className="lg:hidden p-2 rounded-full border border-[#E6E8EA] text-[#111827] hover:bg-[#F6F5F4] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link href={isTeacher ? '/teacher' : '/'} className="shrink-0">
            <BrandLogo variant="light" />
          </Link>

          <span className="hidden lg:block h-5 w-px bg-[#E0E2E5]" aria-hidden="true" />

          <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-5 text-[14px] transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#111827] font-bold'
                      : 'text-[#58656E] hover:text-[#111827] font-medium'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#2B788B]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Phải: Nút tìm kiếm gọn + Demo switcher + Tài khoản */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Tìm kiếm môn học và đề thi"
            title="Tìm kiếm"
            className={`hidden lg:inline-flex w-9 h-9 rounded-full items-center justify-center transition-colors cursor-pointer ${
              searchOpen
                ? 'bg-[#2B788B] text-white'
                : 'bg-[#F6F5F4] hover:bg-[#EEF4F6] text-[#58656E] hover:text-[#111827]'
            }`}
          >
            {searchOpen ? <X size={15} /> : <Search size={15} />}
          </button>

          {backendMode === 'demo' && (
            <select
              aria-label="Chuyển vai trò Demo"
              value={profile.role}
              onChange={(e) => handleSelectRole(e.target.value as UserRole)}
              className="h-8 px-3 rounded-full bg-[#EEF4F6] hover:bg-[#C3DCE3]/50 text-xs font-bold text-[#1D5666] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2B788B]"
            >
              <option value="student">Demo: Học sinh</option>
              <option value="teacher">Demo: Giáo viên</option>
              <option value="admin">Demo: Admin</option>
            </select>
          )}

          {isTeacher ? (
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#E6E8EA]">
              <div className="w-8 h-8 rounded-full bg-[#C3DCE3] text-[#1D5666] flex items-center justify-center text-xs font-extrabold">
                {profile.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-[#111827] max-w-[115px] truncate">
                  {profile.fullName}
                </div>
                <div className="text-[10.5px] text-[#58656E] flex items-center gap-1">
                  <UserCheck size={10} className="text-[#2B788B]" />
                  <span>Giáo viên</span>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setClassModalOpen(true)}
              title="Bấm để đổi hoặc tham gia lớp bằng mã lớp"
              className="hidden sm:flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-full border-l border-[#E6E8EA] hover:bg-[#F6F5F4] transition-colors cursor-pointer text-left"
            >
              <div className="w-8 h-8 rounded-full bg-[#C3DCE3] text-[#1D5666] flex items-center justify-center text-xs font-extrabold">
                {profile.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-[#111827] max-w-[115px] truncate">
                  {profile.fullName}
                </div>
                <div className="text-[10.5px] text-[#2B788B] font-semibold flex items-center gap-1">
                  <UserCheck size={10} className="text-[#2B788B]" />
                  <span>{profile.className ? `Lớp ${profile.className}` : 'Chưa chọn lớp'}</span>
                </div>
              </div>
            </button>
          )}

          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2D4DC] hover:bg-[#eabec9] text-[#8E435A] text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut size={13} />
              <span className="hidden md:inline">Đăng xuất</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
            >
              <LogIn size={13} />
              <span>Đăng nhập</span>
            </Link>
          )}
        </div>
      </div>

      {/* Thanh tìm kiếm thả xuống gọn gàng (desktop) */}
      {searchOpen && (
        <div className="hidden lg:block border-t border-[#E6E8EA] bg-white px-4 sm:px-6 py-2.5">
          <form onSubmit={handleSearchSubmit} className="max-w-[1200px] mx-auto flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#58656E]"
              />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nhập tên môn học, mã môn hoặc đề kiểm tra rồi nhấn Enter..."
                className="w-full h-10 pl-10 pr-4 rounded-full bg-[#F6F5F4] text-sm text-[#111827] placeholder:text-[#7A868E] focus:outline-none focus:ring-2 focus:ring-[#2B788B] focus:bg-white"
              />
            </div>
            <button
              type="submit"
              className="px-5 h-10 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold cursor-pointer transition-colors"
            >
              Tìm kiếm
            </button>
          </form>
        </div>
      )}

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E6E8EA] bg-white px-4 py-3 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#58656E]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm môn học, bài giảng hoặc đề thi..."
              className="w-full h-9 pl-9 pr-3 rounded-full bg-[#F6F5F4] text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2B788B]"
            />
          </form>
          <div className="flex flex-wrap gap-2">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-1.5 rounded-full text-xs transition-colors ${
                    active
                      ? 'bg-[#2B788B] text-white font-bold'
                      : 'text-[#58656E] bg-[#F6F5F4] font-semibold'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {!isTeacher && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setClassModalOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#EEF6F8] text-[#2B788B] cursor-pointer"
              >
                {profile.className ? `Lớp ${profile.className} • Đổi lớp` : 'Chọn lớp học'}
              </button>
            )}
          </div>
        </div>
      )}

      <ClassOnboardingModal open={classModalOpen} onClose={() => setClassModalOpen(false)} />
    </header>
  );
}
