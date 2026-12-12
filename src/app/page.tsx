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
    <div className="space-y-6">
      {(profile.role === 'teacher' || profile.role === 'admin') && (
        <div className="rounded-2xl bg-violet-50 border border-violet-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium text-[#211b55]">
            Bạn đang bật vai trò{' '}
            <strong className="text-[#6538e9]">
              {profile.role === 'admin' ? 'Quản trị viên (Admin)' : 'Giáo viên'}
            </strong>{' '}
            và xem giao diện trang chủ học sinh.
          </div>
          <Link
            href={profile.role === 'admin' ? '/admin' : '/teacher'}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6538e9] text-white text-xs font-bold hover:bg-[#5329d1]"
          >
            <span>{profile.role === 'admin' ? 'Về Trang Quản trị' : 'Về Tổng quan Giáo viên'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[linear-gradient(125deg,#2c137d_0%,#582be8_55%,#3b82f6_100%)] text-white p-6 sm:p-8 shadow-[0_14px_34px_rgba(44,19,125,0.22)]">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-[#4ce6ff]/20 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-[#FFD44D]">
              <Sparkles size={14} />
              <span>Nền tảng học & kiểm tra đa môn thông minh</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Chào {profile.fullName}, sẵn sàng chinh phục kiến thức hôm nay!
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Học bài theo chặng rõ ràng, làm đề kiểm tra có chấm điểm tức thì và hỏi đáp từng bước cùng Gia sư AI.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              {nextLesson ? (
                <Link
                  href={`/lessons/${nextLesson.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFD44D] hover:bg-[#facc33] text-[#1a0b51] text-sm font-extrabold shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>Học bài tiếp theo</span>
                  <ArrowRight size={16} />
                </Link>
              ) : null}
              <Link
                href="/quizzes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold backdrop-blur-sm transition-colors"
              >
                <ClipboardCheck size={16} />
                <span>Làm bài kiểm tra</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/12 border border-white/15 p-4 backdrop-blur-sm">
              <div className="text-xs text-white/75 font-medium">Tiến độ hoàn thành</div>
              <div className="text-2xl font-extrabold mt-1">{progressPercent}%</div>
              <div className="text-[11px] text-[#4ce6ff] mt-0.5">
                {completedCount}/{publishedLessons.length} bài học
              </div>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/15 p-4 backdrop-blur-sm">
              <div className="text-xs text-white/75 font-medium">Điểm TB kiểm tra</div>
              <div className="text-2xl font-extrabold mt-1">{avgScore}/100</div>
              <div className="text-[11px] text-[#FFD44D] mt-0.5">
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
              className="rounded-2xl bg-white border border-[#e5e8fb] p-5 shadow-xs flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#1a0b51]">{item.label}</span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#f4f6ff] text-[#6538e9]">
                    {item.done}/{item.total} bài
                  </span>
                </div>
                <p className="text-xs text-[#6e6a99] mt-1.5">{item.desc}</p>
              </div>
              <div className="w-full h-2 rounded-full bg-[#eef1ff] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#6538e9,#4ce6ff)] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Môn học nổi bật + Đề kiểm tra & Gia sư AI */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#1a0b51] flex items-center gap-2">
              <Layers size={20} className="text-[#6538e9]" />
              <span>Các môn học của bạn</span>
            </h2>
            <Link
              href="/subjects"
              className="text-xs font-bold text-[#6538e9] hover:underline flex items-center gap-1"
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
                  className="group rounded-2xl bg-white border border-[#e5e8fb] hover:border-[#6538e9]/40 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                        style={{ backgroundColor: subj.color }}
                      >
                        {subj.code || 'MÔN HỌC'}
                      </span>
                      <span className="text-xs font-semibold text-[#6e6a99]">{subj.grade}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#1a0b51] group-hover:text-[#6538e9] transition-colors">
                      {subj.title}
                    </h3>
                    <p className="text-xs text-[#5c5787] mt-1.5 line-clamp-2">{subj.description}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#6e6a99]">
                        {done}/{subjLessons.length} bài hoàn thành
                      </span>
                      <span className="text-[#6538e9] font-bold">{pct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#eef1ff] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: subj.color }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bài kiểm tra gần đây */}
          <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#1a0b51] flex items-center gap-2">
                <ClipboardCheck size={18} className="text-[#6538e9]" />
                <span>Đề kiểm tra sẵn sàng</span>
              </h2>
              <Link href="/quizzes" className="text-xs font-bold text-[#6538e9] hover:underline">
                Tất cả đề thi →
              </Link>
            </div>
            <div className="divide-y divide-[#eef1ff]">
              {publishedQuizzes.slice(0, 3).map((quiz) => {
                const subj = subjects.find((s) => s.id === quiz.subjectId);
                return (
                  <div
                    key={quiz.id}
                    className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#f4f6ff] text-[#6538e9]">
                          {subj?.title ?? 'Môn học'}
                        </span>
                        <span className="text-xs text-[#6e6a99] inline-flex items-center gap-1">
                          <Clock size={12} /> {quiz.timeLimitMinutes} phút • {quiz.questions.length} câu
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#1a0b51] mt-1">{quiz.title}</p>
                    </div>
                    <Link
                      href={`/quizzes/${quiz.id}`}
                      className="px-3.5 py-2 rounded-xl bg-[#6538e9] hover:bg-[#5227cf] text-white text-xs font-bold transition-colors"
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
          <div className="rounded-2xl bg-white border border-[#e5e8fb] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#1a0b51] flex items-center gap-2">
                <Award size={18} className="text-amber-500" />
                <span>Huy hiệu học tập</span>
              </h2>
              <Link href="/analytics" className="text-xs font-bold text-[#6538e9] hover:underline">
                Chi tiết →
              </Link>
            </div>
            <div className="space-y-2.5">
              {badges.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${
                    b.unlocked
                      ? 'bg-[#f8f9ff] border-[#dce1fb]'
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
                    <div className="text-xs font-extrabold text-[#1a0b51]">{b.title}</div>
                    <div className="text-[11px] text-[#6e6a99] mt-0.5">{b.description}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#6e6a99] font-medium flex items-center gap-1.5">
              <TrendingUp size={14} className="text-emerald-600" />
              <span>
                Đã mở khóa {unlockedBadges.length}/{badges.length} huy hiệu
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[linear-gradient(155deg,#1a0b51,#3b1d9b)] text-white p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-[#4ce6ff] text-xs font-bold uppercase tracking-wider">
              <Bot size={16} />
              <span>Trợ lý AI EduBot</span>
            </div>
            <h3 className="text-base font-extrabold leading-snug">
              Bí bài tập hay cần tóm tắt nhanh kiến thức?
            </h3>
            <p className="text-xs text-white/80 leading-relaxed">
              Chọn bất kỳ môn học hoặc bài giảng nào để EduBot giải thích dễ hiểu từng bước và gợi ý câu hỏi ôn tập.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href="/ai-tutor"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4ce6ff] hover:bg-[#38d7f2] text-[#1a0b51] text-xs font-extrabold transition-colors"
              >
                <BookOpen size={14} />
                <span>Trò chuyện với AI ngay</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
