'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Edit3, Eye, Layers, Plus, Trash2 } from 'lucide-react';
import { useEdu } from '@/lib/store';
import type { Lesson, LessonStage, Subject } from '@/types/edu';

const COLOR_PRESETS = ['#2B788B', '#639B6D', '#49BBBD', '#2563EB', '#C44D34', '#0891B2'];
const THCS_GRADES = ['Khối 6', 'Khối 7', 'Khối 8', 'Khối 9'];

export default function TeacherSubjectsPage() {
  const {
    profile,
    subjects,
    lessons,
    createSubject,
    updateSubject,
    deleteSubject,
    createLesson,
    updateLesson,
    deleteLesson,
  } = useEdu();

  const canManageSubject = (s: Subject) =>
    profile.role === 'admin' || !s.teacherId || s.teacherId === profile.id;

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id ?? '');

  // Form Môn học
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [subjTitle, setSubjTitle] = useState('');
  const [subjCode, setSubjCode] = useState('');
  const [subjGrade, setSubjGrade] = useState('Khối 8');
  const [subjDesc, setSubjDesc] = useState('');
  const [subjColor, setSubjColor] = useState('#2B788B');
  const [subjPublished, setSubjPublished] = useState(true);

  // Form Bài học
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonDesc, setLessonDesc] = useState('');
  const [lessonStage, setLessonStage] = useState<LessonStage>('before');
  const [lessonVideo, setLessonVideo] = useState('');
  const [lessonDuration, setLessonDuration] = useState('15 phút');
  const [lessonOrder, setLessonOrder] = useState(1);
  const [lessonContent, setLessonContent] = useState('');
  const [lessonPublished, setLessonPublished] = useState(true);

  const activeSubject = useMemo(
    () => subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0] ?? null,
    [subjects, selectedSubjectId]
  );

  const subjectLessons = useMemo(() => {
    if (!activeSubject) return [];
    return lessons
      .filter((l) => l.subjectId === activeSubject.id)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }, [lessons, activeSubject]);

  const resetSubjectForm = () => {
    setEditingSubjectId(null);
    setSubjTitle('');
    setSubjCode('');
    setSubjGrade('Khối 8');
    setSubjDesc('');
    setSubjColor('#2B788B');
    setSubjPublished(true);
  };

  const handleSaveSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjTitle.trim()) return;
    if (editingSubjectId) {
      await updateSubject(editingSubjectId, {
        title: subjTitle.trim(),
        code: subjCode.trim().toUpperCase(),
        grade: subjGrade.trim() || 'Khối 8',
        description: subjDesc.trim(),
        color: subjColor,
        isPublished: subjPublished,
      });
    } else {
      const created = await createSubject({
        title: subjTitle.trim(),
        code: subjCode.trim().toUpperCase(),
        grade: subjGrade.trim() || 'Khối 8',
        description: subjDesc.trim(),
        color: subjColor,
        isPublished: subjPublished,
      });
      setSelectedSubjectId(created.id);
    }
    resetSubjectForm();
  };

  const startEditSubject = (s: Subject) => {
    setEditingSubjectId(s.id);
    setSubjTitle(s.title);
    setSubjCode(s.code);
    setSubjGrade(s.grade);
    setSubjDesc(s.description);
    setSubjColor(s.color);
    setSubjPublished(s.isPublished);
  };

  const resetLessonForm = () => {
    setEditingLessonId(null);
    setLessonTitle('');
    setLessonDesc('');
    setLessonStage('before');
    setLessonVideo('');
    setLessonDuration('15 phút');
    setLessonOrder(subjectLessons.length + 1);
    setLessonContent('');
    setLessonPublished(true);
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSubject || !lessonTitle.trim()) return;

    if (editingLessonId) {
      await updateLesson(editingLessonId, {
        subjectId: activeSubject.id,
        title: lessonTitle.trim(),
        description: lessonDesc.trim(),
        stage: lessonStage,
        videoUrl: lessonVideo.trim(),
        duration: lessonDuration.trim() || '15 phút',
        orderIndex: Number(lessonOrder) || 1,
        content: lessonContent,
        isPublished: lessonPublished,
      });
    } else {
      await createLesson({
        subjectId: activeSubject.id,
        title: lessonTitle.trim(),
        description: lessonDesc.trim(),
        stage: lessonStage,
        videoUrl: lessonVideo.trim(),
        duration: lessonDuration.trim() || '15 phút',
        orderIndex: Number(lessonOrder) || subjectLessons.length + 1,
        content: lessonContent,
        isPublished: lessonPublished,
      });
    }
    resetLessonForm();
  };

  const startEditLesson = (l: Lesson) => {
    setEditingLessonId(l.id);
    setLessonTitle(l.title);
    setLessonDesc(l.description);
    setLessonStage(l.stage);
    setLessonVideo(l.videoUrl);
    setLessonDuration(l.duration);
    setLessonOrder(l.orderIndex);
    setLessonContent(l.content);
    setLessonPublished(l.isPublished);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] flex items-center gap-2.5 tracking-[-0.02em]">
            <Layers size={24} className="text-[#2B788B]" />
            <span>Quản lý Môn học & Bài giảng</span>
          </h1>
          <p className="text-sm text-[#58656E] mt-1">
            Tạo mới hoặc chỉnh sửa môn học bất kỳ, sau đó thêm bài giảng theo từng chặng học tập.
          </p>
        </div>
        <Link
          href="/teacher"
          className="px-4 py-2 rounded-xl bg-white border border-[#E6E8EA] text-xs font-bold text-[#111827] hover:bg-[#EEF4F6] transition-colors"
        >
          ← Về Tổng quan GV
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Cột trái: Danh sách + Form Môn học */}
        <section className="xl:col-span-5 space-y-5">
          <form
            onSubmit={(e) => void handleSaveSubject(e)}
            className="card-soft p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#111827]">
                {editingSubjectId ? 'Chỉnh sửa Môn học' : 'Tạo Môn học mới'}
              </h2>
              {editingSubjectId && (
                <button
                  type="button"
                  onClick={resetSubjectForm}
                  className="text-xs font-bold text-[#58656E] hover:text-[#111827] cursor-pointer"
                >
                  Hủy sửa
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#58656E] mb-1">Tên môn học *</label>
                <input
                  required
                  value={subjTitle}
                  onChange={(e) => setSubjTitle(e.target.value)}
                  placeholder="VD: Tin học 6"
                  className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#58656E] mb-1">Mã môn</label>
                <input
                  value={subjCode}
                  onChange={(e) => setSubjCode(e.target.value)}
                  placeholder="VD: TIN6"
                  className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#58656E] mb-1">Khối lớp THCS</label>
                <select
                  value={THCS_GRADES.includes(subjGrade) ? subjGrade : 'Khối 8'}
                  onChange={(e) => setSubjGrade(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                >
                  {THCS_GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#58656E] mb-1">Màu thẻ môn</label>
                <div className="flex items-center gap-2 h-10">
                  {COLOR_PRESETS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSubjColor(c)}
                      className={`w-6 h-6 rounded-full cursor-pointer border-2 ${
                        subjColor === c ? 'border-[#111827] scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">Mô tả ngắn</label>
              <textarea
                rows={2}
                value={subjDesc}
                onChange={(e) => setSubjDesc(e.target.value)}
                placeholder="Mục tiêu và nội dung chính của môn học..."
                className="w-full p-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] cursor-pointer">
              <input
                type="checkbox"
                checked={subjPublished}
                onChange={(e) => setSubjPublished(e.target.checked)}
              />
              <span>Hiển thị công khai cho học sinh</span>
            </label>

            <button
              type="submit"
              className="w-full h-10 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus size={15} />
              <span>{editingSubjectId ? 'Lưu cập nhật môn học' : 'Thêm môn học'}</span>
            </button>
          </form>

          {/* Danh sách môn hiện có */}
          <div className="card-soft p-4 space-y-2.5">
            <h3 className="text-sm font-extrabold text-[#111827] px-1">
              Danh sách Môn học ({subjects.length})
            </h3>
            {subjects.map((s) => {
              const isSelected = activeSubject?.id === s.id;
              const count = lessons.filter((l) => l.subjectId === s.id).length;
              return (
                <div
                  key={s.id}
                  onClick={() => setSelectedSubjectId(s.id)}
                  className={`p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#EEF6F8] border-[#2B788B]'
                      : 'bg-white border-[#F1F2F3] hover:border-[#C3DCE3]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="text-sm font-extrabold text-[#111827] truncate">
                        {s.title}
                      </span>
                      <span className="text-[11px] text-[#58656E] tabular-nums">({count} bài)</span>
                    </div>
                    <div className="text-[11px] text-[#58656E] mt-0.5">{s.grade}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {canManageSubject(s) ? (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            startEditSubject(s);
                          }}
                          className="p-1.5 rounded-lg hover:bg-white text-[#2B788B] cursor-pointer"
                          title="Sửa môn học"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void deleteSubject(s.id);
                          }}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                          title="Xóa môn học"
                        >
                          <Trash2 size={14} />
                        </button>
                      </>
                    ) : (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        GV khác
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cột phải: Quản lý Bài học của môn đang chọn */}
        <section className="xl:col-span-7 space-y-5">
          {activeSubject ? (
            <>
              <form
                onSubmit={(e) => void handleSaveLesson(e)}
                className="card-soft p-5 space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
                    <BookOpen size={18} className="text-[#2B788B]" />
                    <span>
                      {editingLessonId ? 'Sửa bài giảng' : 'Thêm bài giảng vào'}:{' '}
                      <span className="text-[#2B788B]">{activeSubject.title}</span>
                    </span>
                  </h2>
                  {editingLessonId && (
                    <button
                      type="button"
                      onClick={resetLessonForm}
                      className="text-xs font-bold text-[#58656E] hover:text-[#111827] cursor-pointer"
                    >
                      Hủy sửa
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#58656E] mb-1">
                      Tiêu đề bài giảng *
                    </label>
                    <input
                      required
                      value={lessonTitle}
                      onChange={(e) => setLessonTitle(e.target.value)}
                      placeholder="VD: Bài 1: Chuyển động cơ học"
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#58656E] mb-1">Chặng học</label>
                    <select
                      value={lessonStage}
                      onChange={(e) => setLessonStage(e.target.value as LessonStage)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                    >
                      <option value="before">Học trước ở nhà</option>
                      <option value="class">Thực hành trên lớp</option>
                      <option value="practice">Luyện tập</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#58656E] mb-1">
                      Link Video (YouTube / Google Drive - tùy chọn)
                    </label>
                    <input
                      value={lessonVideo}
                      onChange={(e) => setLessonVideo(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-[#58656E] mb-1">Thời lượng</label>
                      <input
                        value={lessonDuration}
                        onChange={(e) => setLessonDuration(e.target.value)}
                        className="w-full h-10 px-2.5 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#58656E] mb-1">Thứ tự</label>
                      <input
                        type="number"
                        min={1}
                        value={lessonOrder}
                        onChange={(e) => setLessonOrder(Number(e.target.value))}
                        className="w-full h-10 px-2.5 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#58656E] mb-1">Mô tả ngắn</label>
                  <input
                    value={lessonDesc}
                    onChange={(e) => setLessonDesc(e.target.value)}
                    placeholder="Tóm tắt mục tiêu bài học..."
                    className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#58656E] mb-1">
                    Nội dung chi tiết (hỗ trợ Markdown: ## Tiêu đề, - Gạch đầu dòng, **in đậm**)
                  </label>
                  <textarea
                    rows={5}
                    value={lessonContent}
                    onChange={(e) => setLessonContent(e.target.value)}
                    placeholder="## Kiến thức trọng tâm&#10;- Ý 1...&#10;- Ý 2..."
                    className="w-full p-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={lessonPublished}
                      onChange={(e) => setLessonPublished(e.target.checked)}
                    />
                    <span>Xuất bản bài học</span>
                  </label>

                  <button
                    type="submit"
                    className="px-5 h-10 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus size={15} />
                    <span>{editingLessonId ? 'Cập nhật bài giảng' : 'Thêm bài giảng'}</span>
                  </button>
                </div>
              </form>

              <div className="card-soft p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#111827]">
                  Bài giảng trong {activeSubject.title} ({subjectLessons.length})
                </h3>
                {subjectLessons.length === 0 ? (
                  <p className="text-xs text-[#58656E]">Chưa có bài giảng nào trong môn này.</p>
                ) : (
                  <div className="divide-y divide-[#F1F2F3]">
                    {subjectLessons.map((l) => (
                      <div
                        key={l.id}
                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#2B788B] tabular-nums">#{l.orderIndex}</span>
                            <span className="text-sm font-bold text-[#111827] truncate">
                              {l.title}
                            </span>
                          </div>
                          <div className="text-xs text-[#58656E] mt-0.5">
                            {l.stage === 'before'
                              ? 'Học trước'
                              : l.stage === 'class'
                              ? 'Trên lớp'
                              : 'Luyện tập'}{' '}
                            • {l.duration}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <Link
                            href={`/lessons/${l.id}`}
                            className="p-2 rounded-lg hover:bg-[#EEF4F6] text-[#111827]"
                            title="Xem bài học"
                          >
                            <Eye size={15} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => startEditLesson(l)}
                            className="p-2 rounded-lg hover:bg-[#EEF6F8] text-[#2B788B] cursor-pointer"
                            title="Sửa bài học"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteLesson(l.id)}
                            className="p-2 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                            title="Xóa bài học"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="card-soft p-8 text-sm text-[#58656E]">
              Hãy tạo một môn học ở cột bên trái để bắt đầu thêm bài giảng.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
