'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, LogIn, Sparkles } from 'lucide-react';
import { createBrowserSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { useEdu } from '@/lib/store';
import { GoogleAuthButton } from '@/components/auth/GoogleAuthButton';
import { BrandLogo } from '@/components/common/BrandLogo';

export default function LoginPage() {
  const router = useRouter();
  const { refreshData, switchDemoRole } = useEdu();
  const supabaseReady = isSupabaseConfigured();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error') === 'oauth_failed') {
      setErrorMsg('Đăng nhập Google chưa thành công. Hãy kiểm tra lại cấu hình Google Provider trên Supabase.');
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        'Chưa cấu hình NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY trong .env.local. Bạn có thể dùng ngay Chế độ Demo bên dưới!'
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
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF8F5]">
      <div className="lg:w-[440px] bg-[#1C1917] text-white p-8 sm:p-12 flex flex-col justify-between border-r border-[#1B4240]">
        <Link href="/">
          <BrandLogo variant="dark" />
        </Link>

        <div className="my-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#292524] border border-[#3B3633] text-xs font-bold text-[#FB923C]">
            <Sparkles size={13} />
            <span>Supabase Auth + Demo Mode</span>
          </span>
          <h1 className="text-3xl font-extrabold leading-tight tracking-[-0.02em]">
            Đăng nhập để đồng bộ bài học và điểm kiểm tra
          </h1>
          <p className="text-sm text-[#D6D1C7] leading-relaxed">
            Học sinh theo dõi tiến độ từng môn, làm bài có giải thích chi tiết và hỏi đáp cùng Gia sư KhaiMinh AI. Giáo viên tự tạo môn học, bài giảng và ngân hàng câu hỏi.
          </p>
        </div>

        <div className="text-xs text-[#A8A29E]">
          {supabaseReady
            ? 'Trạng thái: Đã kết nối Supabase Project.'
            : 'Trạng thái: Chưa cấu hình Supabase — Chế độ Demo đang sẵn sàng.'}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md rounded-2xl bg-white border border-[#E7E2D8] p-7 sm:p-9 shadow-xs space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1C1917]">Đăng nhập tài khoản</h2>
            <p className="text-xs text-[#57534E] mt-1">
              Chưa có tài khoản Supabase?{' '}
              <Link href="/register" className="font-bold text-[#C2410C] hover:underline">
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
            <div className="flex-grow border-t border-[#F3EFE8]" />
            <span className="shrink-0 px-3 text-[11px] font-semibold text-[#57534E]">
              hoặc tiếp tục bằng Email
            </span>
            <div className="flex-grow border-t border-[#F3EFE8]" />
          </div>

          <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#57534E] mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hocsinh@truong.edu.vn"
                className="w-full h-11 px-4 rounded-xl border border-[#E7E2D8] bg-[#FAF8F5] text-sm text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#57534E] mb-1.5">Mật khẩu</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-xl border border-[#E7E2D8] bg-[#FAF8F5] text-sm text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <LogIn size={16} />
              <span>{loading ? 'Đang đăng nhập...' : 'Đăng nhập với Supabase'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#F3EFE8] space-y-2.5">
            <p className="text-xs font-bold text-[#57534E] text-center">
              Hoặc trải nghiệm ngay không cần tài khoản (Demo Mode)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => enterDemoAs('student')}
                className="h-10 rounded-xl bg-[#F3EFE8] hover:bg-[#EAE3D7] text-[#1C1917] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span>Học sinh</span>
                <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => enterDemoAs('teacher')}
                className="h-10 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span>Giáo viên</span>
                <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => enterDemoAs('admin')}
                className="h-10 rounded-xl bg-[#FFF1EB] hover:bg-[#FDE5D9] text-[#9A3412] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span>Admin</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
