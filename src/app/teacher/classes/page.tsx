'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  School,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { StaggerSection } from '@/components/common/MotionPrimitives';
import type { Classroom } from '@/types/edu';

export default function TeacherClassesPage() {
  const { profile, classes, allUsers, toggleClassActive } = useEdu();
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');

  const isAdmin = profile.role === 'admin';

  const visibleClasses = useMemo(
    () => (isAdmin ? classes : classes.filter((c) => c.teacherId === profile.id)),
    [classes, isAdmin, profile.id]
  );

  const visibleClassNames = useMemo(
    () => new Set(visibleClasses.map((c) => c.name.trim().toLowerCase())),
    [visibleClasses]
  );

  const students = useMemo(() => {
    const allStudents = allUsers.filter((u) => u.role === 'student');
    if (isAdmin) return allStudents;
    return allStudents.filter((s) => visibleClassNames.has(s.className.trim().toLowerCase()));
  }, [allUsers, isAdmin, visibleClassNames]);

  const filteredStudents = useMemo(() => {
    if (classFilter === 'ALL') return students;
    return students.filter(
      (s) => s.className.trim().toLowerCase() === classFilter.trim().toLowerCase()
    );
  }, [students, classFilter]);

  if (profile.role !== 'teacher' && profile.role !== 'admin') {
    return (
      <div className="card-soft p-8 max-w-xl mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[#EEF6F8] text-[#2B788B] flex items-center justify-center mx-auto">
          <ShieldAlert size={24} />
        </div>
        <h1 className="text-xl font-extrabold text-[#111827]">Khu vực dành cho Giáo viên</h1>
        <p className="text-sm text-[#58656E]">
          Chỉ giáo viên hoặc quản trị viên mới có thể xem danh sách lớp học phụ trách.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-4 py-2.5 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
        >
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const handleCopy = (c: Classroom) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(c.joinCode).catch(() => {});
    }
    setCopiedId(c.id);
    setTimeout(() => setCopiedId((prev) => (prev === c.id ? '' : prev)), 1800);
  };

  const handleToggle = async (c: Classroom) => {
    setErrorMsg('');
    setNotice('');
    try {
      await toggleClassActive(c.id, !c.isActive);
      setNotice(
        !c.isActive
          ? `Đã mở nhận học sinh cho Lớp ${c.name}.`
          : `Đã tạm đóng nhận học sinh cho Lớp ${c.name}.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể cập nhật trạng thái lớp.');
    }
  };

  return (
    <StaggerSection className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] tracking-[-0.02em] flex items-center gap-2.5">
            <School size={25} className="text-[#2B788B]" />
            <span>{isAdmin ? 'Toàn bộ Lớp học' : 'Lớp học tôi phụ trách'}</span>
          </h1>
          <p className="text-sm text-[#58656E] mt-1">
            {isAdmin
              ? 'Xem danh sách lớp toàn trường. Để tạo mới, xóa hoặc phân công giáo viên, vui lòng thực hiện trong Trang Quản trị.'
              : 'Lấy mã lớp gửi học sinh đăng ký và bật/tắt trạng thái nhận học sinh cho các lớp được Admin phân công.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold"
            >
              <ShieldCheck size={14} />
              <span>Tạo &amp; Phân công lớp (Admin)</span>
            </Link>
          )}
          <Link
            href="/teacher"
            className="px-4 py-2 rounded-xl bg-white border border-[#E6E8EA] hover:bg-[#EEF4F6] text-xs font-bold text-[#111827]"
          >
            ← Về Tổng quan Giáo viên
          </Link>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl bg-[#EBF5ED] border border-[#C6E6CC] px-4 py-2.5 text-xs font-semibold text-[#285932]">
          {notice}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      {visibleClasses.length === 0 ? (
        <div data-stagger className="card-soft p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF6F8] text-[#2B788B] flex items-center justify-center mx-auto">
            <School size={22} />
          </div>
          <h2 className="text-base font-extrabold text-[#111827]">
            Chưa có lớp học nào được phân công
          </h2>
          <p className="text-sm text-[#58656E] max-w-md mx-auto">
            Bạn chưa được Quản trị viên phân công phụ trách lớp nào. Vui lòng liên hệ Admin để được gán lớp.
          </p>
        </div>
      ) : (
        <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleClasses.map((c) => {
            const studentCount = students.filter(
              (s) => s.className.trim().toLowerCase() === c.name.trim().toLowerCase()
            ).length;
            return (
              <div
                key={c.id}
                className={`card-soft p-5 flex flex-col justify-between gap-4 border ${
                  c.isActive ? 'border-[#E6E8EA]' : 'border-amber-200 bg-amber-50/30'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-extrabold text-[#111827]">Lớp {c.name}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EEF6F8] text-[#205E6E]">
                        {c.grade}
                      </span>
                    </div>
                    <p className="text-xs text-[#58656E] mt-1">{studentCount} học sinh</p>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      c.isActive
                        ? 'bg-[#EBF5ED] text-[#285932]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {c.isActive ? 'Đang mở' : 'Tạm đóng'}
                  </span>
                </div>

                <div className="rounded-xl bg-[#F6F5F4] border border-[#E6E8EA] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="text-xs text-[#58656E]">
                    Mã lớp:{' '}
                    <code className="font-mono font-extrabold text-[#111827] tracking-wider">
                      {c.joinCode}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(c)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E6E8EA] hover:bg-[#EEF6F8] text-[11px] font-bold text-[#2B788B] cursor-pointer"
                  >
                    {copiedId === c.id ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedId === c.id ? 'Đã chép' : 'Sao chép mã'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void handleToggle(c)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E8EA] hover:bg-[#F6F5F4] text-xs font-bold text-[#111827] cursor-pointer"
                  >
                    {c.isActive ? <EyeOff size={13} /> : <Eye size={13} />}
                    <span>{c.isActive ? 'Tạm đóng nhận HS' : 'Mở lại nhận HS'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Danh sách học sinh thuộc các lớp phụ trách */}
      <div data-stagger className="card-soft overflow-hidden">
        <div className="p-5 border-b border-[#F1F2F3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-[#2B788B]" />
            <h2 className="text-base font-extrabold text-[#111827]">
              Danh sách học sinh ({filteredStudents.length})
            </h2>
          </div>

          <select
            aria-label="Lọc học sinh theo lớp"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="h-9 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-xs font-bold text-[#111827]"
          >
            <option value="ALL">
              {isAdmin ? `Tất cả các lớp (${students.length})` : `Các lớp tôi phụ trách (${students.length})`}
            </option>
            {visibleClasses.map((c) => (
              <option key={c.id} value={c.name}>
                Lớp {c.name} ({c.grade})
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F6F5F4] text-xs font-bold text-[#58656E] border-b border-[#F1F2F3]">
                <th className="py-3 px-4">Học sinh</th>
                <th className="py-3 px-4">Lớp</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Trường</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F2F3]">
              {filteredStudents.map((s) => (
                <tr key={s.id} className="hover:bg-[#F6F5F4]">
                  <td className="py-3 px-4 font-bold text-[#111827]">{s.fullName}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#EEF6F8] text-[#205E6E]">
                      {s.className ? `Lớp ${s.className}` : 'Chưa chọn lớp'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#58656E]">{s.email}</td>
                  <td className="py-3 px-4 text-[#58656E]">{s.school}</td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-sm text-[#58656E]">
                    Chưa có học sinh nào trong lớp này.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </StaggerSection>
  );
}
