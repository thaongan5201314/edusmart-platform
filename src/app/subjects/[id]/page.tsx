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
import { StaggerSection } from '@/components/common/MotionPrimitives';

const STAGE_META: { key: LessonStage; title: string; badgeClass: string }[] = [
  {
    key: 'before',
    title: 'Chặng 1 — Học trước ở nhà',
    badgeClass: 'bg-[#FFF1EB] text-[#9A3412] border-[#FBD5C3]',
  },
  {
    key: 'class',
    title: 'Chặng 2 — Thực hành trên lớp',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  {
    key: 'practice',
    title: 'Chặng 3 — Luyện tập & Kiểm tra',
    badgeClass: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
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
            l.subjectId === params.id &&
            (profile.role === 'teacher' || profile.role === 'admin' || l.isPublished)
        )
        .sort((a, b) => a.orderIndex - b.orderIndex),
    [lessons, params.id, profile.role]
  );

  const subjectQuizzes = useMemo(
    () =>
      quizzes.filter(
        (q) =>
          q.subjectId === params.id &&
          (profile.role === 'teacher' || profile.role === 'admin' || q.isPublished)
      ),
    [quizzes, params.id, profile.role]
  );

  if (!subject) {
    return (
      <div className="rounded-2xl bg-white border border-[#E7E2D8] p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#1C1917]">Không tìm thấy môn học này.</p>
        <Link href="/subjects" className="text-sm font-bold text-[#C2410C] hover:underline">
          ← Quay lại danh sách môn học
        </Link>
      </div>
    );
  }

  return (
    <StaggerSection className="space-y-6">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline"
      >
        <ArrowLeft size={14} />
        <span>Quay lại Danh mục Môn học</span>
      </Link>

      <div
        data-stagger
        className="rounded-2xl text-white p-6 sm:p-8 bg-[#1C1917] border border-[#332E2B]"
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="px-2.5 py-1 rounded-lg text-xs font-extrabold text-white"
            style={{ backgroundColor: subject.color }}
          >
            {subject.code || 'MÔN HỌC'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#292524] border border-[#3B3633] text-xs font-semibold text-[#D6D1C7]">
            {subject.grade}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">{subject.title}</h1>
        <p className="text-sm text-[#E7E2D8] mt-2 max-w-2xl">{subject.description}</p>
      </div>

      {/* Bài học theo chặng */}
      <div className="space-y-5">
        <h2 className="text-lg font-extrabold text-[#1C1917] flex items-center gap-2">
          <BookOpen size={20} className="text-[#C2410C]" />
          <span>Lộ trình bài giảng ({subjectLessons.length} bài)</span>
        </h2>

        {subjectLessons.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#E7E2D8] p-6 text-sm text-[#57534E]">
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
                          data-stagger
                          className="rounded-2xl bg-white border border-[#E7E2D8] hover:border-[#C2410C]/60 p-5 hover:shadow-[0_8px_22px_rgba(28,25,23,0.06)] transition-[border-color,box-shadow] flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-[#57534E]">
                              <Clock size={13} />
                              <span>{lesson.duration}</span>
                              {lesson.videoUrl && (
                                <span className="inline-flex items-center gap-1 text-[#C2410C] font-semibold">
                                  <PlayCircle size={13} /> Video
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-extrabold text-[#1C1917]">
                              {lesson.title}
                            </h3>
                            <p className="text-xs text-[#57534E] line-clamp-2">
                              {lesson.description}
                            </p>
                          </div>

                          <div className="shrink-0 flex flex-col items-end gap-2">
                            {done ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF1EB] text-[#9A3412] text-[11px] font-bold">
                                <CheckCircle2 size={13} /> Đã xong
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3EFE8] text-[#C2410C] text-[11px] font-bold">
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
        <h2 className="text-lg font-extrabold text-[#1C1917] flex items-center gap-2">
          <ClipboardCheck size={20} className="text-[#D97706]" />
          <span>Bài kiểm tra của môn ({subjectQuizzes.length} đề)</span>
        </h2>

        {subjectQuizzes.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#E7E2D8] p-6 text-sm text-[#57534E]">
            Chưa có bài kiểm tra cho môn học này.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjectQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                data-stagger
                className="rounded-2xl bg-white border border-[#E7E2D8] p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#1C1917]">{quiz.title}</h3>
                  <p className="text-xs text-[#57534E] mt-1">{quiz.description}</p>
                  <div className="text-xs font-semibold text-[#57534E] mt-2 tabular-nums">
                    {quiz.questions.length} câu hỏi • {quiz.timeLimitMinutes} phút • Đạt ≥ {quiz.passScore}%
                  </div>
                </div>
                <Link
                  href={`/quizzes/${quiz.id}`}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition-colors"
                >
                  Làm bài
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </StaggerSection>
  );
}
