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
import { canStudentAccessSubject } from '@/lib/gradeUtils';
import type { OptionKey, QuizAttemptDetail } from '@/types/edu';
import { AnimatedDonutScore } from '@/components/common/MotionPrimitives';

interface SubmitResponse {
  score: number;
  correctCount: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  details: QuizAttemptDetail[];
}

export default function QuizRunnerPage() {
  const params = useParams<{ id: string }>();
  const { quizzes, subjects, profile, studentGrade, recordAttempt } = useEdu();

  const quiz = quizzes.find((q) => q.id === params.id);
  const subject = subjects.find((s) => s.id === quiz?.subjectId);
  const gradeAllowed =
    profile.role !== 'student' ||
    !subject ||
    canStudentAccessSubject(profile.role, studentGrade, subject.grade);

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
    if (!quiz || !gradeAllowed || result) return;
    if (secondsLeft <= 0) {
      void handleSubmit();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [quiz, gradeAllowed, result, secondsLeft, handleSubmit]);

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  if (!quiz) {
    return (
      <div className="card-soft p-8 text-center space-y-3">
        <p className="text-base font-bold text-[#111827]">Không tìm thấy đề kiểm tra.</p>
        <Link href="/quizzes" className="text-sm font-bold text-[#2B788B] hover:underline">
          ← Quay lại danh sách đề kiểm tra
        </Link>
      </div>
    );
  }

  if (!gradeAllowed && subject) {
    return (
      <div className="card-soft p-8 max-w-xl mx-auto text-center space-y-3">
        <p className="text-base font-extrabold text-[#111827]">
          Đề kiểm tra này thuộc {subject.grade}
        </p>
        <p className="text-sm text-[#58656E]">
          Em hiện thuộc {studentGrade ?? 'chưa xác định khối'} (
          {profile.className ? `Lớp ${profile.className}` : 'Chưa chọn lớp'}), không thể làm đề kiểm tra của khối khác.
        </p>
        <Link
          href="/quizzes"
          className="inline-flex items-center px-4 py-2 rounded-xl bg-[#2B788B] text-white text-xs font-bold hover:bg-[#205E6E]"
        >
          ← Về đề kiểm tra của khối em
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
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B788B] hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Danh sách đề kiểm tra</span>
        </Link>

        {!result && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-[0_6px_18px_rgba(24,42,51,0.06)] text-sm font-extrabold text-[#111827] tabular-nums">
            <Clock size={16} className={secondsLeft < 60 ? 'text-[#C44D34]' : 'text-[#2B788B]'} />
            <span>
              {mm}:{ss}
            </span>
          </div>
        )}
      </div>

      {/* Tiêu đề đề thi */}
      <div className="card-soft p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span
            className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold text-white mb-2"
            style={{ backgroundColor: subject?.color ?? '#2B788B' }}
          >
            {subject?.title ?? 'Môn học'}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#111827]">{quiz.title}</h1>
          <p className="text-xs text-[#58656E] mt-1">{quiz.description}</p>
        </div>

        <div className="text-xs font-bold text-[#1D5666] bg-[#C3DCE3] px-4 py-2 rounded-full tabular-nums">
          Đã trả lời: {answeredCount}/{quiz.questions.length} câu
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-2xl bg-[#F2D4DC] px-4 py-3 text-sm font-semibold text-[#8E435A]">
          {errorMsg}
        </div>
      )}

      {result ? (
        <div className="space-y-5">
          {/* Card kết quả có Donut Ring phong cách GlobalTalk */}
          <div className="card-soft p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <AnimatedDonutScore
                score={result.score}
                passed={result.score >= quiz.passScore}
              />
              <div className="space-y-1.5">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${
                    result.score >= quiz.passScore
                      ? 'bg-[#EBF5ED] text-[#285932]'
                      : 'bg-[#F2D4DC] text-[#8E435A]'
                  }`}
                >
                  {result.score >= quiz.passScore ? 'ĐẠT YÊU CẦU' : 'CẦN ÔN TẬP THÊM'}
                </span>
                <h2 className="text-xl font-extrabold text-[#111827]">
                  Hoàn thành bài kiểm tra!
                </h2>
                <p className="text-sm text-[#58656E] tabular-nums">
                  Bạn trả lời đúng <strong className="text-[#111827]">{result.correctCount}/{result.totalQuestions}</strong> câu • Ngưỡng đạt ≥ {quiz.passScore}%
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <RotateCcw size={14} />
                <span>Làm lại bài này</span>
              </button>
              <Link
                href="/analytics"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C3DCE3] hover:bg-[#b1d0d9] text-[#1D5666] text-xs font-bold transition-colors"
              >
                <span>Xem biểu đồ thống kê</span>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {result.details.map((item, idx) => (
              <div key={item.questionId} className="card-soft p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#111827]">
                    Câu {idx + 1}: {item.questionText}
                  </h3>
                  {item.isCorrect ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EBF5ED] text-[#285932] text-xs font-bold shrink-0">
                      <CheckCircle2 size={14} /> Đúng
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F2D4DC] text-[#8E435A] text-xs font-bold shrink-0">
                      <XCircle size={14} /> Sai
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {(['A', 'B', 'C', 'D'] as OptionKey[]).map((key) => {
                    const isSelected = item.selectedOption === key;
                    const isAnswer = item.correctOption === key;
                    return (
                      <div
                        key={key}
                        className={`p-3.5 rounded-2xl font-medium ${
                          isAnswer
                            ? 'bg-[#EBF5ED] text-[#285932] font-bold ring-1 ring-[#639B6D]/40'
                            : isSelected
                            ? 'bg-[#F2D4DC] text-[#8E435A] ring-1 ring-[#C44D34]/30'
                            : 'bg-[#F6F5F4] text-[#4B5563]'
                        }`}
                      >
                        <span className="font-extrabold mr-1.5">{key}.</span>
                        <span>{item.options[key]}</span>
                      </div>
                    );
                  })}
                </div>

                {item.explanation && (
                  <div className="rounded-2xl bg-[#EEF6F8] px-4 py-3 text-xs text-[#1D5666]">
                    <strong className="font-extrabold">Giải thích: </strong>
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
            <div className="card-soft p-8 text-center text-sm text-[#58656E]">
              Đề thi này chưa có câu hỏi nào. Giáo viên cần thêm câu hỏi trong mục Quản lý Đề thi.
            </div>
          ) : (
            <>
              {quiz.questions.map((q, idx) => (
                <div key={q.id} className="card-soft p-6 space-y-3.5">
                  <h2 className="text-sm sm:text-base font-extrabold text-[#111827]">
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
                          className={`text-left p-3.5 rounded-2xl text-xs sm:text-sm transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#2B788B] text-white font-bold'
                              : 'bg-[#F6F5F4] hover:bg-[#EEF4F6] text-[#111827]'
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
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#2B788B] hover:bg-[#205E6E] disabled:opacity-60 text-white text-sm font-extrabold shadow-sm cursor-pointer transition-colors"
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
