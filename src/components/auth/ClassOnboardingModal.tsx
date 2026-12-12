'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, CheckCircle2, KeyRound, X } from 'lucide-react';
import { useEdu } from '@/lib/store';

interface Props {
  open: boolean;
  required?: boolean;
  onClose?: () => void;
}

function normalizeCode(raw: string): string {
  return raw.trim().replace(/\s+/g, '').toUpperCase();
}

export function ClassOnboardingModal({ open, required = false, onClose }: Props) {
  const { classes, joinClassByCode } = useEdu();
  const [classCode, setClassCode] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const activeClasses = useMemo(() => classes.filter((c) => c.isActive), [classes]);

  useEffect(() => {
    if (open) {
      setErrorMsg('');
      setClassCode('');
    }
  }, [open]);

  const matchedByCode = useMemo(() => {
    const norm = normalizeCode(classCode);
    if (!norm) return null;
    return activeClasses.find((c) => normalizeCode(c.joinCode) === norm) ?? null;
  }, [activeClasses, classCode]);

  if (!open || typeof document === 'undefined') return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSaving(true);
    try {
      await joinClassByCode(classCode);
      onClose?.();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể tham gia lớp học.');
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="class-onboarding-title"
        className="w-full max-w-md rounded-3xl bg-white border border-[#E6E8EA] shadow-xl p-6 sm:p-7 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-[#EEF6F8] text-[#2B788B] flex items-center justify-center shrink-0">
              <KeyRound size={20} />
            </span>
            <div>
              <h2 id="class-onboarding-title" className="text-lg font-extrabold text-[#111827]">
                {required ? 'Nhập mã lớp học của em' : 'Tham gia / Đổi lớp bằng mã'}
              </h2>
              <p className="text-xs text-[#58656E] mt-0.5">
                Nhập đúng mã lớp do giáo viên cung cấp để tham gia lớp học.
              </p>
            </div>
          </div>

          {!required && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng hộp thoại nhập mã lớp"
              className="p-2 rounded-xl text-[#58656E] hover:bg-[#F6F5F4] hover:text-[#111827] cursor-pointer"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#58656E]">
              Mã lớp học
              <input
                type="text"
                required
                autoFocus
                value={classCode}
                onChange={(e) => setClassCode(e.target.value)}
                placeholder="Nhập mã lớp do giáo viên gửi (vd: 6A2026)"
                className="mt-1.5 w-full h-11 px-4 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm font-mono uppercase tracking-wider text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </label>

            {classCode.trim() && (
              matchedByCode ? (
                <div className="rounded-xl bg-[#EBF5ED] border border-[#C6E6CC] px-3 py-2 text-xs font-semibold text-[#285932] flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="shrink-0" />
                  <span>
                    Tìm thấy: Lớp {matchedByCode.name} • {matchedByCode.grade}
                  </span>
                </div>
              ) : (
                <div className="rounded-xl bg-[#FEF3C7]/70 border border-[#FDE68A] px-3 py-2 text-xs font-medium text-[#92400E] flex items-center gap-1.5">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>Không tìm thấy mã lớp này hoặc lớp đã tạm đóng.</span>
                </div>
              )
            )}
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {errorMsg}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-1">
            {!required && onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-[#E6E8EA] text-xs font-bold text-[#58656E] hover:bg-[#F6F5F4] cursor-pointer"
              >
                Hủy
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-full bg-[#2B788B] hover:bg-[#205E6E] disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer transition-colors"
            >
              {saving ? 'Đang tham gia...' : 'Tham gia lớp'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
