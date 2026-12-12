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
import { canStudentAccessSubject } from '@/lib/gradeUtils';
import type { LessonStage } from '@/types/edu';
import { StaggerSection } from '@/components/common/MotionPrimitives';

const STAGE_META: { key: LessonStage; title: string; badgeClass: string }[] = [
  {
    key: 'before',
    title: 'Chặng 1 — Học trước ở nhà',
    badgeClass: 'bg-[#EEF6F8] text-[#205E6E] border-[#C3DCE3]',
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
  const { subjects, lessons, quizzes, progressMap, profile, studentGrade } = useEdu();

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
      <div className="card-soft p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#111827]">Không tìm thấy môn học này.</p>
        <Link href="/subjects" className="text-sm font-bold text-[#2B788B] hover:underline">
          ← Quay lại danh sách môn học
        </Link>
      </div>
    );
  }

  if (
    profile.role === 'student' &&
    !canStudentAccessSubject(profile.role, studentGrade, subject.grade)
  ) {
    return (
      <div className="card-soft p-8 max-w-xl mx-auto text-center space-y-3">
        <p className="text-base font-extrabold text-[#111827]">
          Khóa học này thuộc {subject.grade}
        </p>
        <p className="text-sm text-[#58656E]">
          Tài khoản của em hiện thuộc {studentGrade ?? 'chưa xác định khối'} (
          {profile.className ? `Lớp ${profile.className}` : 'Chưa chọn lớp'}), nên chỉ mở được khóa học thuộc đúng khối lớp của mình.
        </p>
        <Link
          href="/subjects"
          className="inline-flex items-center px-4 py-2 rounded-xl bg-[#2B788B] text-white text-xs font-bold hover:bg-[#205E6E]"
        >
          ← Về môn học của khối em
        </Link>
      </div>
    );
  }

  return (
    <StaggerSection className="space-y-6">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B788B] hover:underline"
      >
        <ArrowLeft size={14} />
        <span>Quay lại Danh mục Môn học</span>
      </Link>

      <div
        data-stagger
        className="card-soft p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="px-3 py-1 rounded-full text-xs font-extrabold text-white"
            style={{ backgroundColor: subject.color }}
          >
            {subject.code || 'MÔN HỌC'}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#C3DCE3] text-xs font-bold text-[#1D5666]">
            {subject.grade}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">{subject.title}</h1>
        <p className="text-sm text-[#58656E] mt-2 max-w-2xl">{subject.description}</p>
      </div>

      {/* Bài học theo chặng */}
      <div className="space-y-5">
        <h2 className="text-lg font-extrabold text-[#111827] flex items-center gap-2">
          <BookOpen size={20} className="text-[#2B788B]" />
          <span>Lộ trình bài giảng ({subjectLessons.length} bài)</span>
        </h2>

        {subjectLessons.length === 0 ? (
          <div className="card-soft p-6 text-sm text-[#58656E]">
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
                          className="card-soft hover:border-[#2B788B]/60 p-5 hover:shadow-[0_8px_22px_rgba(28,25,23,0.06)] transition-[border-color,box-shadow] flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-[#58656E]">
                              <Clock size={13} />
                              <span>{lesson.duration}</span>
                              {lesson.videoUrl && (
                                <span className="inline-flex items-center gap-1 text-[#2B788B] font-semibold">
                                  <PlayCircle size={13} /> Video
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-extrabold text-[#111827]">
                              {lesson.title}
                            </h3>
                            <p className="text-xs text-[#58656E] line-clamp-2">
                              {lesson.description}
                            </p>
                          </div>

                          <div className="shrink-0 flex flex-col items-end gap-2">
                            {done ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF6F8] text-[#205E6E] text-[11px] font-bold">
                                <CheckCircle2 size={13} /> Đã xong
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF4F6] text-[#2B788B] text-[11px] font-bold">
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
        <h2 className="text-lg font-extrabold text-[#111827] flex items-center gap-2">
          <ClipboardCheck size={20} className="text-[#639B6D]" />
          <span>Bài kiểm tra của môn ({subjectQuizzes.length} đề)</span>
        </h2>

        {subjectQuizzes.length === 0 ? (
          <div className="card-soft p-6 text-sm text-[#58656E]">
            Chưa có bài kiểm tra cho môn học này.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjectQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                data-stagger
                className="card-soft p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#111827]">{quiz.title}</h3>
                  <p className="text-xs text-[#58656E] mt-1">{quiz.description}</p>
                  <div className="text-xs font-semibold text-[#58656E] mt-2 tabular-nums">
                    {quiz.questions.length} câu hỏi • {quiz.timeLimitMinutes} phút • Đạt ≥ {quiz.passScore}%
                  </div>
                </div>
                <Link
                  href={`/quizzes/${quiz.id}`}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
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
