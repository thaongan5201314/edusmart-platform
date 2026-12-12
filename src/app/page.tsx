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
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import {
  AnimatedNumber,
  AnimatedProgressBar,
  StaggerSection,
} from '@/components/common/MotionPrimitives';

export default function HomePage() {
  const { profile, subjects, lessons, progressMap, quizzes, attempts, badges } = useEdu();

  const publishedSubjects = useMemo(
    () => subjects.filter((s) => s.isPublished),
    [subjects]
  );
  const publishedLessons = useMemo(
    () => lessons.filter((l) => l.isPublished),
    [lessons]
  );
  const publishedQuizzes = useMemo(
    () => quizzes.filter((q) => q.isPublished),
    [quizzes]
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
      const done = publishedLessons.filter((l) => l.stage === st && progressMap[l.id]?.completed).length;
      return {
        stage: st,
        label:
          st === 'before'
            ? '1. Học trước ở nhà'
            : st === 'class'
            ? '2. Thực hành trên lớp'
            : '3. Luyện tập & Kiểm tra',
        desc:
          st === 'before'
            ? 'Xem video bài giảng & ghi chú kiến thức nền'
            : st === 'class'
            ? 'Thảo luận, phân tích tình huống cùng lớp'
            : 'Làm bài kiểm tra & củng cố cùng AI',
        total,
        done,
      };
    });
  }, [publishedLessons, progressMap]);

  return (
    <StaggerSection className="space-y-6">
      {(profile.role === 'teacher' || profile.role === 'admin') && (
        <div className="rounded-2xl bg-[#FFF1EB] border border-[#FBD5C3] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium text-[#1C1917]">
            Bạn đang bật vai trò{' '}
            <strong className="text-[#9A3412]">
              {profile.role === 'admin' ? 'Quản trị viên (Admin)' : 'Giáo viên'}
            </strong>{' '}
            và xem giao diện trang chủ học sinh.
          </div>
          <Link
            href={profile.role === 'admin' ? '/admin' : '/teacher'}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] text-white text-xs font-bold hover:bg-[#9A3412] transition-colors"
          >
            <span>{profile.role === 'admin' ? 'Về Trang Quản trị' : 'Về Tổng quan Giáo viên'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Hero Banner */}
      <section
        data-stagger
        className="relative overflow-hidden rounded-2xl bg-[#1C1917] text-white p-6 sm:p-8 border border-[#332E2B] shadow-[0_12px_30px_rgba(28,25,23,0.14)]"
      >
        <div
          className="absolute -right-14 -top-14 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(194,65,12,0.28) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#292524] border border-[#3B3633] text-xs font-bold text-[#F59E0B]">
              <Sparkles size={14} />
              <span>Nền tảng học & kiểm tra đa môn thông minh</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-[-0.02em]">
              Chào {profile.fullName}, sẵn sàng chinh phục kiến thức hôm nay!
            </h1>
            <p className="text-sm sm:text-base text-[#E7E2D8] leading-relaxed">
              Học bài theo chặng rõ ràng, làm đề kiểm tra có chấm điểm tức thì và hỏi đáp từng bước cùng Gia sư KhaiMinh AI.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              {nextLesson ? (
                <Link
                  href={`/lessons/${nextLesson.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1C1917] text-sm font-extrabold shadow-xs transition-colors"
                >
                  <span>Học bài tiếp theo</span>
                  <ArrowRight size={16} />
                </Link>
              ) : null}
              <Link
                href="/quizzes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#292524] hover:bg-[#332E2B] border border-[#44403C] text-white text-sm font-bold transition-colors"
              >
                <ClipboardCheck size={16} className="text-[#FB923C]" />
                <span>Làm bài kiểm tra</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-[#292524] border border-[#3B3633] p-4">
              <div className="text-xs text-[#C8C1B6] font-medium">Tiến độ hoàn thành</div>
              <div className="text-2xl font-extrabold mt-1">
                <AnimatedNumber value={progressPercent} suffix="%" />
              </div>
              <div className="text-[11px] text-[#FB923C] mt-0.5 tabular-nums">
                {completedCount}/{publishedLessons.length} bài học
              </div>
            </div>
            <div className="rounded-2xl bg-[#292524] border border-[#3B3633] p-4">
              <div className="text-xs text-[#C8C1B6] font-medium">Điểm TB kiểm tra</div>
              <div className="text-2xl font-extrabold mt-1">
                <AnimatedNumber value={avgScore} suffix="/100" />
              </div>
              <div className="text-[11px] text-[#F59E0B] mt-0.5 tabular-nums">
                {attempts.length} lượt đã nộp
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lộ trình 3 chặng */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stageCounts.map((item) => {
          const pct = item.total > 0 ? Math.round((item.done / item.total) * 100) : 0;
          return (
            <div
              key={item.stage}
              data-stagger
              className="rounded-2xl bg-white border border-[#E7E2D8] p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#1C1917]">{item.label}</span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFF1EB] text-[#9A3412] tabular-nums">
                    {item.done}/{item.total} bài
                  </span>
                </div>
                <p className="text-xs text-[#57534E] mt-1.5">{item.desc}</p>
              </div>
              <AnimatedProgressBar percent={pct} color="#C2410C" />
            </div>
          );
        })}
      </section>

      {/* Môn học nổi bật + Đề kiểm tra & Gia sư AI */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#1C1917] flex items-center gap-2">
              <Layers size={20} className="text-[#C2410C]" />
              <span>Các môn học của bạn</span>
            </h2>
            <Link
              href="/subjects"
              className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] hover:underline flex items-center gap-1"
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
                  className="group rounded-2xl bg-white border border-[#E7E2D8] hover:border-[#C2410C]/60 p-5 hover:shadow-[0_8px_22px_rgba(28,25,23,0.06)] transition-[border-color,box-shadow] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                        style={{ backgroundColor: subj.color }}
                      >
                        {subj.code || 'MÔN HỌC'}
                      </span>
                      <span className="text-xs font-semibold text-[#57534E]">{subj.grade}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#1C1917] group-hover:text-[#C2410C] transition-colors">
                      {subj.title}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-1.5 line-clamp-2">{subj.description}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#57534E] tabular-nums">
                        {done}/{subjLessons.length} bài hoàn thành
                      </span>
                      <span className="text-[#9A3412] font-bold tabular-nums">{pct}%</span>
                    </div>
                    <AnimatedProgressBar percent={pct} color={subj.color} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bài kiểm tra gần đây */}
          <div data-stagger className="rounded-2xl bg-white border border-[#E7E2D8] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#1C1917] flex items-center gap-2">
                <ClipboardCheck size={18} className="text-[#C2410C]" />
                <span>Đề kiểm tra sẵn sàng</span>
              </h2>
              <Link href="/quizzes" className="text-xs font-bold text-[#C2410C] hover:underline">
                Tất cả đề thi →
              </Link>
            </div>
            <div className="divide-y divide-[#F3EFE8]">
              {publishedQuizzes.slice(0, 3).map((quiz) => {
                const subj = subjects.find((s) => s.id === quiz.subjectId);
                return (
                  <div
                    key={quiz.id}
                    className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#FFF1EB] text-[#9A3412]">
                          {subj?.title ?? 'Môn học'}
                        </span>
                        <span className="text-xs text-[#57534E] inline-flex items-center gap-1 tabular-nums">
                          <Clock size={12} /> {quiz.timeLimitMinutes} phút • {quiz.questions.length} câu
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#1C1917] mt-1">{quiz.title}</p>
                    </div>
                    <Link
                      href={`/quizzes/${quiz.id}`}
                      className="px-3.5 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition-colors"
                    >
                      Làm bài ngay
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Cột phải: Huy hiệu + Widget Trợ lý AI */}
        <aside className="xl:col-span-4 space-y-5">
          <div data-stagger className="rounded-2xl bg-white border border-[#E7E2D8] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#1C1917] flex items-center gap-2">
                <Award size={18} className="text-[#D97706]" />
                <span>Huy hiệu học tập</span>
              </h2>
              <Link href="/analytics" className="text-xs font-bold text-[#C2410C] hover:underline">
                Chi tiết →
              </Link>
            </div>
            <div className="space-y-2.5">
              {badges.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${
                    b.unlocked
                      ? 'bg-[#FAF8F5] border-[#E7E2D8]'
                      : 'bg-slate-50/70 border-slate-200/70 opacity-60'
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: b.unlocked ? b.accent : '#94a3b8' }}
                  >
                    {b.unlocked ? <CheckCircle2 size={18} /> : <Flame size={18} />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1C1917]">{b.title}</div>
                    <div className="text-[11px] text-[#57534E] mt-0.5">{b.description}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#57534E] font-medium flex items-center gap-1.5 tabular-nums">
              <TrendingUp size={14} className="text-[#C2410C]" />
              <span>
                Đã mở khóa {unlockedBadges.length}/{badges.length} huy hiệu
              </span>
            </div>
          </div>

          <div
            data-stagger
            className="rounded-2xl bg-[#1C1917] border border-[#332E2B] text-white p-5 space-y-3"
          >
            <div className="flex items-center gap-2 text-[#FB923C] text-xs font-bold">
              <Bot size={16} />
              <span>Gia sư AI KhaiMinh AI</span>
            </div>
            <h3 className="text-base font-extrabold leading-snug">
              Bí bài tập hay cần tóm tắt nhanh kiến thức?
            </h3>
            <p className="text-xs text-[#D6D1C7] leading-relaxed">
              Chọn bất kỳ môn học hoặc bài giảng nào để KhaiMinh AI giải thích dễ hiểu từng bước và gợi ý câu hỏi ôn tập.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href="/ai-tutor"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-extrabold transition-colors"
              >
                <BookOpen size={14} />
                <span>Trò chuyện với AI ngay</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </StaggerSection>
  );
}
