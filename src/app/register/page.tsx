'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Sparkles, UserPlus } from 'lucide-react';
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
        'Hệ thống đăng ký tạm thời chưa sẵn sàng. Bạn có thể quay lại trang Đăng nhập để dùng thử nhanh.'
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
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F6F5F4]">
      <div className="lg:w-[440px] bg-[#2B788B] text-white p-8 sm:p-12 flex flex-col justify-between">
        <Link href="/">
          <BrandLogo variant="dark" />
        </Link>

        <div className="my-10 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-white">
            <Sparkles size={13} />
            <span>Tin học THCS • Lớp 6 – 9</span>
          </span>
          <h1 className="text-3xl font-extrabold leading-tight tracking-[-0.02em]">
            Bắt đầu hành trình học Tin học cùng Learnix
          </h1>
          <p className="text-sm text-white/85 leading-relaxed">
            Tạo tài khoản trong vài giây để học bài, làm đề kiểm tra Tin học từ Lớp 6 đến Lớp 9 và theo dõi tiến bộ qua từng chuyên đề.
          </p>
          <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-white/90">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-[#C3DCE3]" />
              <span>Lưu tự động tiến độ học tập và lịch sử điểm kiểm tra</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-[#C3DCE3]" />
              <span>Đăng ký nhanh bằng Google chỉ với một chạm</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-[#C3DCE3]" />
              <span>Giáo viên có thể liên hệ quản trị viên nhà trường để kích hoạt quyền giảng dạy</span>
            </li>
          </ul>
        </div>

        <div className="text-xs text-[#C3DCE3]">
          © Learnix — Nền tảng học tập & kiểm tra Tin học THCS
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md card-soft p-7 sm:p-9 shadow-xs space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#111827]">Đăng ký tài khoản</h2>
            <p className="text-xs text-[#58656E] mt-1">
              Đã có tài khoản?{' '}
              <Link href="/login" className="font-bold text-[#2B788B] hover:underline">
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
            <div className="rounded-xl bg-[#EEF6F8] border border-[#C3DCE3] px-4 py-3 text-xs font-semibold text-[#205E6E]">
              {successMsg}
            </div>
          )}

          <GoogleAuthButton label="Đăng ký nhanh với Google" onError={setErrorMsg} />

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#F1F2F3]" />
            <span className="shrink-0 px-3 text-[11px] font-semibold text-[#58656E]">
              hoặc đăng ký bằng Email
            </span>
            <div className="flex-grow border-t border-[#F1F2F3]" />
          </div>

          <form onSubmit={(e) => void handleRegister(e)} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1.5">Họ và tên</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Minh An"
                className="w-full h-11 px-4 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1.5">Lớp</label>
              <input
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="8A"
                className="w-full h-11 px-4 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hocsinh@truong.edu.vn"
                className="w-full h-11 px-4 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1.5">Mật khẩu (≥ 6 ký tự)</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-full bg-[#2B788B] hover:bg-[#205E6E] disabled:opacity-60 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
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
