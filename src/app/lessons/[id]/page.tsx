'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  NotebookPen,
  PlayCircle,
  Save,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { canStudentAccessSubject } from '@/lib/gradeUtils';
import { MarkdownContent } from '@/components/common/MarkdownContent';
import { VideoEmbed } from '@/components/common/VideoEmbed';

/** Trang học bài theo bố cục 2 cột LMS (E Learning Site): Mục lục môn học bên trái + Nội dung & Ghi chú bên phải. */
export default function LessonDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    lessons,
    subjects,
    quizzes,
    progressMap,
    profile,
    studentGrade,
    toggleLessonComplete,
    saveLessonNote,
  } = useEdu();

  const lesson = lessons.find((l) => l.id === params.id);
  const subject = subjects.find((s) => s.id === lesson?.subjectId);

  const subjectLessons = useMemo(() => {
    if (!lesson) return [];
    return lessons
      .filter(
        (l) =>
          l.subjectId === lesson.subjectId &&
          (profile.role === 'teacher' || profile.role === 'admin' || l.isPublished)
      )
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }, [lessons, lesson, profile.role]);

  const relatedQuiz = useMemo(
    () =>
      quizzes.find((q) => q.lessonId === lesson?.id && q.isPublished) ??
      quizzes.find((q) => q.subjectId === lesson?.subjectId && q.isPublished),
    [quizzes, lesson]
  );

  const progress = lesson ? progressMap[lesson.id] : undefined;
  const [noteText, setNoteText] = useState(progress?.note ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setNoteText(progress?.note ?? '');
  }, [progress?.note, lesson?.id]);

  if (!lesson) {
    return (
      <div className="card-soft p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#111827]">Không tìm thấy bài học.</p>
        <Link href="/subjects" className="text-sm font-bold text-[#2B788B] hover:underline">
          ← Quay lại Danh mục Môn học
        </Link>
      </div>
    );
  }

  if (
    profile.role === 'student' &&
    subject &&
    !canStudentAccessSubject(profile.role, studentGrade, subject.grade)
  ) {
    return (
      <div className="card-soft p-8 max-w-xl mx-auto text-center space-y-3">
        <p className="text-base font-extrabold text-[#111827]">
          Bài giảng này thuộc {subject.grade}
        </p>
        <p className="text-sm text-[#58656E]">
          Em hiện thuộc {studentGrade ?? 'chưa xác định khối'} (
          {profile.className ? `Lớp ${profile.className}` : 'Chưa chọn lớp'}), không thể truy cập bài giảng của khối khác.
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

  const handleSaveNote = async () => {
    await saveLessonNote(lesson.id, noteText);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Thanh điều hướng trên của bài học */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={subject ? `/subjects/${subject.id}` : '/subjects'}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B788B] hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Quay lại {subject?.title ?? 'Môn học'}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`/ai-tutor?subjectId=${encodeURIComponent(lesson.subjectId)}&lessonId=${encodeURIComponent(lesson.id)}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C3DCE3] hover:bg-[#b1d0d9] text-[#1D5666] text-xs font-bold transition-colors"
          >
            <Bot size={15} />
            <span>Hỏi AI về bài này</span>
          </Link>

          <button
            type="button"
            onClick={() => void toggleLessonComplete(lesson.id)}
            className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
              progress?.completed
                ? 'bg-[#639B6D] hover:bg-[#52855b] text-white'
                : 'bg-[#2B788B] hover:bg-[#205E6E] text-white'
            }`}
          >
            <CheckCircle2 size={15} />
            <span>{progress?.completed ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành'}</span>
          </button>
        </div>
      </div>

      {/* Bố cục 2 cột kiểu E-Learning LMS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Cột trái: Mục lục bài học của môn (chuyển bài nhanh) */}
        <aside className="lg:col-span-4 xl:col-span-3 card-soft p-4 space-y-3 lg:sticky lg:top-20">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
              <BookOpen size={16} className="text-[#2B788B]" />
              <span>Mục lục {subject?.title ?? 'Môn học'}</span>
            </h2>
            <span className="text-[11px] font-bold text-[#58656E] tabular-nums">
              {subjectLessons.length} bài
            </span>
          </div>

          <div className="space-y-1.5">
            {subjectLessons.map((item) => {
              const isCurrent = item.id === lesson.id;
              const isDone = Boolean(progressMap[item.id]?.completed);
              const stageTag =
                item.stage === 'before'
                  ? 'bg-[#C3DCE3] text-[#1D5666]'
                  : item.stage === 'class'
                  ? 'bg-[#EBF5ED] text-[#285932]'
                  : 'bg-[#F2D4DC] text-[#8E435A]';

              return (
                <Link
                  key={item.id}
                  href={`/lessons/${item.id}`}
                  className={`block p-3 rounded-2xl transition-colors ${
                    isCurrent
                      ? 'bg-[#EEF6F8] ring-1 ring-[#2B788B]/30'
                      : 'hover:bg-[#F6F5F4]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-xs leading-snug ${
                        isCurrent ? 'font-extrabold text-[#111827]' : 'font-semibold text-[#374151]'
                      }`}
                    >
                      {item.title}
                    </span>
                    {isDone && (
                      <CheckCircle2 size={14} className="text-[#639B6D] shrink-0 mt-0.5" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${stageTag}`}>
                      {item.stage === 'before'
                        ? 'Trước giờ'
                        : item.stage === 'class'
                        ? 'Trên lớp'
                        : 'Luyện tập'}
                    </span>
                    <span className="text-[10.5px] text-[#58656E] inline-flex items-center gap-1">
                      {item.videoUrl && <PlayCircle size={11} className="text-[#2B788B]" />}
                      {item.duration}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {relatedQuiz && (
            <div className="pt-2 border-t border-[#F1F2F3]">
              <Link
                href={`/quizzes/${relatedQuiz.id}`}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
              >
                <ClipboardCheck size={14} />
                <span>Làm bài kiểm tra ngay</span>
              </Link>
            </div>
          )}
        </aside>

        {/* Cột phải: Video + Nội dung + Ghi chú cá nhân */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          <div className="card-soft p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {subject && (
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: subject.color }}
                >
                  {subject.title}
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-[#C3DCE3] text-[#1D5666] text-xs font-bold">
                {lesson.stage === 'before'
                  ? 'Trước giờ học'
                  : lesson.stage === 'class'
                  ? 'Trên lớp'
                  : 'Luyện tập'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#58656E] font-medium">
                <Clock size={13} /> {lesson.duration}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-[#111827]">{lesson.title}</h1>
            <p className="text-sm text-[#58656E]">{lesson.description}</p>

            <VideoEmbed url={lesson.videoUrl} title={lesson.title} />

            <div className="pt-3 border-t border-[#F1F2F3]">
              <MarkdownContent content={lesson.content} />
            </div>
          </div>

          {/* Ghi chú cá nhân */}
          <div className="card-soft p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
                <NotebookPen size={18} className="text-[#2B788B]" />
                <span>Ghi chú cá nhân</span>
              </h2>
              {savedNotice && (
                <span className="text-xs font-bold text-[#639B6D]">Đã lưu ghi chú!</span>
              )}
            </div>
            <p className="text-xs text-[#58656E]">
              Ghi lại công thức, từ khóa hoặc câu hỏi còn thắc mắc để ôn tập nhanh.
            </p>
            <textarea
              rows={4}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Nhập ghi chú của bạn cho bài học này..."
              className="w-full rounded-2xl border border-[#E6E8EA] bg-[#F6F5F4] p-3.5 text-sm text-[#111827] focus:outline-none focus:border-[#2B788B] focus:bg-white transition-colors"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => void handleSaveNote()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Save size={14} />
                <span>Lưu ghi chú</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
