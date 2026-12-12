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
      <div className="rounded-2xl bg-white border border-[#e5e8fb] p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#1a0b51]">Không tìm thấy bài học.</p>
        <Link href="/subjects" className="text-sm font-bold text-[#6538e9] hover:underline">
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
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6538e9] hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Quay lại {subject?.title ?? 'Môn học'}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`/ai-tutor?subjectId=${encodeURIComponent(lesson.subjectId)}&lessonId=${encodeURIComponent(lesson.id)}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-50 hover:bg-violet-100 text-[#6538e9] text-xs font-bold transition-colors"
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
                : 'bg-[#6538e9] hover:bg-[#5329d1] text-white'
            }`}
          >
            <CheckCircle2 size={15} />
            <span>{progress?.completed ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 space-y-5">
          <div className="rounded-2xl bg-white border border-[#e5e8fb] p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {subject && (
                <span
                  className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: subject.color }}
                >
                  {subject.title}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-[#f4f6ff] text-[#6538e9] text-xs font-bold">
                {lesson.stage === 'before'
                  ? 'Trước giờ học'
                  : lesson.stage === 'class'
                  ? 'Trên lớp'
                  : 'Luyện tập'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#6e6a99] font-medium">
                <Clock size={13} /> {lesson.duration}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1a0b51]">{lesson.title}</h1>
            <p className="text-sm text-[#5c5787]">{lesson.description}</p>

            <VideoEmbed url={lesson.videoUrl} title={lesson.title} />

            <div className="pt-3 border-t border-[#eef1ff]">
              <MarkdownContent content={lesson.content} />
            </div>
          </div>
        </div>

        <aside className="xl:col-span-4 space-y-5">
          {/* Ghi chú cá nhân */}
          <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#1a0b51] flex items-center gap-2">
                <NotebookPen size={18} className="text-[#6538e9]" />
                <span>Ghi chú cá nhân</span>
              </h2>
              {savedNotice && (
                <span className="text-xs font-bold text-emerald-600">Đã lưu!</span>
              )}
            </div>
            <p className="text-xs text-[#6e6a99]">
              Ghi lại công thức, từ khóa hoặc câu hỏi còn thắc mắc để ôn tập nhanh.
            </p>
            <textarea
              rows={7}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Nhập ghi chú của bạn cho bài học này..."
              className="w-full rounded-xl border border-[#dce1fb] bg-[#f8f9ff] p-3 text-sm text-[#211b55] focus:outline-none focus:border-[#6538e9]"
            />
            <button
              type="button"
              onClick={() => void handleSaveNote()}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#211b55] hover:bg-[#1a0b51] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Save size={14} />
              <span>Lưu ghi chú</span>
            </button>
          </div>

          {/* Liên kết làm bài kiểm tra */}
          {relatedQuiz && (
            <div className="rounded-2xl bg-[linear-gradient(145deg,#2c137d,#6538e9)] text-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FFD44D]">
                <ClipboardCheck size={16} />
                <span>Kiểm tra củng cố kiến thức</span>
              </div>
              <h3 className="text-base font-extrabold">{relatedQuiz.title}</h3>
              <p className="text-xs text-white/80">
                {relatedQuiz.questions.length} câu hỏi • {relatedQuiz.timeLimitMinutes} phút
              </p>
              <Link
                href={`/quizzes/${relatedQuiz.id}`}
                className="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-[#FFD44D] hover:bg-[#facc33] text-[#1a0b51] text-xs font-extrabold transition-colors"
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
