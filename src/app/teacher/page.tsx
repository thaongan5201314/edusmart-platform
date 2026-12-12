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
    link.setAttribute('download', `bang-diem-edusmart-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1a0b51]">Tổng quan Giáo viên</h1>
          <p className="text-sm text-[#5c5787] mt-1">
            Quản lý môn học, biên soạn bài giảng, ngân hàng đề thi và theo dõi kết quả lớp học.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {backendMode === 'demo' && (
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#dce1fb] hover:bg-[#f4f6ff] text-xs font-bold text-[#211b55] cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Khôi phục dữ liệu mẫu</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Download size={14} />
            <span>Xuất bảng điểm CSV</span>
          </button>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <Layers size={15} className="text-[#6538e9]" />
            <span>Số môn học</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">{subjects.length}</div>
        </div>
        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <BookOpen size={15} className="text-sky-600" />
            <span>Tổng bài giảng</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">{lessons.length}</div>
        </div>
        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <ClipboardCheck size={15} className="text-emerald-600" />
            <span>Đề kiểm tra</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">{quizzes.length}</div>
        </div>
        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <Users size={15} className="text-amber-500" />
            <span>Lượt nộp • Điểm TB</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">
            {attempts.length} <span className="text-sm font-bold text-[#6e6a99]">({avgScore}/100)</span>
          </div>
        </div>
      </div>

      {/* Lối tắt quản lý */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[linear-gradient(135deg,#2c137d,#6538e9)] text-white p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold">Quản lý Môn học & Bài giảng</h2>
            <p className="text-xs text-white/80 mt-1.5">
              Tạo môn học mới (Toán, Văn, Anh, Tin học, Vật lý...), sắp xếp bài học theo chặng và gắn link video.
            </p>
          </div>
          <Link
            href="/teacher/subjects"
            className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFD44D] hover:bg-[#facc33] text-[#1a0b51] text-xs font-extrabold"
          >
            <Plus size={15} />
            <span>Mở trình quản lý Môn & Bài</span>
          </Link>
        </div>

        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#1a0b51]">Ngân hàng Đề kiểm tra</h2>
            <p className="text-xs text-[#5c5787] mt-1.5">
              Tạo đề thi theo từng môn/bài học, cài đặt thời gian làm bài, ngưỡng điểm đạt và câu hỏi trắc nghiệm A/B/C/D.
            </p>
          </div>
          <Link
            href="/teacher/quizzes"
            className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#6538e9] hover:bg-[#5329d1] text-white text-xs font-extrabold"
          >
            <Plus size={15} />
            <span>Mở trình tạo Đề kiểm tra</span>
          </Link>
        </div>
      </div>

      {/* Bảng kết quả học sinh gần đây */}
      <div className="rounded-2xl bg-white border border-[#e5e8fb] overflow-hidden">
        <div className="p-5 border-b border-[#eef1ff] flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#1a0b51]">
            Kết quả nộp bài gần đây ({attempts.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#f8f9ff] text-xs font-bold text-[#6e6a99] border-b border-[#eef1ff]">
                <th className="py-3 px-4">Học sinh</th>
                <th className="py-3 px-4">Lớp</th>
                <th className="py-3 px-4">Môn học</th>
                <th className="py-3 px-4">Đề kiểm tra</th>
                <th className="py-3 px-4">Kết quả</th>
                <th className="py-3 px-4">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1ff]">
              {attempts.map((a) => (
                <tr key={a.id} className="hover:bg-[#fafbff]">
                  <td className="py-3 px-4 font-bold text-[#1a0b51]">{a.studentName}</td>
                  <td className="py-3 px-4 text-[#5c5787]">{a.className}</td>
                  <td className="py-3 px-4 font-semibold text-[#6538e9]">{a.subjectTitle}</td>
                  <td className="py-3 px-4 text-[#1a0b51]">{a.quizTitle}</td>
                  <td className="py-3 px-4 text-[#5c5787]">
                    {a.correctCount}/{a.totalQuestions} câu
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                        a.score >= 80
                          ? 'bg-emerald-50 text-emerald-700'
                          : a.score >= 60
                          ? 'bg-amber-50 text-amber-700'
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
    </div>
  );
}
