'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ClipboardCheck,
  Download,
  Layers,
  Plus,
  RotateCcw,
  School,
  Users,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { AnimatedNumber, StaggerSection } from '@/components/common/MotionPrimitives';

export default function TeacherDashboardPage() {
  const { profile, classes, subjects, lessons, quizzes, attempts, backendMode, resetDemoData } = useEdu();
  const [classFilter, setClassFilter] = useState('MY');

  const assignedClasses = useMemo(
    () =>
      profile.role === 'admin'
        ? classes
        : classes.filter((c) => c.teacherId === profile.id),
    [classes, profile.id, profile.role]
  );

  const assignedClassNames = useMemo(
    () => new Set(assignedClasses.map((c) => c.name.trim().toLowerCase())),
    [assignedClasses]
  );

  const visibleAttempts = useMemo(() => {
    if (classFilter === 'ALL') return attempts;
    if (classFilter === 'MY') {
      if (profile.role === 'admin' || assignedClasses.length === 0) return attempts;
      return attempts.filter((a) => assignedClassNames.has(a.className.trim().toLowerCase()));
    }
    return attempts.filter(
      (a) => a.className.trim().toLowerCase() === classFilter.trim().toLowerCase()
    );
  }, [assignedClassNames, assignedClasses.length, attempts, classFilter, profile.role]);

  const avgScore = useMemo(() => {
    if (visibleAttempts.length === 0) return 0;
    return Math.round(visibleAttempts.reduce((s, a) => s + a.score, 0) / visibleAttempts.length);
  }, [visibleAttempts]);

  const handleExportCsv = () => {
    const header = ['Hoc sinh', 'Lop', 'Mon hoc', 'De kiem tra', 'So cau dung', 'Tong cau', 'Diem', 'Thoi gian nop'];
    const rows = visibleAttempts.map((a) => [
      `"${a.studentName.replace(/"/g, '""')}"`,
      `"${a.className.replace(/"/g, '""')}"`,
      `"${a.subjectTitle.replace(/"/g, '""')}"`,
      `"${a.quizTitle.replace(/"/g, '""')}"`,
      String(a.correctCount),
      String(a.totalQuestions),
      String(a.score),
      `"${new Date(a.submittedAt).toLocaleString('vi-VN')}"`,
    ]);

    const csvContent = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `bang-diem-learnix-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <StaggerSection className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] tracking-[-0.02em]">
            Tổng quan Giáo viên
          </h1>
          <p className="text-sm text-[#58656E] mt-1">
            Quản lý môn học, biên soạn bài giảng, ngân hàng đề thi và theo dõi kết quả lớp học.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {backendMode === 'demo' && (
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E6E8EA] hover:bg-[#EEF4F6] text-xs font-bold text-[#111827] cursor-pointer transition-colors"
            >
              <RotateCcw size={14} />
              <span>Khôi phục dữ liệu mẫu</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
          >
            <Download size={14} />
            <span>Xuất bảng điểm CSV</span>
          </button>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <Layers size={15} className="text-[#2B788B]" />
            <span>Số môn học</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2">
            <AnimatedNumber value={subjects.length} />
          </div>
        </div>
        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <BookOpen size={15} className="text-[#205E6E]" />
            <span>Tổng bài giảng</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2">
            <AnimatedNumber value={lessons.length} />
          </div>
        </div>
        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <ClipboardCheck size={15} className="text-[#2B788B]" />
            <span>Đề kiểm tra</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2">
            <AnimatedNumber value={quizzes.length} />
          </div>
        </div>
        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <Users size={15} className="text-[#639B6D]" />
            <span>Lượt nộp • Điểm TB</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2 tabular-nums">
            <AnimatedNumber value={visibleAttempts.length} />{' '}
            <span className="text-sm font-bold text-[#58656E]">({avgScore}/100)</span>
          </div>
        </div>
      </div>

      {/* Lối tắt quản lý */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          data-stagger
          className="rounded-[20px] bg-[#EEF6F8] p-6 flex flex-col justify-between gap-4 shadow-[0_10px_28px_rgba(43,120,139,0.08)]"
        >
          <div>
            <h2 className="text-lg font-extrabold text-[#111827]">Quản lý Môn học & Bài giảng</h2>
            <p className="text-xs text-[#58656E] mt-1.5">
              Tạo môn học mới (Toán, Văn, Anh, Tin học, Vật lý...), sắp xếp bài học theo chặng và gắn link video.
            </p>
          </div>
          <Link
            href="/teacher/subjects"
            className="self-start inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
          >
            <Plus size={15} />
            <span>Mở trình quản lý Môn & Bài</span>
          </Link>
        </div>

        <div
          data-stagger
          className="card-soft p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <h2 className="text-lg font-extrabold text-[#111827]">Ngân hàng Đề kiểm tra</h2>
            <p className="text-xs text-[#58656E] mt-1.5">
              Tạo đề thi theo từng môn/bài học, cài đặt thời gian làm bài, ngưỡng điểm đạt và câu hỏi trắc nghiệm A/B/C/D.
            </p>
          </div>
          <Link
            href="/teacher/quizzes"
            className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-extrabold transition-colors"
          >
            <Plus size={15} />
            <span>Mở trình tạo Đề kiểm tra</span>
          </Link>
        </div>

        <div
          data-stagger
          className="card-soft p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <h2 className="text-lg font-extrabold text-[#111827]">Lớp học tôi phụ trách</h2>
            <p className="text-xs text-[#58656E] mt-1.5">
              Xem các lớp được phân công, lấy mã lớp gửi học sinh và bật/tắt nhận học sinh theo từng lớp.
            </p>
          </div>
          <Link
            href="/teacher/classes"
            className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-extrabold transition-colors"
          >
            <School size={15} />
            <span>Mở danh sách lớp phụ trách</span>
          </Link>
        </div>
      </div>

      {/* Bảng kết quả học sinh gần đây */}
      <div data-stagger className="card-soft overflow-hidden">
        <div className="p-5 border-b border-[#F1F2F3] flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-[#111827]">
            Kết quả nộp bài gần đây ({visibleAttempts.length})
          </h2>
          <select
            aria-label="Lọc kết quả theo lớp"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="h-9 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-xs font-bold text-[#111827]"
          >
            <option value="MY">
              {profile.role === 'admin' ? 'Tất cả các lớp' : `Các lớp tôi phụ trách (${assignedClasses.length})`}
            </option>
            {assignedClasses.map((c) => (
              <option key={c.id} value={c.name}>
                Lớp {c.name} ({c.grade})
              </option>
            ))}
            {profile.role !== 'admin' && <option value="ALL">Xem tất cả các lớp trong trường</option>}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F6F5F4] text-xs font-bold text-[#58656E] border-b border-[#F1F2F3]">
                <th className="py-3 px-4">Học sinh</th>
                <th className="py-3 px-4">Lớp</th>
                <th className="py-3 px-4">Môn học</th>
                <th className="py-3 px-4">Đề kiểm tra</th>
                <th className="py-3 px-4">Kết quả</th>
                <th className="py-3 px-4">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F2F3]">
              {visibleAttempts.map((a) => (
                <tr key={a.id} className="hover:bg-[#F6F5F4]">
                  <td className="py-3 px-4 font-bold text-[#111827]">{a.studentName}</td>
                  <td className="py-3 px-4 text-[#58656E]">{a.className}</td>
                  <td className="py-3 px-4 font-semibold text-[#205E6E]">{a.subjectTitle}</td>
                  <td className="py-3 px-4 text-[#111827]">{a.quizTitle}</td>
                  <td className="py-3 px-4 text-[#58656E] tabular-nums">
                    {a.correctCount}/{a.totalQuestions} câu
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${
                        a.score >= 80
                          ? 'bg-[#EEF6F8] text-[#205E6E]'
                          : a.score >= 60
                          ? 'bg-[#FEF3C7] text-[#B45309]'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {a.score}/100
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </StaggerSection>
  );
}
