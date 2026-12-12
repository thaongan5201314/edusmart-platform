'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Layers, Search } from 'lucide-react';
import { useEdu } from '@/lib/store';
import { canStudentAccessSubject } from '@/lib/gradeUtils';
import { AnimatedProgressBar, StaggerSection } from '@/components/common/MotionPrimitives';

export default function SubjectsPage() {
  const { subjects, lessons, quizzes, progressMap, searchQuery, setSearchQuery, profile, studentGrade } = useEdu();
  const [selectedGrade, setSelectedGrade] = useState('Tất cả');

  const visibleSubjects = useMemo(() => {
    return subjects.filter(
      (s) =>
        (profile.role === 'teacher' || profile.role === 'admin' || s.isPublished) &&
        canStudentAccessSubject(profile.role, studentGrade, s.grade)
    );
  }, [subjects, profile.role, studentGrade]);

  const grades = useMemo(() => {
    const order = ['Khối 6', 'Khối 7', 'Khối 8', 'Khối 9'];
    const unique = Array.from(new Set(visibleSubjects.map((s) => s.grade))).sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b, 'vi');
    });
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
          <h1 className="text-2xl font-extrabold text-[#111827] flex items-center gap-2.5 tracking-[-0.02em]">
            <Layers size={24} className="text-[#2B788B]" />
            <span>Chương trình Tin học THCS (Lớp 6 – 9)</span>
          </h1>
          <p className="text-sm text-[#58656E] mt-1">
            Bám sát SGK Kết nối tri thức với cuộc sống (GDPT 2018) — chọn khối lớp từ Lớp 6 đến Lớp 9 để xem lộ trình bài giảng, ghi chú cá nhân và bài kiểm tra tương ứng.
          </p>
        </div>

        {(profile.role === 'teacher' || profile.role === 'admin') && (
          <Link
            href="/teacher/subjects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold shadow-xs transition-colors"
          >
            <span>+ Quản lý Môn & Bài học</span>
          </Link>
        )}
      </div>

      {/* Bộ lọc */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E6E8EA] rounded-2xl p-4">
        {profile.role === 'student' ? (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#EEF6F8] text-[#205E6E] text-xs font-extrabold">
            <span>
              {studentGrade
                ? `Lớp ${profile.className} • ${studentGrade}`
                : 'Vui lòng chọn lớp để xem môn học'}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {grades.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGrade(g)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  selectedGrade === g
                    ? 'bg-[#2B788B] text-white'
                    : 'bg-[#EEF4F6] text-[#4B5563] hover:bg-[#C3DCE3]/50'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        )}

        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#58656E]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo khối lớp, tên khóa học hoặc mã..."
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-xs text-[#111827] focus:outline-none focus:border-[#2B788B]"
          />
        </div>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="card-soft p-10 text-center text-sm text-[#58656E]">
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
                className="card-soft hover:border-[#2B788B]/60 p-5 hover:shadow-[0_8px_22px_rgba(28,25,23,0.06)] transition-[border-color,box-shadow] flex flex-col justify-between gap-4"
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
                      <span className="text-xs font-semibold text-[#58656E]">{subj.grade}</span>
                    </div>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#111827]">{subj.title}</h2>
                  <p className="text-xs text-[#58656E] mt-1.5 leading-relaxed line-clamp-2">
                    {subj.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#F1F2F3]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#58656E]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <BookOpen size={14} className="text-[#2B788B]" />
                      {subjLessons.length} bài học
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <ClipboardCheck size={14} className="text-[#639B6D]" />
                      {subjQuizzes.length} đề kiểm tra
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-[#58656E] inline-flex items-center gap-1 tabular-nums">
                        <CheckCircle2 size={12} className="text-[#2B788B]" />
                        Đã xong {doneCount}/{subjLessons.length}
                      </span>
                      <span className="text-[#205E6E] tabular-nums">{pct}%</span>
                    </div>
                    <AnimatedProgressBar percent={pct} color={subj.color} />
                  </div>

                  <Link
                    href={`/subjects/${subj.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#EEF4F6] hover:bg-[#2B788B] text-[#111827] hover:text-white text-xs font-extrabold transition-colors"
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
