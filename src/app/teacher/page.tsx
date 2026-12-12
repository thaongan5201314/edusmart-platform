'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ClipboardCheck,
  Download,
  Layers,
  Plus,
  RotateCcw,
  Users,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { AnimatedNumber, StaggerSection } from '@/components/common/MotionPrimitives';

export default function TeacherDashboardPage() {
  const { subjects, lessons, quizzes, attempts, backendMode, resetDemoData } = useEdu();

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    return Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length);
  }, [attempts]);

  const handleExportCsv = () => {
    const header = ['Hoc sinh', 'Lop', 'Mon hoc', 'De kiem tra', 'So cau dung', 'Tong cau', 'Diem', 'Thoi gian nop'];
    const rows = attempts.map((a) => [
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
    link.setAttribute('download', `bang-diem-vinastudy-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <StaggerSection className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#102A2A] tracking-[-0.02em]">
            Tổng quan Giáo viên
          </h1>
          <p className="text-sm text-[#4B6565] mt-1">
            Quản lý môn học, biên soạn bài giảng, ngân hàng đề thi và theo dõi kết quả lớp học.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {backendMode === 'demo' && (
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#D8E7E4] hover:bg-[#EDF5F3] text-xs font-bold text-[#102A2A] cursor-pointer transition-colors"
            >
              <RotateCcw size={14} />
              <span>Khôi phục dữ liệu mẫu</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
          >
            <Download size={14} />
            <span>Xuất bảng điểm CSV</span>
          </button>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div data-stagger className="rounded-2xl bg-white border border-[#D8E7E4] p-5">
          <div className="text-xs font-bold text-[#4B6565] flex items-center gap-1.5">
            <Layers size={15} className="text-[#0D9488]" />
            <span>Số môn học</span>
          </div>
          <div className="text-2xl font-extrabold text-[#102A2A] mt-2">
            <AnimatedNumber value={subjects.length} />
          </div>
        </div>
        <div data-stagger className="rounded-2xl bg-white border border-[#D8E7E4] p-5">
          <div className="text-xs font-bold text-[#4B6565] flex items-center gap-1.5">
            <BookOpen size={15} className="text-[#0F766E]" />
            <span>Tổng bài giảng</span>
          </div>
          <div className="text-2xl font-extrabold text-[#102A2A] mt-2">
            <AnimatedNumber value={lessons.length} />
          </div>
        </div>
        <div data-stagger className="rounded-2xl bg-white border border-[#D8E7E4] p-5">
          <div className="text-xs font-bold text-[#4B6565] flex items-center gap-1.5">
            <ClipboardCheck size={15} className="text-[#0D9488]" />
            <span>Đề kiểm tra</span>
          </div>
          <div className="text-2xl font-extrabold text-[#102A2A] mt-2">
            <AnimatedNumber value={quizzes.length} />
          </div>
        </div>
        <div data-stagger className="rounded-2xl bg-white border border-[#D8E7E4] p-5">
          <div className="text-xs font-bold text-[#4B6565] flex items-center gap-1.5">
            <Users size={15} className="text-[#D97706]" />
            <span>Lượt nộp • Điểm TB</span>
          </div>
          <div className="text-2xl font-extrabold text-[#102A2A] mt-2 tabular-nums">
            <AnimatedNumber value={attempts.length} />{' '}
            <span className="text-sm font-bold text-[#4B6565]">({avgScore}/100)</span>
          </div>
        </div>
      </div>

      {/* Lối tắt quản lý */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          data-stagger
          className="rounded-2xl bg-[#0F2928] border border-[#1E4745] text-white p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <h2 className="text-lg font-extrabold">Quản lý Môn học & Bài giảng</h2>
            <p className="text-xs text-[#B7D5D2] mt-1.5">
              Tạo môn học mới (Toán, Văn, Anh, Tin học, Vật lý...), sắp xếp bài học theo chặng và gắn link video.
            </p>
          </div>
          <Link
            href="/teacher/subjects"
            className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#102A2A] text-xs font-extrabold transition-colors"
          >
            <Plus size={15} />
            <span>Mở trình quản lý Môn & Bài</span>
          </Link>
        </div>

        <div
          data-stagger
          className="rounded-2xl bg-white border border-[#D8E7E4] p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <h2 className="text-lg font-extrabold text-[#102A2A]">Ngân hàng Đề kiểm tra</h2>
            <p className="text-xs text-[#4B6565] mt-1.5">
              Tạo đề thi theo từng môn/bài học, cài đặt thời gian làm bài, ngưỡng điểm đạt và câu hỏi trắc nghiệm A/B/C/D.
            </p>
          </div>
          <Link
            href="/teacher/quizzes"
            className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-extrabold transition-colors"
          >
            <Plus size={15} />
            <span>Mở trình tạo Đề kiểm tra</span>
          </Link>
        </div>
      </div>

      {/* Bảng kết quả học sinh gần đây */}
      <div data-stagger className="rounded-2xl bg-white border border-[#D8E7E4] overflow-hidden">
        <div className="p-5 border-b border-[#EDF5F3] flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#102A2A]">
            Kết quả nộp bài gần đây ({attempts.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F6FAF9] text-xs font-bold text-[#4B6565] border-b border-[#EDF5F3]">
                <th className="py-3 px-4">Học sinh</th>
                <th className="py-3 px-4">Lớp</th>
                <th className="py-3 px-4">Môn học</th>
                <th className="py-3 px-4">Đề kiểm tra</th>
                <th className="py-3 px-4">Kết quả</th>
                <th className="py-3 px-4">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF5F3]">
              {attempts.map((a) => (
                <tr key={a.id} className="hover:bg-[#F6FAF9]">
                  <td className="py-3 px-4 font-bold text-[#102A2A]">{a.studentName}</td>
                  <td className="py-3 px-4 text-[#4B6565]">{a.className}</td>
                  <td className="py-3 px-4 font-semibold text-[#0F766E]">{a.subjectTitle}</td>
                  <td className="py-3 px-4 text-[#102A2A]">{a.quizTitle}</td>
                  <td className="py-3 px-4 text-[#4B6565] tabular-nums">
                    {a.correctCount}/{a.totalQuestions} câu
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${
                        a.score >= 80
                          ? 'bg-[#E6F7F5] text-[#0F766E]'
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
