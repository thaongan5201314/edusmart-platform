'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen, CheckCircle2, LogIn } from 'lucide-react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { useEdu } from '@/lib/store';
import { GoogleAuthButton } from '@/components/auth/GoogleAuthButton';
import { BrandLogo } from '@/components/common/BrandLogo';

export default function LoginPage() {
  const router = useRouter();
  const { refreshData, switchDemoRole } = useEdu();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error') === 'oauth_failed') {
      setErrorMsg('Đăng nhập Google chưa thành công. Vui lòng thử lại.');
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        'Hệ thống đăng nhập tạm thời chưa sẵn sàng. Bạn có thể dùng thử nhanh bên dưới.'
      );
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setErrorMsg(error.message || 'Đăng nhập thất bại. Vui lòng kiểm tra email và mật khẩu.');
      return;
    }

    await refreshData();
    router.push('/');
  };

  const enterDemoAs = (role: 'student' | 'teacher' | 'admin') => {
    switchDemoRole(role);
    router.push(role === 'admin' ? '/admin' : role === 'teacher' ? '/teacher' : '/');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F6F5F4]">
      <div className="lg:w-[440px] bg-[#2B788B] text-white p-8 sm:p-12 flex flex-col justify-between">
        <Link href="/">
          <BrandLogo variant="dark" />
        </Link>

        <div className="my-10 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-white">
            <BookOpen size={13} />
            <span>Tin học THCS • Lớp 6 – 9</span>
          </span>
          <h1 className="text-3xl font-extrabold leading-tight tracking-[-0.02em]">
            Chào mừng bạn trở lại với Learnix
          </h1>
          <p className="text-sm text-white/85 leading-relaxed">
            Tiếp tục hành trình học tập Tin học THCS mỗi ngày với bài giảng trực quan theo từng khối lớp, đề kiểm tra có giải thích chi tiết và gia sư Learnix AI luôn sẵn sàng hỗ trợ.
          </p>
          <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-white/90">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-[#C3DCE3]" />
              <span>Lộ trình Tin học chuẩn từ Lớp 6 đến Lớp 9</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-[#C3DCE3]" />
              <span>Chấm điểm tự động kèm giải thích chi tiết từng câu</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-[#C3DCE3]" />
              <span>Hỏi đáp trực tiếp cùng trợ lý Learnix AI 24/7</span>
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
            <h2 className="text-2xl font-extrabold text-[#111827]">Đăng nhập</h2>
            <p className="text-xs text-[#58656E] mt-1">
              Chưa có tài khoản?{' '}
              <Link href="/register" className="font-bold text-[#2B788B] hover:underline">
                Đăng ký ngay
              </Link>
            </p>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-700">
              {errorMsg}
            </div>
          )}

          <GoogleAuthButton label="Đăng nhập với Google" onError={setErrorMsg} />

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#F1F2F3]" />
            <span className="shrink-0 px-3 text-[11px] font-semibold text-[#58656E]">
              hoặc tiếp tục bằng Email
            </span>
            <div className="flex-grow border-t border-[#F1F2F3]" />
          </div>

          <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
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
              <label className="block text-xs font-bold text-[#58656E] mb-1.5">Mật khẩu</label>
              <input
                type="password"
                required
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
              <LogIn size={16} />
              <span>{loading ? 'Đang đăng nhập...' : 'Đăng nhập'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#F1F2F3] space-y-2.5">
            <p className="text-xs font-bold text-[#58656E] text-center">
              Hoặc dùng thử nhanh không cần đăng nhập
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => enterDemoAs('student')}
                className="h-10 rounded-full bg-[#EEF4F6] hover:bg-[#C3DCE3]/50 text-[#111827] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span>Học sinh</span>
                <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => enterDemoAs('teacher')}
                className="h-10 rounded-full bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span>Giáo viên</span>
                <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => enterDemoAs('admin')}
                className="h-10 rounded-full bg-[#EEF6F8] hover:bg-[#C3DCE3] text-[#205E6E] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span>Quản trị</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
