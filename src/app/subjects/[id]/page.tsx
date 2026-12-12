'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  PlayCircle,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import type { LessonStage } from '@/types/edu';

const STAGE_META: { key: LessonStage; title: string; badgeClass: string }[] = [
  {
    key: 'before',
    title: 'Chặng 1 — Học trước ở nhà',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    key: 'class',
    title: 'Chặng 2 — Thực hành trên lớp',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    key: 'practice',
    title: 'Chặng 3 — Luyện tập & Kiểm tra',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

export default function SubjectDetailPage() {
  const params = useParams<{ id: string }>();
  const { subjects, lessons, quizzes, progressMap, profile } = useEdu();

  const subject = subjects.find((s) => s.id === params.id);

  const subjectLessons = useMemo(
    () =>
      lessons
        .filter(
          (l) =>
            l.subjectId === params.id && (profile.role === 'teacher' || l.isPublished)
        )
        .sort((a, b) => a.orderIndex - b.orderIndex),
    [lessons, params.id, profile.role]
  );

  const subjectQuizzes = useMemo(
    () =>
      quizzes.filter(
        (q) => q.subjectId === params.id && (profile.role === 'teacher' || q.isPublished)
      ),
    [quizzes, params.id, profile.role]
  );

  if (!subject) {
    return (
      <div className="rounded-2xl bg-white border border-[#e5e8fb] p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#1a0b51]">Không tìm thấy môn học này.</p>
        <Link href="/subjects" className="text-sm font-bold text-[#6538e9] hover:underline">
          ← Quay lại danh sách môn học
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6538e9] hover:underline"
      >
        <ArrowLeft size={14} />
        <span>Quay lại Danh mục Môn học</span>
      </Link>

      <div
        className="rounded-3xl text-white p-6 sm:p-8 shadow-sm"
        style={{
          background: `linear-gradient(125deg, #1a0b51 0%, ${subject.color} 100%)`,
        }}
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-lg bg-white/20 text-xs font-extrabold">
            {subject.code || 'MÔN HỌC'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/15 text-xs font-semibold">
            {subject.grade}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">{subject.title}</h1>
        <p className="text-sm text-white/85 mt-2 max-w-2xl">{subject.description}</p>
      </div>

      {/* Bài học theo chặng */}
      <div className="space-y-5">
        <h2 className="text-lg font-extrabold text-[#1a0b51] flex items-center gap-2">
          <BookOpen size={20} className="text-[#6538e9]" />
          <span>Lộ trình bài giảng ({subjectLessons.length} bài)</span>
        </h2>

        {subjectLessons.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#e5e8fb] p-6 text-sm text-[#6e6a99]">
            Môn học này chưa có bài giảng nào.
          </div>
        ) : (
          <div className="space-y-5">
            {STAGE_META.map((stage) => {
              const items = subjectLessons.filter((l) => l.stage === stage.key);
              if (items.length === 0) return null;

              return (
                <div key={stage.key} className="space-y-3">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${stage.badgeClass}`}
                  >
                    {stage.title}
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((lesson) => {
                      const done = Boolean(progressMap[lesson.id]?.completed);
                      return (
                        <Link
                          key={lesson.id}
                          href={`/lessons/${lesson.id}`}
                          className="rounded-2xl bg-white border border-[#e5e8fb] hover:border-[#6538e9]/45 p-5 shadow-xs hover:shadow-md transition-all flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-[#6e6a99]">
                              <Clock size={13} />
                              <span>{lesson.duration}</span>
                              {lesson.videoUrl && (
                                <span className="inline-flex items-center gap-1 text-[#6538e9] font-semibold">
                                  <PlayCircle size={13} /> Video
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-extrabold text-[#1a0b51]">
                              {lesson.title}
                            </h3>
                            <p className="text-xs text-[#5c5787] line-clamp-2">
                              {lesson.description}
                            </p>
                          </div>

                          <div className="shrink-0 flex flex-col items-end gap-2">
                            {done ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                                <CheckCircle2 size={13} /> Đã xong
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f4f6ff] text-[#6538e9] text-[11px] font-bold">
                                Học ngay <ArrowRight size={12} />
                              </span>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Đề kiểm tra của môn */}
      <div className="space-y-4">
        <h2 className="text-lg font-extrabold text-[#1a0b51] flex items-center gap-2">
          <ClipboardCheck size={20} className="text-emerald-600" />
          <span>Bài kiểm tra của môn ({subjectQuizzes.length} đề)</span>
        </h2>

        {subjectQuizzes.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#e5e8fb] p-6 text-sm text-[#6e6a99]">
            Chưa có bài kiểm tra cho môn học này.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjectQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="rounded-2xl bg-white border border-[#e5e8fb] p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#1a0b51]">{quiz.title}</h3>
                  <p className="text-xs text-[#5c5787] mt-1">{quiz.description}</p>
                  <div className="text-xs font-semibold text-[#6e6a99] mt-2">
                    {quiz.questions.length} câu hỏi • {quiz.timeLimitMinutes} phút • Đạt ≥ {quiz.passScore}%
                  </div>
                </div>
                <Link
                  href={`/quizzes/${quiz.id}`}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-[#6538e9] hover:bg-[#5329d1] text-white text-xs font-bold"
                >
                  Làm bài
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
