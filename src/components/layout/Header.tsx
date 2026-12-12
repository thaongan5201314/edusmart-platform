'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Database,
  LogIn,
  LogOut,
  Menu,
  Search,
  UserCheck,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import type { UserRole } from '@/types/edu';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

/** Header đi kèm thanh bar trái dành cho Admin. */
export function Header({ onOpenMobileMenu }: HeaderProps) {
  const router = useRouter();
  const {
    backendMode,
    isAuthenticated,
    profile,
    searchQuery,
    setSearchQuery,
    switchDemoRole,
    signOut,
  } = useEdu();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/subjects');
  };

  const handleSelectRole = (nextRole: UserRole) => {
    switchDemoRole(nextRole);
    router.push(nextRole === 'admin' ? '/admin' : nextRole === 'teacher' ? '/teacher' : '/');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E7E2D8] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Mở menu"
          className="lg:hidden p-2 rounded-xl border border-[#E7E2D8] text-[#1C1917] hover:bg-[#F3EFE8] cursor-pointer"
        >
          <Menu size={20} />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md hidden sm:block">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#57534E]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm môn học, bài giảng hoặc đề kiểm tra..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#F3EFE8] border border-[#E7E2D8] text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#C2410C] focus:bg-white transition-colors"
          />
        </form>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {backendMode === 'demo' && (
          <>
            <span
              title="Chế độ Demo lưu trên trình duyệt (localStorage)"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]"
            >
              <Database size={14} />
              <span>Demo Mode</span>
            </span>
            <select
              aria-label="Chuyển vai trò Demo"
              value={profile.role}
              onChange={(e) => handleSelectRole(e.target.value as UserRole)}
              className="h-8 px-2.5 rounded-xl bg-[#F3EFE8] hover:bg-[#EAE3D7] border border-[#E7E2D8] text-xs font-bold text-[#1C1917] cursor-pointer focus:outline-none focus:border-[#C2410C]"
            >
              <option value="student">Demo: Học sinh</option>
              <option value="teacher">Demo: Giáo viên</option>
              <option value="admin">Demo: Admin</option>
            </select>
          </>
        )}

        <div className="hidden sm:flex items-center gap-2.5 pl-2.5 border-l border-[#E7E2D8]">
          <div className="w-9 h-9 rounded-full bg-[#C2410C] text-white flex items-center justify-center text-sm font-bold shadow-xs">
            {profile.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="leading-tight">
            <div className="text-xs font-bold text-[#1C1917]">{profile.fullName}</div>
            <div className="text-[11px] text-[#57534E] flex items-center gap-1">
              <UserCheck size={11} className="text-[#C2410C]" />
              <span>Quản trị viên</span>
            </div>
          </div>
        </div>

        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition-colors shadow-xs"
          >
            <LogIn size={14} />
            <span>Đăng nhập</span>
          </Link>
        )}
      </div>
    </header>
  );
}
