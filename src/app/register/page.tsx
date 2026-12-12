'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { UserPlus } from 'lucide-react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { GoogleAuthButton } from '@/components/auth/GoogleAuthButton';
import { BrandLogo } from '@/components/common/BrandLogo';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('8A');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        'Chưa cấu hình biến môi trường Supabase trong .env.local. Hãy quay lại Đăng nhập để dùng Chế độ Demo.'
      );
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          class_name: className.trim(),
        },
      },
    });
    setLoading(false);

    if (error) {
      setErrorMsg(error.message || 'Không thể đăng ký tài khoản.');
      return;
    }

    setSuccessMsg(
      'Đăng ký thành công! Vui lòng kiểm tra email xác nhận (nếu bật xác thực email) rồi đăng nhập.'
    );
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F6FAF9]">
      <div className="lg:w-[440px] bg-[#0F2928] text-white p-8 sm:p-12 flex flex-col justify-between border-r border-[#1B4240]">
        <Link href="/">
          <BrandLogo variant="dark" />
        </Link>

        <div className="my-10 space-y-4">
          <h1 className="text-3xl font-extrabold leading-tight tracking-[-0.02em]">
            Tạo tài khoản học tập trên VinaStudy
          </h1>
          <p className="text-sm text-[#B7D5D2] leading-relaxed">
            Tài khoản mới mặc định có vai trò Học sinh để đảm bảo bảo mật phân quyền. Để cấp quyền Giáo viên, Quản trị viên có thể đổi trực tiếp trong trang{' '}
            <code className="bg-[#163837] px-1.5 py-0.5 rounded text-[#5EEAD4]">/admin</code>.
          </p>
        </div>

        <div className="text-xs text-[#7DA8A3]">PostgreSQL + Row Level Security (RLS)</div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md rounded-2xl bg-white border border-[#D8E7E4] p-7 sm:p-9 shadow-xs space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#102A2A]">Đăng ký tài khoản</h2>
            <p className="text-xs text-[#4B6565] mt-1">
              Đã có tài khoản?{' '}
              <Link href="/login" className="font-bold text-[#0D9488] hover:underline">
                Đăng nhập
              </Link>
            </p>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-700">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="rounded-xl bg-[#E6F7F5] border border-[#B2E6DF] px-4 py-3 text-xs font-semibold text-[#0F766E]">
              {successMsg}
            </div>
          )}

          <GoogleAuthButton label="Đăng ký nhanh với Google" onError={setErrorMsg} />

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#EDF5F3]" />
            <span className="shrink-0 px-3 text-[11px] font-semibold text-[#4B6565]">
              hoặc đăng ký bằng Email
            </span>
            <div className="flex-grow border-t border-[#EDF5F3]" />
          </div>

          <form onSubmit={(e) => void handleRegister(e)} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#4B6565] mb-1.5">Họ và tên</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Minh An"
                className="w-full h-11 px-4 rounded-xl border border-[#D8E7E4] bg-[#F6FAF9] text-sm text-[#102A2A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4B6565] mb-1.5">Lớp</label>
              <input
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="8A"
                className="w-full h-11 px-4 rounded-xl border border-[#D8E7E4] bg-[#F6FAF9] text-sm text-[#102A2A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4B6565] mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hocsinh@truong.edu.vn"
                className="w-full h-11 px-4 rounded-xl border border-[#D8E7E4] bg-[#F6FAF9] text-sm text-[#102A2A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4B6565] mb-1.5">Mật khẩu (≥ 6 ký tự)</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-xl border border-[#D8E7E4] bg-[#F6FAF9] text-sm text-[#102A2A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-60 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <UserPlus size={16} />
              <span>{loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
