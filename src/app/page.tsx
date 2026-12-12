'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flame,
  Layers,
  Zap,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import { canStudentAccessSubject } from '@/lib/gradeUtils';
import {
  AnimatedNumber,
  AnimatedProgressBar,
  StaggerSection,
} from '@/components/common/MotionPrimitives';

export default function HomePage() {
  const { profile, studentGrade, subjects, lessons, progressMap, quizzes, attempts, badges } = useEdu();

  const publishedSubjects = useMemo(
    () =>
      subjects.filter(
        (s) =>
          (profile.role === 'teacher' || profile.role === 'admin' || s.isPublished) &&
          canStudentAccessSubject(profile.role, studentGrade, s.grade)
      ),
    [subjects, profile.role, studentGrade]
  );
  const allowedSubjectIds = useMemo(
    () => new Set(publishedSubjects.map((s) => s.id)),
    [publishedSubjects]
  );
  const publishedLessons = useMemo(
    () =>
      lessons.filter(
        (l) =>
          (profile.role === 'teacher' || profile.role === 'admin' || l.isPublished) &&
          allowedSubjectIds.has(l.subjectId)
      ),
    [lessons, profile.role, allowedSubjectIds]
  );
  const publishedQuizzes = useMemo(
    () =>
      quizzes.filter(
        (q) =>
          (profile.role === 'teacher' || profile.role === 'admin' || q.isPublished) &&
          allowedSubjectIds.has(q.subjectId)
      ),
    [quizzes, profile.role, allowedSubjectIds]
  );

  const completedCount = useMemo(
    () => publishedLessons.filter((l) => progressMap[l.id]?.completed).length,
    [publishedLessons, progressMap]
  );

  const progressPercent =
    publishedLessons.length > 0
      ? Math.round((completedCount / publishedLessons.length) * 100)
      : 0;

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    const sum = attempts.reduce((acc, a) => acc + a.score, 0);
    return Math.round(sum / attempts.length);
  }, [attempts]);

  const unlockedBadges = badges.filter((b) => b.unlocked);

  const nextLesson =
    publishedLessons.find((l) => !progressMap[l.id]?.completed) ?? publishedLessons[0];

  const stageCounts = useMemo(() => {
    const stages = ['before', 'class', 'practice'] as const;
    return stages.map((st) => {
      const total = publishedLessons.filter((l) => l.stage === st).length;
      const done = publishedLessons.filter(
        (l) => l.stage === st && progressMap[l.id]?.completed
      ).length;
      return {
        stage: st,
        label:
          st === 'before'
            ? 'Học trước ở nhà'
            : st === 'class'
            ? 'Thực hành trên lớp'
            : 'Luyện tập & Kiểm tra',
        chipBg:
          st === 'before'
            ? 'bg-[#C3DCE3] text-[#1D5666]'
            : st === 'class'
            ? 'bg-[#EBF5ED] text-[#285932]'
            : 'bg-[#F2D4DC] text-[#8E435A]',
        barColor:
          st === 'before' ? '#2B788B' : st === 'class' ? '#639B6D' : '#C44D34',
        total,
        done,
      };
    });
  }, [publishedLessons, progressMap]);

  return (
    <StaggerSection className="space-y-7">
      {(profile.role === 'teacher' || profile.role === 'admin') && (
        <div className="rounded-2xl bg-[#EEF6F8] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium text-[#111827]">
            Bạn đang bật vai trò{' '}
            <strong className="text-[#2B788B]">
              {profile.role === 'admin' ? 'Quản trị viên (Admin)' : 'Giáo viên'}
            </strong>{' '}
            và xem giao diện trang chủ học sinh.
          </div>
          <Link
            href={profile.role === 'admin' ? '/admin' : '/teacher'}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B788B] text-white text-xs font-bold hover:bg-[#205E6E] transition-colors"
          >
            <span>{profile.role === 'admin' ? 'Về Trang Quản trị' : 'Về Tổng quan Giáo viên'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Bright Split Hero phong cách GlobalTalk */}
      <section
        data-stagger
        className="card-soft p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF6F8] text-[#2B788B] text-xs font-extrabold tracking-wide">
            {profile.role === 'student' && studentGrade
              ? `TIN HỌC THCS • ${studentGrade.toUpperCase()} (LỚP ${profile.className.toUpperCase()})`
              : 'TIN HỌC THCS • BỘ KẾT NỐI TRI THỨC (LỚP 6 – 9)'}
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] leading-[1.15] tracking-[-0.03em]">
            Học tốt Tin học THCS, vững kỹ năng số mỗi ngày.
          </h1>

          <p className="text-sm sm:text-base text-[#58656E] leading-relaxed max-w-xl">
            Chào <strong className="text-[#111827]">{profile.fullName}</strong> — học liệu bám sát SGK Kết nối tri thức với cuộc sống (GDPT 2018), làm đề có giải thích chi tiết và hỏi đáp cùng gia sư Learnix AI.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {nextLesson && (
              <Link
                href={`/lessons/${nextLesson.id}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-sm font-bold transition-colors"
              >
                <span>Học bài tiếp theo</span>
                <ArrowRight size={16} />
              </Link>
            )}
            <Link
              href="/quizzes"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C3DCE3] hover:bg-[#b1d0d9] text-[#1D5666] text-sm font-bold transition-colors"
            >
              <ClipboardCheck size={16} />
              <span>Làm bài kiểm tra</span>
            </Link>
          </div>

          {/* 2 chỉ số KPI ngăn bằng gạch dọc mảnh kiểu GlobalTalk */}
          <div className="pt-4 flex flex-wrap items-center gap-7">
            <div>
              <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-[#111827]">
                <Zap size={20} className="text-[#2B788B]" />
                <AnimatedNumber value={progressPercent} suffix="%" />
              </div>
              <div className="text-xs font-medium text-[#58656E] mt-0.5 tabular-nums">
                Hoàn thành {completedCount}/{publishedLessons.length} bài học
              </div>
            </div>

            <div className="h-10 w-px bg-[#E6E8EA]" aria-hidden="true" />

            <div>
              <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-[#111827]">
                <Zap size={20} className="text-[#639B6D]" />
                <AnimatedNumber value={avgScore} suffix="/100" />
              </div>
              <div className="text-xs font-medium text-[#58656E] mt-0.5 tabular-nums">
                Điểm TB qua {attempts.length} lượt thi
              </div>
            </div>
          </div>
        </div>

        {/* Cột phải Hero: Lộ trình 3 chặng pastel dịu mắt */}
        <div className="lg:col-span-5 rounded-2xl bg-[#F6F5F4] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#111827]">Lộ trình 3 chặng học tập</span>
            <Link href="/subjects" className="text-xs font-bold text-[#2B788B] hover:underline">
              Mở môn học →
            </Link>
          </div>

          {stageCounts.map((item, idx) => {
            const pct = item.total > 0 ? Math.round((item.done / item.total) * 100) : 0;
            return (
              <div key={item.stage} className="rounded-2xl bg-white p-4 space-y-2 shadow-[0_4px_14px_rgba(24,42,51,0.04)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#111827]">
                    Chặng {idx + 1}: {item.label}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full tabular-nums ${item.chipBg}`}>
                    {item.done}/{item.total}
                  </span>
                </div>
                <AnimatedProgressBar percent={pct} color={item.barColor} />
              </div>
            );
          })}
        </div>
      </section>

      {/* Môn học nổi bật + Đề kiểm tra & Trợ lý AI */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#111827] flex items-center gap-2">
              <Layers size={20} className="text-[#2B788B]" />
              <span>Chương trình Tin học THCS theo khối lớp</span>
            </h2>
            <Link
              href="/subjects"
              className="text-xs font-bold text-[#2B788B] hover:underline flex items-center gap-1"
            >
              <span>Xem tất cả ({publishedSubjects.length})</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {publishedSubjects.slice(0, 4).map((subj) => {
              const subjLessons = publishedLessons.filter((l) => l.subjectId === subj.id);
              const done = subjLessons.filter((l) => progressMap[l.id]?.completed).length;
              const pct = subjLessons.length > 0 ? Math.round((done / subjLessons.length) * 100) : 0;

              return (
                <Link
                  key={subj.id}
                  href={`/subjects/${subj.id}`}
                  data-stagger
                  className="card-soft group p-5 hover:shadow-[0_14px_34px_rgba(24,42,51,0.09)] transition-shadow flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="px-3 py-1 rounded-full text-[11px] font-extrabold text-white"
                        style={{ backgroundColor: subj.color }}
                      >
                        {subj.code || 'MÔN HỌC'}
                      </span>
                      <span className="text-xs font-semibold text-[#58656E]">{subj.grade}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#111827] group-hover:text-[#2B788B] transition-colors">
                      {subj.title}
                    </h3>
                    <p className="text-xs text-[#58656E] mt-1.5 line-clamp-2">{subj.description}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#58656E] tabular-nums">
                        {done}/{subjLessons.length} bài hoàn thành
                      </span>
                      <span className="text-[#2B788B] font-bold tabular-nums">{pct}%</span>
                    </div>
                    <AnimatedProgressBar percent={pct} color={subj.color} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Đề kiểm tra sẵn sàng */}
          <div data-stagger className="card-soft p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
                <ClipboardCheck size={18} className="text-[#2B788B]" />
                <span>Đề kiểm tra sẵn sàng</span>
              </h2>
              <Link href="/quizzes" className="text-xs font-bold text-[#2B788B] hover:underline">
                Tất cả đề thi →
              </Link>
            </div>
            <div className="divide-y divide-[#F1F2F3]">
              {publishedQuizzes.slice(0, 3).map((quiz) => {
                const subj = subjects.find((s) => s.id === quiz.subjectId);
                return (
                  <div
                    key={quiz.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#C3DCE3] text-[#1D5666]">
                          {subj?.title ?? 'Môn học'}
                        </span>
                        <span className="text-xs text-[#58656E] inline-flex items-center gap-1 tabular-nums">
                          <Clock size={12} /> {quiz.timeLimitMinutes} phút • {quiz.questions.length} câu
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#111827] mt-1.5">{quiz.title}</p>
                    </div>
                    <Link
                      href={`/quizzes/${quiz.id}`}
                      className="px-4 py-2 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
                    >
                      Làm bài ngay
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Cột phải: Huy hiệu + Widget Learnix AI sáng nhẹ */}
        <aside className="xl:col-span-4 space-y-5">
          <div data-stagger className="card-soft p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
                <Award size={18} className="text-[#C44D34]" />
                <span>Huy hiệu học tập</span>
              </h2>
              <Link href="/analytics" className="text-xs font-bold text-[#2B788B] hover:underline">
                Chi tiết →
              </Link>
            </div>
            <div className="space-y-2.5">
              {badges.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className={`flex items-start gap-3 p-3 rounded-2xl ${
                    b.unlocked ? 'bg-[#F6F5F4]' : 'bg-[#F6F5F4]/60 opacity-55'
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: b.unlocked ? b.accent : '#9CA3AF' }}
                  >
                    {b.unlocked ? <CheckCircle2 size={17} /> : <Flame size={17} />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#111827]">{b.title}</div>
                    <div className="text-[11px] text-[#58656E] mt-0.5">{b.description}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#58656E] font-medium tabular-nums">
              Đã mở khóa {unlockedBadges.length}/{badges.length} huy hiệu
            </div>
          </div>

          <div
            data-stagger
            className="rounded-[20px] bg-[#EEF6F8] p-6 space-y-3 shadow-[0_10px_28px_rgba(43,120,139,0.08)]"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#2B788B] text-xs font-extrabold">
              <Bot size={14} />
              <span>Gia sư Learnix AI</span>
            </div>
            <h3 className="text-base font-extrabold text-[#111827] leading-snug">
              Cần giải thích bài tập Tin học hoặc thực hành bảng tính?
            </h3>
            <p className="text-xs text-[#58656E] leading-relaxed">
              Chọn khối lớp từ 6 đến 9 hoặc bài giảng bất kỳ để Learnix AI hướng dẫn từng bước và đặt câu hỏi ôn tập.
            </p>
            <div className="pt-1">
              <Link
                href="/ai-tutor"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
              >
                <BookOpen size={14} />
                <span>Mở Learnix AI</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </StaggerSection>
  );
}
