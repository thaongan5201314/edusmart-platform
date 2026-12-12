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
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E6E8EA] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Mở menu"
          className="lg:hidden p-2 rounded-full border border-[#E6E8EA] text-[#111827] hover:bg-[#F6F5F4] cursor-pointer"
        >
          <Menu size={20} />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md hidden sm:block">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#58656E]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm môn học, bài giảng hoặc đề kiểm tra..."
            className="w-full h-10 pl-10 pr-4 rounded-full bg-[#F6F5F4] border border-transparent text-sm text-[#111827] placeholder:text-[#7A868E] focus:outline-none focus:border-[#2B788B] focus:bg-white transition-colors"
          />
        </form>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {backendMode === 'demo' && (
          <>
            <span
              title="Chế độ Demo lưu trên trình duyệt (localStorage)"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#F2D4DC] text-[#8E435A]"
            >
              <Database size={13} />
              <span>Demo Mode</span>
            </span>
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
          </>
        )}

        <div className="hidden sm:flex items-center gap-2.5 pl-2.5 border-l border-[#E6E8EA]">
          <div className="w-9 h-9 rounded-full bg-[#C3DCE3] text-[#1D5666] flex items-center justify-center text-sm font-extrabold">
            {profile.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="leading-tight">
            <div className="text-xs font-bold text-[#111827]">{profile.fullName}</div>
            <div className="text-[11px] text-[#58656E] flex items-center gap-1">
              <UserCheck size={11} className="text-[#2B788B]" />
              <span>Quản trị viên</span>
            </div>
          </div>
        </div>

        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2D4DC] hover:bg-[#eabec9] text-[#8E435A] text-xs font-bold transition-colors cursor-pointer"
          >
            <LogOut size={13} />
            <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
          >
            <LogIn size={13} />
            <span>Đăng nhập</span>
          </Link>
        )}
      </div>
    </header>
  );
}
