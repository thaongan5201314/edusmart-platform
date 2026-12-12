'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock, Trophy } from 'lucide-react';
import { useEdu } from '@/lib/store';
import { StaggerSection } from '@/components/common/MotionPrimitives';

export default function QuizzesPage() {
  const { subjects, quizzes, attempts, profile } = useEdu();
  const [selectedSubjectId, setSelectedSubjectId] = useState('all');

  const visibleQuizzes = useMemo(
    () => quizzes.filter((q) => profile.role === 'teacher' || profile.role === 'admin' || q.isPublished),
    [quizzes, profile.role]
  );

  const filteredQuizzes = useMemo(() => {
    if (selectedSubjectId === 'all') return visibleQuizzes;
    return visibleQuizzes.filter((q) => q.subjectId === selectedSubjectId);
  }, [visibleQuizzes, selectedSubjectId]);

  return (
    <StaggerSection className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917] flex items-center gap-2.5 tracking-[-0.02em]">
            <ClipboardCheck size={24} className="text-[#C2410C]" />
            <span>Bài kiểm tra & Luyện đề</span>
          </h1>
          <p className="text-sm text-[#57534E] mt-1">
            Chọn đề theo môn học, làm bài có đồng hồ đếm ngược và xem giải thích chi tiết từng câu.
          </p>
        </div>

        {(profile.role === 'teacher' || profile.role === 'admin') && (
          <Link
            href="/teacher/quizzes"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-xs transition-colors"
          >
            <span>+ Tạo / Sửa Đề kiểm tra</span>
          </Link>
        )}
      </div>

      {/* Bộ lọc theo môn */}
      <div className="flex flex-wrap gap-2 bg-white border border-[#E7E2D8] rounded-2xl p-4">
        <button
          type="button"
          onClick={() => setSelectedSubjectId('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            selectedSubjectId === 'all'
              ? 'bg-[#C2410C] text-white'
              : 'bg-[#F3EFE8] text-[#44403C] hover:bg-[#EAE3D7]'
          }`}
        >
          Tất cả môn học ({visibleQuizzes.length})
        </button>
        {subjects.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedSubjectId(s.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              selectedSubjectId === s.id
                ? 'bg-[#C2410C] text-white'
                : 'bg-[#F3EFE8] text-[#44403C] hover:bg-[#EAE3D7]'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      {filteredQuizzes.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E7E2D8] p-8 text-center text-sm text-[#57534E]">
          Chưa có đề kiểm tra nào cho môn học này.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredQuizzes.map((quiz) => {
            const subj = subjects.find((s) => s.id === quiz.subjectId);
            const quizAttempts = attempts.filter((a) => a.quizId === quiz.id);
            const bestScore =
              quizAttempts.length > 0
                ? Math.max(...quizAttempts.map((a) => a.score))
                : null;

            return (
              <div
                key={quiz.id}
                data-stagger
                className="rounded-2xl bg-white border border-[#E7E2D8] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: subj?.color ?? '#C2410C' }}
                    >
                      {subj?.title ?? 'Môn học'}
                    </span>
                    {bestScore !== null && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-bold tabular-nums">
                        <Trophy size={13} /> Cao nhất: {bestScore}/100
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-extrabold text-[#1C1917]">{quiz.title}</h2>
                  <p className="text-xs text-[#57534E]">{quiz.description}</p>
                </div>

                <div className="pt-3 border-t border-[#F3EFE8] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#57534E] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 size={14} className="text-[#C2410C]" />
                      {quiz.questions.length} câu
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={14} /> {quiz.timeLimitMinutes} phút
                    </span>
                    <span>Đạt ≥ {quiz.passScore}%</span>
                  </div>

                  <Link
                    href={`/quizzes/${quiz.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-extrabold transition-colors"
                  >
                    <span>{bestScore !== null ? 'Làm lại đề' : 'Bắt đầu làm bài'}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </StaggerSection>
  );
}
