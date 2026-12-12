'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Cloud,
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

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const router = useRouter();
  const {
    backendMode,
    supabaseReady,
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
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-[#e5e8fb] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Mở menu"
          className="lg:hidden p-2 rounded-xl border border-[#e5e8fb] text-[#211b55] hover:bg-[#f7f8ff]"
        >
          <Menu size={20} />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md hidden sm:block">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e6a99]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm môn học, bài giảng hoặc đề kiểm tra..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#f4f6ff] border border-[#e5e8fb] text-sm text-[#211b55] placeholder:text-[#8682ad] focus:outline-none focus:border-[#6538e9] focus:bg-white transition-colors"
          />
        </form>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <span
          title={
            backendMode === 'supabase'
              ? 'Đang kết nối Supabase PostgreSQL'
              : supabaseReady
              ? 'Đã cấu hình Supabase, hiện đang dùng Demo Mode (chưa đăng nhập)'
              : 'Chế độ Demo lưu trên trình duyệt (localStorage)'
          }
          className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
            backendMode === 'supabase'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-violet-50 text-[#6538e9] border-violet-200'
          }`}
        >
          {backendMode === 'supabase' ? <Cloud size={14} /> : <Database size={14} />}
          <span>{backendMode === 'supabase' ? 'Supabase Cloud' : 'Demo Mode'}</span>
        </span>

        {backendMode === 'demo' && (
          <select
            aria-label="Chuyển vai trò Demo"
            value={profile.role}
            onChange={(e) => handleSelectRole(e.target.value as UserRole)}
            className="h-8 px-2.5 rounded-xl bg-[#f4f6ff] hover:bg-[#ebefff] border border-[#dce1fb] text-xs font-bold text-[#211b55] cursor-pointer focus:outline-none focus:border-[#6538e9]"
          >
            <option value="student">Demo: Học sinh</option>
            <option value="teacher">Demo: Giáo viên</option>
            <option value="admin">Demo: Admin</option>
          </select>
        )}

        <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-[#e5e8fb]">
          <div className="w-9 h-9 rounded-full bg-[linear-gradient(135deg,#6538e9,#4ce6ff)] text-white flex items-center justify-center text-sm font-bold shadow-sm">
            {profile.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="leading-tight">
            <div className="text-xs font-bold text-[#211b55] flex items-center gap-1">
              <span>{profile.fullName}</span>
            </div>
            <div className="text-[11px] text-[#6e6a99] flex items-center gap-1">
              <UserCheck size={11} />
              <span>
                {profile.role === 'admin'
                  ? 'Quản trị viên'
                  : profile.role === 'teacher'
                  ? 'Giáo viên'
                  : `Học sinh • ${profile.className}`}
              </span>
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#6538e9] hover:bg-[#5428d4] text-white text-xs font-bold transition-colors shadow-sm"
          >
            <LogIn size={14} />
            <span>Đăng nhập</span>
          </Link>
        )}
      </div>
    </header>
  );
}
