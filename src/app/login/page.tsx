'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, GraduationCap, LogIn, Sparkles } from 'lucide-react';
import { createBrowserSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { useEdu } from '@/lib/store';
import { GoogleAuthButton } from '@/components/auth/GoogleAuthButton';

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
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f7f8ff]">
      <div className="lg:w-[440px] bg-[linear-gradient(165deg,#2c137d_0%,#1a0b51_100%)] text-white p-8 sm:p-12 flex flex-col justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-[linear-gradient(135deg,#6538e9,#4ce6ff)] flex items-center justify-center">
            <GraduationCap size={24} />
          </span>
          <div>
            <div className="text-lg font-extrabold">
              EduSmart <span className="text-[#FFD44D]">Hub</span>
            </div>
            <div className="text-xs text-[#d6cdfd]">Học & Kiểm tra Đa môn</div>
          </div>
        </Link>

        <div className="my-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#4ce6ff]">
            <Sparkles size={13} />
            <span>Supabase Auth + Demo Mode</span>
          </span>
          <h1 className="text-3xl font-extrabold leading-tight">
            Đăng nhập để đồng bộ bài học và điểm kiểm tra
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Học sinh theo dõi tiến độ từng môn, làm bài có giải thích chi tiết và hỏi đáp cùng Gia sư AI. Giáo viên tự tạo môn học, bài giảng và ngân hàng câu hỏi.
          </p>
        </div>

        <div className="text-xs text-white/60">
          {supabaseReady
            ? 'Trạng thái: Đã kết nối Supabase Project.'
            : 'Trạng thái: Chưa cấu hình Supabase — Chế độ Demo đang sẵn sàng.'}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md rounded-3xl bg-white border border-[#e5e8fb] p-7 sm:p-9 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1a0b51]">Đăng nhập tài khoản</h2>
            <p className="text-xs text-[#5c5787] mt-1">
              Chưa có tài khoản Supabase?{' '}
              <Link href="/register" className="font-bold text-[#6538e9] hover:underline">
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
            <div className="flex-grow border-t border-[#eef1ff]" />
            <span className="shrink-0 px-3 text-[11px] font-semibold text-[#8682ad]">
              hoặc tiếp tục bằng Email
            </span>
            <div className="flex-grow border-t border-[#eef1ff]" />
          </div>

          <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#5c5787] mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hocsinh@truong.edu.vn"
                className="w-full h-11 px-4 rounded-xl border border-[#dce1fb] bg-[#f8f9ff] text-sm focus:outline-none focus:border-[#6538e9]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5c5787] mb-1.5">Mật khẩu</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-xl border border-[#dce1fb] bg-[#f8f9ff] text-sm focus:outline-none focus:border-[#6538e9]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-[#6538e9] hover:bg-[#5329d1] disabled:opacity-60 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn size={16} />
              <span>{loading ? 'Đang đăng nhập...' : 'Đăng nhập với Supabase'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#eef1ff] space-y-2.5">
            <p className="text-xs font-bold text-[#6e6a99] text-center">
              Hoặc trải nghiệm ngay không cần tài khoản (Demo Mode)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => enterDemoAs('student')}
                className="h-10 rounded-xl bg-[#f4f6ff] hover:bg-[#ebefff] text-[#211b55] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Học sinh</span>
                <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => enterDemoAs('teacher')}
                className="h-10 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Giáo viên</span>
                <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => enterDemoAs('admin')}
                className="h-10 rounded-xl bg-violet-100 hover:bg-violet-200 text-[#1a0b51] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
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
