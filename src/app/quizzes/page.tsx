'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock, Trophy } from 'lucide-react';
import { useEdu } from '@/lib/store';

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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1a0b51] flex items-center gap-2.5">
            <ClipboardCheck size={24} className="text-[#6538e9]" />
            <span>Bài kiểm tra & Luyện đề</span>
          </h1>
          <p className="text-sm text-[#5c5787] mt-1">
            Chọn đề theo môn học, làm bài có đồng hồ đếm ngược và xem giải thích chi tiết từng câu.
          </p>
        </div>

        {(profile.role === 'teacher' || profile.role === 'admin') && (
          <Link
            href="/teacher/quizzes"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6538e9] hover:bg-[#5329d1] text-white text-xs font-bold shadow-sm"
          >
            <span>+ Tạo / Sửa Đề kiểm tra</span>
          </Link>
        )}
      </div>

      {/* Bộ lọc theo môn */}
      <div className="flex flex-wrap gap-2 bg-white border border-[#e5e8fb] rounded-2xl p-4">
        <button
          type="button"
          onClick={() => setSelectedSubjectId('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            selectedSubjectId === 'all'
              ? 'bg-[#6538e9] text-white'
              : 'bg-[#f4f6ff] text-[#4b467a] hover:bg-[#ebefff]'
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
                ? 'bg-[#6538e9] text-white'
                : 'bg-[#f4f6ff] text-[#4b467a] hover:bg-[#ebefff]'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      {filteredQuizzes.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#e5e8fb] p-8 text-center text-sm text-[#6e6a99]">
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
                className="rounded-2xl bg-white border border-[#e5e8fb] p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: subj?.color ?? '#6538e9' }}
                    >
                      {subj?.title ?? 'Môn học'}
                    </span>
                    {bestScore !== null && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        <Trophy size={13} /> Cao nhất: {bestScore}/100
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-extrabold text-[#1a0b51]">{quiz.title}</h2>
                  <p className="text-xs text-[#5c5787]">{quiz.description}</p>
                </div>

                <div className="pt-3 border-t border-[#f0f2ff] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#6e6a99]">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 size={14} className="text-[#6538e9]" />
                      {quiz.questions.length} câu
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={14} /> {quiz.timeLimitMinutes} phút
                    </span>
                    <span>Đạt ≥ {quiz.passScore}%</span>
                  </div>

                  <Link
                    href={`/quizzes/${quiz.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6538e9] hover:bg-[#5329d1] text-white text-xs font-extrabold transition-colors"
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
    </div>
  );
}
