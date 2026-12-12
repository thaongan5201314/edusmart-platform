'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Layers, Search } from 'lucide-react';
import { useEdu } from '@/lib/store';
import { AnimatedProgressBar, StaggerSection } from '@/components/common/MotionPrimitives';

export default function SubjectsPage() {
  const { subjects, lessons, quizzes, progressMap, searchQuery, setSearchQuery, profile } = useEdu();
  const [selectedGrade, setSelectedGrade] = useState('Tất cả');

  const visibleSubjects = useMemo(() => {
    return subjects.filter((s) => profile.role === 'teacher' || profile.role === 'admin' || s.isPublished);
  }, [subjects, profile.role]);

  const grades = useMemo(() => {
    const unique = Array.from(new Set(visibleSubjects.map((s) => s.grade)));
    return ['Tất cả', ...unique];
  }, [visibleSubjects]);

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleSubjects.filter((s) => {
      const matchGrade = selectedGrade === 'Tất cả' || s.grade === selectedGrade;
      const matchSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return matchGrade && matchSearch;
    });
  }, [visibleSubjects, selectedGrade, searchQuery]);

  return (
    <StaggerSection className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917] flex items-center gap-2.5 tracking-[-0.02em]">
            <Layers size={24} className="text-[#C2410C]" />
            <span>Danh mục Môn học</span>
          </h1>
          <p className="text-sm text-[#57534E] mt-1">
            Chọn môn học để xem lộ trình bài giảng, ghi chú cá nhân và bài kiểm tra tương ứng.
          </p>
        </div>

        {(profile.role === 'teacher' || profile.role === 'admin') && (
          <Link
            href="/teacher/subjects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-xs transition-colors"
          >
            <span>+ Quản lý Môn & Bài học</span>
          </Link>
        )}
      </div>

      {/* Bộ lọc */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E7E2D8] rounded-2xl p-4">
        <div className="flex flex-wrap gap-2">
          {grades.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setSelectedGrade(g)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                selectedGrade === g
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-[#F3EFE8] text-[#44403C] hover:bg-[#EAE3D7]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#57534E]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Lọc theo tên hoặc mã môn..."
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-[#E7E2D8] bg-[#FAF8F5] text-xs text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
          />
        </div>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E7E2D8] p-10 text-center text-sm text-[#57534E]">
          Không tìm thấy môn học phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredSubjects.map((subj) => {
            const subjLessons = lessons.filter(
              (l) => l.subjectId === subj.id && (profile.role === 'teacher' || profile.role === 'admin' || l.isPublished)
            );
            const subjQuizzes = quizzes.filter(
              (q) => q.subjectId === subj.id && (profile.role === 'teacher' || profile.role === 'admin' || q.isPublished)
            );
            const doneCount = subjLessons.filter((l) => progressMap[l.id]?.completed).length;
            const pct =
              subjLessons.length > 0 ? Math.round((doneCount / subjLessons.length) * 100) : 0;

            return (
              <div
                key={subj.id}
                data-stagger
                className="rounded-2xl bg-white border border-[#E7E2D8] hover:border-[#C2410C]/60 p-5 hover:shadow-[0_8px_22px_rgba(28,25,23,0.06)] transition-[border-color,box-shadow] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: subj.color }}
                    >
                      {subj.code || 'SUBJECT'}
                    </span>
                    <div className="flex items-center gap-2">
                      {!subj.isPublished && (
                        <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold">
                          Nháp
                        </span>
                      )}
                      <span className="text-xs font-semibold text-[#57534E]">{subj.grade}</span>
                    </div>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#1C1917]">{subj.title}</h2>
                  <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed line-clamp-2">
                    {subj.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#F3EFE8]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#57534E]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <BookOpen size={14} className="text-[#C2410C]" />
                      {subjLessons.length} bài học
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <ClipboardCheck size={14} className="text-[#D97706]" />
                      {subjQuizzes.length} đề kiểm tra
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-[#57534E] inline-flex items-center gap-1 tabular-nums">
                        <CheckCircle2 size={12} className="text-[#C2410C]" />
                        Đã xong {doneCount}/{subjLessons.length}
                      </span>
                      <span className="text-[#9A3412] tabular-nums">{pct}%</span>
                    </div>
                    <AnimatedProgressBar percent={pct} color={subj.color} />
                  </div>

                  <Link
                    href={`/subjects/${subj.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#F3EFE8] hover:bg-[#C2410C] text-[#1C1917] hover:text-white text-xs font-extrabold transition-colors"
                  >
                    <span>Vào môn học</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </StaggerSection>
  );
}
