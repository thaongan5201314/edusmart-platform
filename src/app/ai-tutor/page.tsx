'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Bot, Send, Sparkles } from 'lucide-react';
import { useEdu } from '@/lib/store';
import { MarkdownContent } from '@/components/common/MarkdownContent';
import type { ChatMessage } from '@/types/edu';

const QUICK_PROMPTS = [
  'Tóm tắt trọng tâm bài học này giúp mình',
  'Đặt 2 câu hỏi ôn tập nhanh cho bài này',
  'Giải thích khái niệm khó nhất bằng ví dụ dễ hiểu',
];

function AiTutorInner() {
  const searchParams = useSearchParams();
  const { subjects, lessons } = useEdu();

  const initialSubjectId = searchParams.get('subjectId') ?? subjects[0]?.id ?? '';
  const initialLessonId = searchParams.get('lessonId') ?? '';

  const [subjectId, setSubjectId] = useState(initialSubjectId);
  const [lessonId, setLessonId] = useState(initialLessonId);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const subjectLessons = useMemo(
    () => lessons.filter((l) => l.subjectId === subjectId),
    [lessons, subjectId]
  );

  useEffect(() => {
    if (!subjectId && subjects[0]?.id) {
      setSubjectId(subjects[0].id);
    }
  }, [subjectId, subjects]);

  useEffect(() => {
    if (lessonId && !subjectLessons.some((l) => l.id === lessonId)) {
      setLessonId(subjectLessons[0]?.id ?? '');
    }
  }, [lessonId, subjectLessons]);

  const currentSubject = subjects.find((s) => s.id === subjectId);
  const currentLesson = lessons.find((l) => l.id === lessonId) ?? subjectLessons[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Chào bạn! Mình là **VinaBot**. Hãy chọn môn học và bài giảng ở thanh trên rồi đặt câu hỏi — mình sẽ giải thích từng bước giúp bạn hiểu sâu hơn!',
      timestamp: new Date().toISOString(),
    },
  ]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-6).map((m) => ({ sender: m.sender, text: m.text })),
          subjectTitle: currentSubject?.title ?? '',
          lessonTitle: currentLesson?.title ?? '',
          lessonContent: currentLesson?.content ?? '',
        }),
      });

      const data = (await res.json()) as { reply?: string; mode?: 'gemini' | 'fallback' };
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: data.reply ?? 'Xin lỗi, hiện chưa thể phản hồi. Bạn thử lại nhé.',
        mode: data.mode,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-err-${Date.now()}`,
          sender: 'bot',
          text: 'Lỗi kết nối tới `/api/ai-tutor`. Vui lòng thử lại.',
          mode: 'fallback',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#102A2A] flex items-center gap-2.5 tracking-[-0.02em]">
            <Bot size={24} className="text-[#0D9488]" />
            <span>Trợ lý Học tập VinaBot</span>
          </h1>
          <p className="text-sm text-[#4B6565] mt-1">
            Hỏi đáp theo đúng ngữ cảnh môn học và bài giảng (hỗ trợ Gemini Free Tier + chế độ dự phòng nội bộ).
          </p>
        </div>
      </div>

      {/* Bộ chọn ngữ cảnh môn & bài */}
      <div className="rounded-2xl bg-white border border-[#D8E7E4] p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#4B6565] mb-1.5">Môn học ngữ cảnh</label>
          <select
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              setLessonId('');
            }}
            className="w-full h-10 px-3 rounded-xl border border-[#D8E7E4] bg-[#F6FAF9] text-sm font-semibold text-[#102A2A] focus:outline-none focus:border-[#0D9488]"
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} ({s.grade})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#4B6565] mb-1.5">Bài học ngữ cảnh</label>
          <select
            value={currentLesson?.id ?? ''}
            onChange={(e) => setLessonId(e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#D8E7E4] bg-[#F6FAF9] text-sm font-semibold text-[#102A2A] focus:outline-none focus:border-[#0D9488]"
          >
            {subjectLessons.length === 0 ? (
              <option value="">Chưa có bài học trong môn này</option>
            ) : (
              subjectLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Khung chat */}
      <div className="rounded-2xl bg-white border border-[#D8E7E4] overflow-hidden flex flex-col min-h-[460px] max-h-[640px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                  m.sender === 'user'
                    ? 'bg-[#0D9488] text-white'
                    : 'bg-[#F6FAF9] border border-[#D8E7E4] text-[#102A2A]'
                }`}
              >
                {m.sender === 'bot' ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E]">
                      <Sparkles size={12} />
                      <span>
                        VinaBot{' '}
                        {m.mode === 'gemini'
                          ? '• Gemini AI'
                          : m.mode === 'fallback'
                          ? '• Gia sư nội bộ'
                          : ''}
                      </span>
                    </div>
                    <MarkdownContent content={m.text} />
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{m.text}</p>
                )}
              </div>
            </div>
          ))}
          {sending && (
            <div className="text-xs font-semibold text-[#4B6565]">VinaBot đang suy nghĩ...</div>
          )}
        </div>

        <div className="border-t border-[#EDF5F3] p-4 bg-[#F6FAF9] space-y-3">
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => void sendQuestion(qp)}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-[#E6F7F5] border border-[#D8E7E4] text-xs font-semibold text-[#102A2A] transition-colors cursor-pointer"
              >
                {qp}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi về bài học..."
              className="flex-1 h-11 px-4 rounded-xl border border-[#D8E7E4] bg-white text-sm text-[#102A2A] focus:outline-none focus:border-[#0D9488]"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="px-5 h-11 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Send size={15} />
              <span>Gửi</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function AiTutorPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl bg-white border border-[#D8E7E4] p-8 text-sm text-[#4B6565]">
          Đang tải Trợ lý VinaBot...
        </div>
      }
    >
      <AiTutorInner />
    </Suspense>
  );
}
