'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  NotebookPen,
  Save,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { MarkdownContent } from '@/components/common/MarkdownContent';
import { VideoEmbed } from '@/components/common/VideoEmbed';

export default function LessonDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    lessons,
    subjects,
    quizzes,
    progressMap,
    toggleLessonComplete,
    saveLessonNote,
  } = useEdu();

  const lesson = lessons.find((l) => l.id === params.id);
  const subject = subjects.find((s) => s.id === lesson?.subjectId);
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
      <div className="rounded-2xl bg-white border border-[#E7E2D8] p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#1C1917]">Không tìm thấy bài học.</p>
        <Link href="/subjects" className="text-sm font-bold text-[#C2410C] hover:underline">
          ← Quay lại Danh mục Môn học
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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={subject ? `/subjects/${subject.id}` : '/subjects'}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Quay lại {subject?.title ?? 'Môn học'}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`/ai-tutor?subjectId=${encodeURIComponent(lesson.subjectId)}&lessonId=${encodeURIComponent(lesson.id)}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF1EB] hover:bg-[#FDE5D9] text-[#9A3412] text-xs font-bold transition-colors"
          >
            <Bot size={15} />
            <span>Hỏi AI về bài này</span>
          </Link>

          <button
            type="button"
            onClick={() => void toggleLessonComplete(lesson.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
              progress?.completed
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-[#C2410C] hover:bg-[#9A3412] text-white'
            }`}
          >
            <CheckCircle2 size={15} />
            <span>{progress?.completed ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 space-y-5">
          <div className="rounded-2xl bg-white border border-[#E7E2D8] p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {subject && (
                <span
                  className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: subject.color }}
                >
                  {subject.title}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-[#F3EFE8] text-[#9A3412] text-xs font-bold">
                {lesson.stage === 'before'
                  ? 'Trước giờ học'
                  : lesson.stage === 'class'
                  ? 'Trên lớp'
                  : 'Luyện tập'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#57534E] font-medium">
                <Clock size={13} /> {lesson.duration}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1C1917]">{lesson.title}</h1>
            <p className="text-sm text-[#57534E]">{lesson.description}</p>

            <VideoEmbed url={lesson.videoUrl} title={lesson.title} />

            <div className="pt-3 border-t border-[#F3EFE8]">
              <MarkdownContent content={lesson.content} />
            </div>
          </div>
        </div>

        <aside className="xl:col-span-4 space-y-5">
          {/* Ghi chú cá nhân */}
          <div className="rounded-2xl bg-white border border-[#E7E2D8] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#1C1917] flex items-center gap-2">
                <NotebookPen size={18} className="text-[#C2410C]" />
                <span>Ghi chú cá nhân</span>
              </h2>
              {savedNotice && (
                <span className="text-xs font-bold text-[#C2410C]">Đã lưu!</span>
              )}
            </div>
            <p className="text-xs text-[#57534E]">
              Ghi lại công thức, từ khóa hoặc câu hỏi còn thắc mắc để ôn tập nhanh.
            </p>
            <textarea
              rows={7}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Nhập ghi chú của bạn cho bài học này..."
              className="w-full rounded-xl border border-[#E7E2D8] bg-[#FAF8F5] p-3 text-sm text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
            />
            <button
              type="button"
              onClick={() => void handleSaveNote()}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1C1917] hover:bg-[#292524] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Save size={14} />
              <span>Lưu ghi chú</span>
            </button>
          </div>

          {/* Liên kết làm bài kiểm tra */}
          {relatedQuiz && (
            <div className="rounded-2xl bg-[#1C1917] border border-[#332E2B] text-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
                <ClipboardCheck size={16} />
                <span>Kiểm tra củng cố kiến thức</span>
              </div>
              <h3 className="text-base font-extrabold">{relatedQuiz.title}</h3>
              <p className="text-xs text-[#D6D1C7] tabular-nums">
                {relatedQuiz.questions.length} câu hỏi • {relatedQuiz.timeLimitMinutes} phút
              </p>
              <Link
                href={`/quizzes/${relatedQuiz.id}`}
                className="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1C1917] text-xs font-extrabold transition-colors"
              >
                Làm bài kiểm tra ngay →
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
