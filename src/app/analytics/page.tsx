'use client';

import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Award, BarChart3, CheckCircle2, Clock, Target } from 'lucide-react';
import { useEdu } from '@/lib/store';

export default function AnalyticsPage() {
  const { subjects, lessons, progressMap, attempts, badges } = useEdu();

  const completedLessons = useMemo(
    () => Object.values(progressMap).filter((p) => p.completed).length,
    [progressMap]
  );

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    return Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length);
  }, [attempts]);

  const subjectChartData = useMemo(() => {
    return subjects.map((subj) => {
      const subjAttempts = attempts.filter((a) => a.subjectId === subj.id);
      const avg =
        subjAttempts.length > 0
          ? Math.round(subjAttempts.reduce((s, a) => s + a.score, 0) / subjAttempts.length)
          : 0;
      const subjLessons = lessons.filter((l) => l.subjectId === subj.id);
      const done = subjLessons.filter((l) => progressMap[l.id]?.completed).length;
      const progressPct = subjLessons.length > 0 ? Math.round((done / subjLessons.length) * 100) : 0;

      return {
        name: subj.code || subj.title,
        diemTB: avg,
        tiendo: progressPct,
      };
    });
  }, [attempts, lessons, progressMap, subjects]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#1a0b51] flex items-center gap-2.5">
          <BarChart3 size={24} className="text-[#6538e9]" />
          <span>Thống kê Tiến độ & Kết quả</span>
        </h1>
        <p className="text-sm text-[#5c5787] mt-1">
          Theo dõi điểm trung bình theo từng môn học, lịch sử làm đề và huy hiệu đạt được.
        </p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <CheckCircle2 size={15} className="text-emerald-600" />
            <span>Bài học đã hoàn thành</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">
            {completedLessons} / {lessons.length}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <Target size={15} className="text-[#6538e9]" />
            <span>Điểm trung bình</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">{avgScore} / 100</div>
        </div>

        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <Clock size={15} className="text-sky-600" />
            <span>Tổng lượt nộp bài</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">{attempts.length}</div>
        </div>

        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5">
          <div className="text-xs font-bold text-[#6e6a99] flex items-center gap-1.5">
            <Award size={15} className="text-amber-500" />
            <span>Huy hiệu đạt được</span>
          </div>
          <div className="text-2xl font-extrabold text-[#1a0b51] mt-2">
            {badges.filter((b) => b.unlocked).length} / {badges.length}
          </div>
        </div>
      </div>

      {/* Biểu đồ Recharts */}
      <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5 space-y-4">
        <h2 className="text-base font-extrabold text-[#1a0b51]">
          Điểm trung bình & Tiến độ học theo môn (%)
        </h2>
        <div className="w-full h-[290px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={subjectChartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef1ff" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#4b467a' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#4b467a' }} />
              <Tooltip />
              <Bar dataKey="diemTB" name="Điểm TB" fill="#6538e9" radius={[8, 8, 0, 0]} />
              <Bar dataKey="tiendo" name="Tiến độ bài học (%)" fill="#1db97b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bảng lịch sử làm bài */}
      <div className="rounded-2xl bg-white border border-[#e5e8fb] overflow-hidden">
        <div className="p-5 border-b border-[#eef1ff]">
          <h2 className="text-base font-extrabold text-[#1a0b51]">Lịch sử làm bài kiểm tra</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#f8f9ff] text-xs font-bold text-[#6e6a99] border-b border-[#eef1ff]">
                <th className="py-3 px-4">Môn học</th>
                <th className="py-3 px-4">Đề kiểm tra</th>
                <th className="py-3 px-4">Học sinh</th>
                <th className="py-3 px-4">Số câu đúng</th>
                <th className="py-3 px-4">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1ff]">
              {attempts.map((a) => (
                <tr key={a.id} className="hover:bg-[#fafbff]">
                  <td className="py-3 px-4 font-bold text-[#6538e9]">{a.subjectTitle}</td>
                  <td className="py-3 px-4 font-semibold text-[#1a0b51]">{a.quizTitle}</td>
                  <td className="py-3 px-4 text-[#5c5787]">
                    {a.studentName} ({a.className})
                  </td>
                  <td className="py-3 px-4">
                    {a.correctCount}/{a.totalQuestions}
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
                      {a.score}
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
