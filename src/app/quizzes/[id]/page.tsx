'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import type { OptionKey, QuizAttemptDetail } from '@/types/edu';
import { AnimatedNumber } from '@/components/common/MotionPrimitives';

interface SubmitResponse {
  score: number;
  correctCount: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  details: QuizAttemptDetail[];
}

export default function QuizRunnerPage() {
  const params = useParams<{ id: string }>();
  const { quizzes, subjects, profile, recordAttempt } = useEdu();

  const quiz = quizzes.find((q) => q.id === params.id);
  const subject = subjects.find((s) => s.id === quiz?.subjectId);

  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>((quiz?.timeLimitMinutes ?? 10) * 60);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (quiz) {
      setSecondsLeft(quiz.timeLimitMinutes * 60);
    }
  }, [quiz]);

  const handleSubmit = useCallback(async () => {
    if (!quiz || submitting || result) return;
    setSubmitting(true);
    setErrorMsg('');

    const totalSec = quiz.timeLimitMinutes * 60;
    const timeSpentSeconds = Math.max(1, totalSec - secondsLeft);

    try {
      const res = await fetch('/api/quizzes/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quizId: quiz.id,
          answers,
          timeSpentSeconds,
          questions: quiz.questions,
        }),
      });

      const data = (await res.json()) as SubmitResponse & { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? 'Không thể chấm bài.');
        setSubmitting(false);
        return;
      }

      setResult(data);
      await recordAttempt({
        quizId: quiz.id,
        quizTitle: quiz.title,
        subjectId: quiz.subjectId,
        subjectTitle: subject?.title ?? 'Môn học',
        studentName: profile.fullName,
        className: profile.className,
        score: data.score,
        correctCount: data.correctCount,
        totalQuestions: data.totalQuestions,
        timeSpentSeconds: data.timeSpentSeconds,
        details: data.details,
      });
    } catch {
      setErrorMsg('Lỗi kết nối khi nộp bài.');
    } finally {
      setSubmitting(false);
    }
  }, [answers, profile.className, profile.fullName, quiz, recordAttempt, result, secondsLeft, subject?.title, submitting]);

  useEffect(() => {
    if (!quiz || result) return;
    if (secondsLeft <= 0) {
      void handleSubmit();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [quiz, result, secondsLeft, handleSubmit]);

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  if (!quiz) {
    return (
      <div className="rounded-2xl bg-white border border-[#D8E7E4] p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#102A2A]">Không tìm thấy đề kiểm tra.</p>
        <Link href="/quizzes" className="text-sm font-bold text-[#0D9488] hover:underline">
          ← Quay lại danh sách đề kiểm tra
        </Link>
      </div>
    );
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const handleRetry = () => {
    setAnswers({});
    setResult(null);
    setErrorMsg('');
    setSecondsLeft(quiz.timeLimitMinutes * 60);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/quizzes"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Danh sách đề kiểm tra</span>
        </Link>

        {!result && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#D8E7E4] text-sm font-extrabold text-[#102A2A] tabular-nums">
            <Clock size={16} className={secondsLeft < 60 ? 'text-rose-600' : 'text-[#0D9488]'} />
            <span>
              {mm}:{ss}
            </span>
          </div>
        )}
      </div>

      {/* Tiêu đề đề thi */}
      <div className="rounded-2xl bg-white border border-[#D8E7E4] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span
            className="inline-block px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white mb-2"
            style={{ backgroundColor: subject?.color ?? '#0D9488' }}
          >
            {subject?.title ?? 'Môn học'}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#102A2A]">{quiz.title}</h1>
          <p className="text-xs text-[#4B6565] mt-1">{quiz.description}</p>
        </div>

        <div className="text-xs font-bold text-[#0F766E] bg-[#E6F7F5] px-4 py-2.5 rounded-xl tabular-nums">
          Đã trả lời: {answeredCount}/{quiz.questions.length} câu
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      {result ? (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#0F2928] border border-[#1E4745] text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold text-[#5EEAD4]">
                Kết quả bài kiểm tra
              </div>
              <div className="text-4xl font-extrabold mt-2">
                <AnimatedNumber value={result.score} suffix=" / 100 điểm" />
              </div>
              <p className="text-sm text-[#C4DFDC] mt-1 tabular-nums">
                Đúng {result.correctCount}/{result.totalQuestions} câu •{' '}
                {result.score >= quiz.passScore ? 'ĐẠT YÊU CẦU' : 'CẦN ÔN TẬP THÊM'} (mức đạt ≥{' '}
                {quiz.passScore}%)
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#102A2A] text-xs font-extrabold cursor-pointer transition-colors"
              >
                <RotateCcw size={14} />
                <span>Làm lại bài này</span>
              </button>
              <Link
                href="/analytics"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#163837] hover:bg-[#1E4A48] border border-[#285E5C] text-white text-xs font-bold transition-colors"
              >
                <span>Xem biểu đồ thống kê</span>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {result.details.map((item, idx) => (
              <div
                key={item.questionId}
                className={`rounded-2xl bg-white border p-5 space-y-3 ${
                  item.isCorrect ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#102A2A]">
                    Câu {idx + 1}: {item.questionText}
                  </h3>
                  {item.isCorrect ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
                      <CheckCircle2 size={14} /> Đúng
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold shrink-0">
                      <XCircle size={14} /> Sai
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {(['A', 'B', 'C', 'D'] as OptionKey[]).map((key) => {
                    const isSelected = item.selectedOption === key;
                    const isAnswer = item.correctOption === key;
                    return (
                      <div
                        key={key}
                        className={`p-3 rounded-xl border font-medium ${
                          isAnswer
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                            : isSelected
                            ? 'bg-rose-50 border-rose-300 text-rose-900'
                            : 'bg-[#F6FAF9] border-[#D8E7E4] text-[#284747]'
                        }`}
                      >
                        <span className="font-extrabold mr-1.5">{key}.</span>
                        <span>{item.options[key]}</span>
                      </div>
                    );
                  })}
                </div>

                {item.explanation && (
                  <div className="rounded-xl bg-[#E6F7F5] px-4 py-2.5 text-xs text-[#102A2A]">
                    <strong className="text-[#0F766E]">Giải thích: </strong>
                    {item.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {quiz.questions.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#D8E7E4] p-8 text-center text-sm text-[#4B6565]">
              Đề thi này chưa có câu hỏi nào. Giáo viên cần thêm câu hỏi trong mục Quản lý Đề thi.
            </div>
          ) : (
            <>
              {quiz.questions.map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white border border-[#D8E7E4] p-5 space-y-3"
                >
                  <h2 className="text-sm sm:text-base font-extrabold text-[#102A2A]">
                    Câu {idx + 1}: {q.questionText}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(['A', 'B', 'C', 'D'] as OptionKey[]).map((optKey) => {
                      const optText =
                        optKey === 'A'
                          ? q.optionA
                          : optKey === 'B'
                          ? q.optionB
                          : optKey === 'C'
                          ? q.optionC
                          : q.optionD;
                      const selected = answers[q.id] === optKey;
                      return (
                        <button
                          key={optKey}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optKey }))}
                          className={`text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#0D9488] border-[#0D9488] text-white font-bold shadow-xs'
                              : 'bg-[#F6FAF9] hover:bg-[#EDF5F3] border-[#D8E7E4] text-[#102A2A]'
                          }`}
                        >
                          <span className="font-extrabold mr-2">{optKey}.</span>
                          <span>{optText}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleSubmit()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-60 text-white text-sm font-extrabold shadow-sm cursor-pointer transition-colors"
                >
                  <Send size={16} />
                  <span>{submitting ? 'Đang chấm bài...' : 'Nộp bài & Chấm điểm'}</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
