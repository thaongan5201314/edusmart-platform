'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, KeyRound, Sparkles, UserPlus } from 'lucide-react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { GoogleAuthButton } from '@/components/auth/GoogleAuthButton';
import { BrandLogo } from '@/components/common/BrandLogo';
import { SEED_CLASSES } from '@/lib/seedData';
import type { Classroom } from '@/types/edu';

function normalizeCode(raw: string): string {
  return raw.trim().replace(/\s+/g, '').toUpperCase();
}

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [classCode, setClassCode] = useState('');
  const [classes, setClasses] = useState<Classroom[]>(SEED_CLASSES);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    let cancelled = false;
    const loadClasses = async () => {
      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { data, error } = await supabase
        .from('classes')
        .select('id, name, grade, join_code, school, is_active, created_at')
        .eq('is_active', true)
        .order('grade', { ascending: true })
        .order('name', { ascending: true });
      if (!cancelled && !error && data && data.length > 0) {
        setClasses(
          data.map((row) => ({
            id: String(row.id),
            name: String(row.name),
            grade: String(row.grade ?? 'Khối 6'),
            joinCode: String(row.join_code),
            school: String(row.school ?? 'THCS Thực Hành'),
            isActive: Boolean(row.is_active),
            createdAt: String(row.created_at),
          }))
        );
      }
    };
    void loadClasses();
    return () => {
      cancelled = true;
    };
  }, []);

  const matchedByCode = useMemo(() => {
    const norm = normalizeCode(classCode);
    if (!norm) return null;
    return classes.find((c) => c.isActive && normalizeCode(c.joinCode) === norm) ?? null;
  }, [classCode, classes]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanName = fullName.trim();
    if (!cleanName) {
      setErrorMsg('Vui lòng nhập họ và tên.');
      return;
    }

    const resolvedClass = matchedByCode;
    if (!resolvedClass) {
      setErrorMsg(
        'Mã lớp không hợp lệ hoặc lớp đã tạm đóng. Vui lòng nhập đúng mã lớp do giáo viên cung cấp.'
      );
      return;
    }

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
          full_name: cleanName,
          class_name: resolvedClass.name,
          class_code: resolvedClass.joinCode,
        },
      },
    });
    setLoading(false);

    if (error) {
      setErrorMsg(error.message || 'Không thể đăng ký tài khoản.');
      return;
    }

    setSuccessMsg(
      `Đăng ký vào Lớp ${resolvedClass.name} thành công! Vui lòng kiểm tra email xác nhận (nếu bật xác thực email) rồi đăng nhập.`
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

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#58656E]">
                Mã lớp học <span className="font-normal text-[#7A868E]">(do giáo viên cung cấp)</span>
              </label>
              <div className="relative">
                <KeyRound
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#58656E]"
                />
                <input
                  required
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  placeholder="Nhập mã lớp (vd: 6A2026)"
                  className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm font-mono uppercase tracking-wider text-[#111827] focus:outline-none focus:border-[#2B788B]"
                />
              </div>
              {classCode.trim() && (
                matchedByCode ? (
                  <div className="rounded-xl bg-[#EBF5ED] border border-[#C6E6CC] px-3 py-2 text-xs font-semibold text-[#285932] flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span>
                      Tìm thấy: Lớp {matchedByCode.name} • {matchedByCode.grade}
                    </span>
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#FEF3C7]/70 border border-[#FDE68A] px-3 py-2 text-xs font-medium text-[#92400E] flex items-center gap-1.5">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>Chưa khớp mã lớp nào đang mở. Hãy kiểm tra lại với giáo viên.</span>
                  </div>
                )
              )}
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
