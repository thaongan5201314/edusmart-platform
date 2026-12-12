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
        <div className="rounded-2xl bg-[#E6F7F5] border border-[#B2E6DF] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium text-[#102A2A]">
            Bạn đang bật vai trò{' '}
            <strong className="text-[#0F766E]">
              {profile.role === 'admin' ? 'Quản trị viên (Admin)' : 'Giáo viên'}
            </strong>{' '}
            và xem giao diện trang chủ học sinh.
          </div>
          <Link
            href={profile.role === 'admin' ? '/admin' : '/teacher'}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E] transition-colors"
          >
            <span>{profile.role === 'admin' ? 'Về Trang Quản trị' : 'Về Tổng quan Giáo viên'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Hero Banner */}
      <section
        data-stagger
        className="relative overflow-hidden rounded-2xl bg-[#0F2928] text-white p-6 sm:p-8 border border-[#1E4745] shadow-[0_12px_30px_rgba(15,41,40,0.16)]"
      >
        <div
          className="absolute -right-14 -top-14 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(13,148,136,0.34) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163837] border border-[#245654] text-xs font-bold text-[#F59E0B]">
              <Sparkles size={14} />
              <span>Nền tảng học & kiểm tra đa môn thông minh</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-[-0.02em]">
              Chào {profile.fullName}, sẵn sàng chinh phục kiến thức hôm nay!
            </h1>
            <p className="text-sm sm:text-base text-[#C4DFDC] leading-relaxed">
              Học bài theo chặng rõ ràng, làm đề kiểm tra có chấm điểm tức thì và hỏi đáp từng bước cùng Gia sư VinaBot.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              {nextLesson ? (
                <Link
                  href={`/lessons/${nextLesson.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#102A2A] text-sm font-extrabold shadow-xs transition-colors"
                >
                  <span>Học bài tiếp theo</span>
                  <ArrowRight size={16} />
                </Link>
              ) : null}
              <Link
                href="/quizzes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#163837] hover:bg-[#1E4A48] border border-[#285E5C] text-white text-sm font-bold transition-colors"
              >
                <ClipboardCheck size={16} className="text-[#5EEAD4]" />
                <span>Làm bài kiểm tra</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-[#163837] border border-[#245654] p-4">
              <div className="text-xs text-[#A7CBC7] font-medium">Tiến độ hoàn thành</div>
              <div className="text-2xl font-extrabold mt-1">
                <AnimatedNumber value={progressPercent} suffix="%" />
              </div>
              <div className="text-[11px] text-[#5EEAD4] mt-0.5 tabular-nums">
                {completedCount}/{publishedLessons.length} bài học
              </div>
            </div>
            <div className="rounded-2xl bg-[#163837] border border-[#245654] p-4">
              <div className="text-xs text-[#A7CBC7] font-medium">Điểm TB kiểm tra</div>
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
              className="rounded-2xl bg-white border border-[#D8E7E4] p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#102A2A]">{item.label}</span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#E6F7F5] text-[#0F766E] tabular-nums">
                    {item.done}/{item.total} bài
                  </span>
                </div>
                <p className="text-xs text-[#4B6565] mt-1.5">{item.desc}</p>
              </div>
              <AnimatedProgressBar percent={pct} color="#0D9488" />
            </div>
          );
        })}
      </section>

      {/* Môn học nổi bật + Đề kiểm tra & Gia sư AI */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#102A2A] flex items-center gap-2">
              <Layers size={20} className="text-[#0D9488]" />
              <span>Các môn học của bạn</span>
            </h2>
            <Link
              href="/subjects"
              className="text-xs font-bold text-[#0D9488] hover:text-[#0F766E] hover:underline flex items-center gap-1"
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
                  className="group rounded-2xl bg-white border border-[#D8E7E4] hover:border-[#0D9488]/60 p-5 hover:shadow-[0_8px_22px_rgba(16,42,42,0.06)] transition-[border-color,box-shadow] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                        style={{ backgroundColor: subj.color }}
                      >
                        {subj.code || 'MÔN HỌC'}
                      </span>
                      <span className="text-xs font-semibold text-[#4B6565]">{subj.grade}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#102A2A] group-hover:text-[#0D9488] transition-colors">
                      {subj.title}
                    </h3>
                    <p className="text-xs text-[#4B6565] mt-1.5 line-clamp-2">{subj.description}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#4B6565] tabular-nums">
                        {done}/{subjLessons.length} bài hoàn thành
                      </span>
                      <span className="text-[#0F766E] font-bold tabular-nums">{pct}%</span>
                    </div>
                    <AnimatedProgressBar percent={pct} color={subj.color} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bài kiểm tra gần đây */}
          <div data-stagger className="rounded-2xl bg-white border border-[#D8E7E4] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#102A2A] flex items-center gap-2">
                <ClipboardCheck size={18} className="text-[#0D9488]" />
                <span>Đề kiểm tra sẵn sàng</span>
              </h2>
              <Link href="/quizzes" className="text-xs font-bold text-[#0D9488] hover:underline">
                Tất cả đề thi →
              </Link>
            </div>
            <div className="divide-y divide-[#EDF5F3]">
              {publishedQuizzes.slice(0, 3).map((quiz) => {
                const subj = subjects.find((s) => s.id === quiz.subjectId);
                return (
                  <div
                    key={quiz.id}
                    className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#E6F7F5] text-[#0F766E]">
                          {subj?.title ?? 'Môn học'}
                        </span>
                        <span className="text-xs text-[#4B6565] inline-flex items-center gap-1 tabular-nums">
                          <Clock size={12} /> {quiz.timeLimitMinutes} phút • {quiz.questions.length} câu
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#102A2A] mt-1">{quiz.title}</p>
                    </div>
                    <Link
                      href={`/quizzes/${quiz.id}`}
                      className="px-3.5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors"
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
          <div data-stagger className="rounded-2xl bg-white border border-[#D8E7E4] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#102A2A] flex items-center gap-2">
                <Award size={18} className="text-[#D97706]" />
                <span>Huy hiệu học tập</span>
              </h2>
              <Link href="/analytics" className="text-xs font-bold text-[#0D9488] hover:underline">
                Chi tiết →
              </Link>
            </div>
            <div className="space-y-2.5">
              {badges.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${
                    b.unlocked
                      ? 'bg-[#F6FAF9] border-[#D8E7E4]'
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
                    <div className="text-xs font-extrabold text-[#102A2A]">{b.title}</div>
                    <div className="text-[11px] text-[#4B6565] mt-0.5">{b.description}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#4B6565] font-medium flex items-center gap-1.5 tabular-nums">
              <TrendingUp size={14} className="text-[#0D9488]" />
              <span>
                Đã mở khóa {unlockedBadges.length}/{badges.length} huy hiệu
              </span>
            </div>
          </div>

          <div
            data-stagger
            className="rounded-2xl bg-[#0F2928] border border-[#1E4745] text-white p-5 space-y-3"
          >
            <div className="flex items-center gap-2 text-[#5EEAD4] text-xs font-bold">
              <Bot size={16} />
              <span>Gia sư AI VinaBot</span>
            </div>
            <h3 className="text-base font-extrabold leading-snug">
              Bí bài tập hay cần tóm tắt nhanh kiến thức?
            </h3>
            <p className="text-xs text-[#B7D5D2] leading-relaxed">
              Chọn bất kỳ môn học hoặc bài giảng nào để VinaBot giải thích dễ hiểu từng bước và gợi ý câu hỏi ôn tập.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href="/ai-tutor"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-extrabold transition-colors"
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
