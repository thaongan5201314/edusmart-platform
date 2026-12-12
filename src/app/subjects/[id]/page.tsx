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
    badgeClass: 'bg-[#E6F7F5] text-[#0F766E] border-[#B2E6DF]',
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
      <div className="rounded-2xl bg-white border border-[#D8E7E4] p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#102A2A]">Không tìm thấy môn học này.</p>
        <Link href="/subjects" className="text-sm font-bold text-[#0D9488] hover:underline">
          ← Quay lại danh sách môn học
        </Link>
      </div>
    );
  }

  return (
    <StaggerSection className="space-y-6">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] hover:underline"
      >
        <ArrowLeft size={14} />
        <span>Quay lại Danh mục Môn học</span>
      </Link>

      <div
        data-stagger
        className="rounded-2xl text-white p-6 sm:p-8 bg-[#0F2928] border border-[#1E4745]"
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="px-2.5 py-1 rounded-lg text-xs font-extrabold text-white"
            style={{ backgroundColor: subject.color }}
          >
            {subject.code || 'MÔN HỌC'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#163837] border border-[#245654] text-xs font-semibold text-[#B7D5D2]">
            {subject.grade}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">{subject.title}</h1>
        <p className="text-sm text-[#C4DFDC] mt-2 max-w-2xl">{subject.description}</p>
      </div>

      {/* Bài học theo chặng */}
      <div className="space-y-5">
        <h2 className="text-lg font-extrabold text-[#102A2A] flex items-center gap-2">
          <BookOpen size={20} className="text-[#0D9488]" />
          <span>Lộ trình bài giảng ({subjectLessons.length} bài)</span>
        </h2>

        {subjectLessons.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#D8E7E4] p-6 text-sm text-[#4B6565]">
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
                          className="rounded-2xl bg-white border border-[#D8E7E4] hover:border-[#0D9488]/60 p-5 hover:shadow-[0_8px_22px_rgba(16,42,42,0.06)] transition-[border-color,box-shadow] flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-[#4B6565]">
                              <Clock size={13} />
                              <span>{lesson.duration}</span>
                              {lesson.videoUrl && (
                                <span className="inline-flex items-center gap-1 text-[#0D9488] font-semibold">
                                  <PlayCircle size={13} /> Video
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-extrabold text-[#102A2A]">
                              {lesson.title}
                            </h3>
                            <p className="text-xs text-[#4B6565] line-clamp-2">
                              {lesson.description}
                            </p>
                          </div>

                          <div className="shrink-0 flex flex-col items-end gap-2">
                            {done ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F7F5] text-[#0F766E] text-[11px] font-bold">
                                <CheckCircle2 size={13} /> Đã xong
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EDF5F3] text-[#0D9488] text-[11px] font-bold">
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
        <h2 className="text-lg font-extrabold text-[#102A2A] flex items-center gap-2">
          <ClipboardCheck size={20} className="text-[#D97706]" />
          <span>Bài kiểm tra của môn ({subjectQuizzes.length} đề)</span>
        </h2>

        {subjectQuizzes.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#D8E7E4] p-6 text-sm text-[#4B6565]">
            Chưa có bài kiểm tra cho môn học này.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjectQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                data-stagger
                className="rounded-2xl bg-white border border-[#D8E7E4] p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#102A2A]">{quiz.title}</h3>
                  <p className="text-xs text-[#4B6565] mt-1">{quiz.description}</p>
                  <div className="text-xs font-semibold text-[#4B6565] mt-2 tabular-nums">
                    {quiz.questions.length} câu hỏi • {quiz.timeLimitMinutes} phút • Đạt ≥ {quiz.passScore}%
                  </div>
                </div>
                <Link
                  href={`/quizzes/${quiz.id}`}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors"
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
