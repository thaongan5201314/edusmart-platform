'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ClipboardCheck, Edit3, Eye, Plus, Trash2 } from 'lucide-react';
import { useEdu } from '@/lib/store';
import type { OptionKey, Quiz, QuizQuestion } from '@/types/edu';

type DraftQuestion = Omit<QuizQuestion, 'id' | 'quizId'>;

const emptyQuestion = (orderIndex: number): DraftQuestion => ({
  questionText: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  correctOption: 'A',
  explanation: '',
  orderIndex,
});

export default function TeacherQuizzesPage() {
  const { profile, subjects, lessons, quizzes, createQuiz, updateQuiz, deleteQuiz } = useEdu();
  const canManageQuiz = (q: Quiz) =>
    profile.role === 'admin' || !q.teacherId || q.teacherId === profile.id;

  const [editingQuizId, setEditingQuizId] = useState<string | null>(null);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? '');
  const [lessonId, setLessonId] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(15);
  const [passScore, setPassScore] = useState(70);
  const [isPublished, setIsPublished] = useState(true);
  const [questions, setQuestions] = useState<DraftQuestion[]>([emptyQuestion(1)]);
  const [notice, setNotice] = useState('');

  const subjectLessons = useMemo(
    () => lessons.filter((l) => l.subjectId === subjectId),
    [lessons, subjectId]
  );

  const resetForm = () => {
    setEditingQuizId(null);
    setSubjectId(subjects[0]?.id ?? '');
    setLessonId('');
    setTitle('');
    setDescription('');
    setTimeLimitMinutes(15);
    setPassScore(70);
    setIsPublished(true);
    setQuestions([emptyQuestion(1)]);
  };

  const startEditQuiz = (q: Quiz) => {
    setEditingQuizId(q.id);
    setSubjectId(q.subjectId);
    setLessonId(q.lessonId ?? '');
    setTitle(q.title);
    setDescription(q.description);
    setTimeLimitMinutes(q.timeLimitMinutes);
    setPassScore(q.passScore);
    setIsPublished(q.isPublished);
    setQuestions(
      q.questions.length > 0
        ? q.questions.map((item, idx) => ({
            questionText: item.questionText,
            optionA: item.optionA,
            optionB: item.optionB,
            optionC: item.optionC,
            optionD: item.optionD,
            correctOption: item.correctOption,
            explanation: item.explanation,
            orderIndex: idx + 1,
          }))
        : [emptyQuestion(1)]
    );
  };

  const updateQuestionField = <K extends keyof DraftQuestion>(
    index: number,
    field: K,
    value: DraftQuestion[K]
  ) => {
    setQuestions((prev) =>
      prev.map((q, idx) => (idx === index ? { ...q, [field]: value } : q))
    );
  };

  const handleSaveQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subjectId) return;

    const validQuestions = questions
      .filter((q) => q.questionText.trim() && q.optionA.trim() && q.optionB.trim())
      .map((q, idx) => ({ ...q, orderIndex: idx + 1 }));

    const payload = {
      subjectId,
      lessonId: lessonId || null,
      title: title.trim(),
      description: description.trim(),
      timeLimitMinutes: Number(timeLimitMinutes) || 15,
      passScore: Number(passScore) || 70,
      isPublished,
    };

    if (editingQuizId) {
      await updateQuiz(editingQuizId, payload, validQuestions);
      setNotice('Đã cập nhật đề kiểm tra!');
    } else {
      await createQuiz(payload, validQuestions);
      setNotice('Đã tạo đề kiểm tra mới!');
    }

    resetForm();
    setTimeout(() => setNotice(''), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] flex items-center gap-2.5 tracking-[-0.02em]">
            <ClipboardCheck size={24} className="text-[#2B788B]" />
            <span>Ngân hàng Đề kiểm tra</span>
          </h1>
          <p className="text-sm text-[#58656E] mt-1">
            Tạo đề kiểm tra gắn với bất kỳ môn học nào, thêm câu hỏi trắc nghiệm và giải thích đáp án.
          </p>
        </div>
        <Link
          href="/teacher"
          className="px-4 py-2 rounded-xl bg-white border border-[#E6E8EA] text-xs font-bold text-[#111827] hover:bg-[#EEF4F6] transition-colors"
        >
          ← Về Tổng quan GV
        </Link>
      </div>

      {notice && (
        <div className="rounded-xl bg-[#EEF6F8] border border-[#C3DCE3] px-4 py-3 text-xs font-bold text-[#205E6E]">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Form tạo / sửa đề */}
        <form
          onSubmit={(e) => void handleSaveQuiz(e)}
          className="xl:col-span-7 card-soft p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#111827]">
              {editingQuizId ? 'Chỉnh sửa Đề kiểm tra' : 'Tạo Đề kiểm tra mới'}
            </h2>
            {editingQuizId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-bold text-[#58656E] hover:text-[#111827] cursor-pointer"
              >
                Hủy sửa
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">Môn học *</label>
              <select
                required
                value={subjectId}
                onChange={(e) => {
                  setSubjectId(e.target.value);
                  setLessonId('');
                }}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">
                Gắn với bài học (tùy chọn)
              </label>
              <select
                value={lessonId}
                onChange={(e) => setLessonId(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              >
                <option value="">-- Kiểm tra chung cả môn --</option>
                {subjectLessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#58656E] mb-1">Tên đề kiểm tra *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Kiểm tra 15 phút Chương 1"
              className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">Thời gian (phút)</label>
              <input
                type="number"
                min={1}
                value={timeLimitMinutes}
                onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">Điểm đạt (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={passScore}
                onChange={(e) => setPassScore(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                <span>Xuất bản</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#58656E] mb-1">Mô tả ngắn</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ghi chú phạm vi kiến thức..."
              className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
            />
          </div>

          {/* Danh sách câu hỏi */}
          <div className="pt-2 border-t border-[#F1F2F3] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#111827]">
                Câu hỏi trắc nghiệm ({questions.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  setQuestions((prev) => [...prev, emptyQuestion(prev.length + 1)])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EEF6F8] hover:bg-[#C3DCE3] text-[#205E6E] text-xs font-bold cursor-pointer transition-colors"
              >
                <Plus size={14} />
                <span>Thêm câu hỏi</span>
              </button>
            </div>

            {questions.map((q, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#F6F5F4] border border-[#E6E8EA] p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#2B788B]">Câu {idx + 1}</span>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setQuestions((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Xóa câu này
                    </button>
                  )}
                </div>

                <input
                  required
                  value={q.questionText}
                  onChange={(e) => updateQuestionField(idx, 'questionText', e.target.value)}
                  placeholder="Nội dung câu hỏi..."
                  className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-white text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    required
                    value={q.optionA}
                    onChange={(e) => updateQuestionField(idx, 'optionA', e.target.value)}
                    placeholder="Đáp án A *"
                    className="h-9 px-3 rounded-lg border border-[#E6E8EA] bg-white text-xs text-[#111827] focus:outline-none focus:border-[#2B788B]"
                  />
                  <input
                    required
                    value={q.optionB}
                    onChange={(e) => updateQuestionField(idx, 'optionB', e.target.value)}
                    placeholder="Đáp án B *"
                    className="h-9 px-3 rounded-lg border border-[#E6E8EA] bg-white text-xs text-[#111827] focus:outline-none focus:border-[#2B788B]"
                  />
                  <input
                    value={q.optionC}
                    onChange={(e) => updateQuestionField(idx, 'optionC', e.target.value)}
                    placeholder="Đáp án C"
                    className="h-9 px-3 rounded-lg border border-[#E6E8EA] bg-white text-xs text-[#111827] focus:outline-none focus:border-[#2B788B]"
                  />
                  <input
                    value={q.optionD}
                    onChange={(e) => updateQuestionField(idx, 'optionD', e.target.value)}
                    placeholder="Đáp án D"
                    className="h-9 px-3 rounded-lg border border-[#E6E8EA] bg-white text-xs text-[#111827] focus:outline-none focus:border-[#2B788B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-[#58656E] mb-1">
                      Đáp án đúng
                    </label>
                    <select
                      value={q.correctOption}
                      onChange={(e) =>
                        updateQuestionField(idx, 'correctOption', e.target.value as OptionKey)
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-[#E6E8EA] bg-white text-xs font-bold text-[#111827]"
                    >
                      <option value="A">Đáp án A</option>
                      <option value="B">Đáp án B</option>
                      <option value="C">Đáp án C</option>
                      <option value="D">Đáp án D</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-[#58656E] mb-1">
                      Giải thích đáp án
                    </label>
                    <input
                      value={q.explanation}
                      onChange={(e) => updateQuestionField(idx, 'explanation', e.target.value)}
                      placeholder="Giải thích ngắn khi học sinh xem kết quả..."
                      className="w-full h-9 px-3 rounded-lg border border-[#E6E8EA] bg-white text-xs text-[#111827]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-sm font-extrabold cursor-pointer transition-colors"
          >
            {editingQuizId ? 'Lưu cập nhật đề kiểm tra' : 'Tạo đề kiểm tra'}
          </button>
        </form>

        {/* Danh sách đề hiện có */}
        <section className="xl:col-span-5 space-y-3">
          <div className="card-soft p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#111827]">
              Danh sách Đề kiểm tra ({quizzes.length})
            </h2>
            {quizzes.map((q) => {
              const subj = subjects.find((s) => s.id === q.subjectId);
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-[#F1F2F3] hover:border-[#C3DCE3] space-y-2 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-[#2B788B]">
                        {subj?.title ?? 'Môn học'}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#111827]">{q.title}</h3>
                      <p className="text-xs text-[#58656E] mt-0.5 tabular-nums">
                        {q.questions.length} câu • {q.timeLimitMinutes} phút • Đạt ≥ {q.passScore}%
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Link
                        href={`/quizzes/${q.id}`}
                        className="p-1.5 rounded-lg hover:bg-[#EEF4F6] text-[#111827]"
                        title="Làm thử đề"
                      >
                        <Eye size={14} />
                      </Link>
                      {canManageQuiz(q) ? (
                        <>
                          <button
                            type="button"
                            onClick={() => startEditQuiz(q)}
                            className="p-1.5 rounded-lg hover:bg-[#EEF6F8] text-[#2B788B] cursor-pointer"
                            title="Sửa đề"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteQuiz(q.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                            title="Xóa đề"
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
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
