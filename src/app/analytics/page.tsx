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
import { AnimatedNumber, StaggerSection } from '@/components/common/MotionPrimitives';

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
    <StaggerSection className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827] flex items-center gap-2.5 tracking-[-0.02em]">
          <BarChart3 size={24} className="text-[#2B788B]" />
          <span>Thống kê Tiến độ & Kết quả</span>
        </h1>
        <p className="text-sm text-[#58656E] mt-1">
          Theo dõi điểm trung bình theo từng môn học, lịch sử làm đề và huy hiệu đạt được.
        </p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <CheckCircle2 size={15} className="text-[#2B788B]" />
            <span>Bài học đã hoàn thành</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2 tabular-nums">
            <AnimatedNumber value={completedLessons} /> / {lessons.length}
          </div>
        </div>

        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <Target size={15} className="text-[#2B788B]" />
            <span>Điểm trung bình</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2">
            <AnimatedNumber value={avgScore} suffix=" / 100" />
          </div>
        </div>

        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <Clock size={15} className="text-[#205E6E]" />
            <span>Tổng lượt nộp bài</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2">
            <AnimatedNumber value={attempts.length} />
          </div>
        </div>

        <div data-stagger className="card-soft p-5">
          <div className="text-xs font-bold text-[#58656E] flex items-center gap-1.5">
            <Award size={15} className="text-[#639B6D]" />
            <span>Huy hiệu đạt được</span>
          </div>
          <div className="text-2xl font-extrabold text-[#111827] mt-2 tabular-nums">
            <AnimatedNumber value={badges.filter((b) => b.unlocked).length} /> / {badges.length}
          </div>
        </div>
      </div>

      {/* Biểu đồ Recharts */}
      <div data-stagger className="card-soft p-5 space-y-4">
        <h2 className="text-base font-extrabold text-[#111827]">
          Điểm trung bình & Tiến độ học theo môn (%)
        </h2>
        <div className="w-full h-[290px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={subjectChartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#58656E' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#58656E' }} />
              <Tooltip />
              <Bar dataKey="diemTB" name="Điểm TB" fill="#2B788B" radius={[8, 8, 0, 0]} />
              <Bar dataKey="tiendo" name="Tiến độ bài học (%)" fill="#639B6D" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bảng lịch sử làm bài */}
      <div data-stagger className="card-soft overflow-hidden">
        <div className="p-5 border-b border-[#F1F2F3]">
          <h2 className="text-base font-extrabold text-[#111827]">Lịch sử làm bài kiểm tra</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F6F5F4] text-xs font-bold text-[#58656E] border-b border-[#F1F2F3]">
                <th className="py-3 px-4">Môn học</th>
                <th className="py-3 px-4">Đề kiểm tra</th>
                <th className="py-3 px-4">Học sinh</th>
                <th className="py-3 px-4">Số câu đúng</th>
                <th className="py-3 px-4">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F2F3]">
              {attempts.map((a) => (
                <tr key={a.id} className="hover:bg-[#F6F5F4]">
                  <td className="py-3 px-4 font-bold text-[#205E6E]">{a.subjectTitle}</td>
                  <td className="py-3 px-4 font-semibold text-[#111827]">{a.quizTitle}</td>
                  <td className="py-3 px-4 text-[#58656E]">
                    {a.studentName} ({a.className})
                  </td>
                  <td className="py-3 px-4 tabular-nums">
                    {a.correctCount}/{a.totalQuestions}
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
                      {a.score}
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
