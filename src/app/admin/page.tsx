'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Eye,
  EyeOff,
  Lock,
  Megaphone,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Unlock,
  Users,
} from 'lucide-react';
import { useEdu } from '@/lib/store';
import type { Announcement, UserRole } from '@/types/edu';
import { AnimatedNumber, StaggerSection } from '@/components/common/MotionPrimitives';

type AdminTab = 'overview' | 'users' | 'content' | 'announcements';

export default function AdminPortalPage() {
  const {
    profile,
    allUsers,
    subjects,
    lessons,
    quizzes,
    attempts,
    announcements,
    updateUserRole,
    toggleUserActive,
    updateSubject,
    deleteSubject,
    updateQuiz,
    deleteQuiz,
    createAnnouncement,
    toggleAnnouncement,
    deleteAnnouncement,
  } = useEdu();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annLevel, setAnnLevel] = useState<Announcement['level']>('info');

  const userStats = useMemo(() => {
    const students = allUsers.filter((u) => u.role === 'student').length;
    const teachers = allUsers.filter((u) => u.role === 'teacher').length;
    const admins = allUsers.filter((u) => u.role === 'admin').length;
    return { total: allUsers.length, students, teachers, admins };
  }, [allUsers]);

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    return Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length);
  }, [attempts]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return allUsers.filter((u) => {
      const matchRole = roleFilter === 'all' || u.role === roleFilter;
      const matchSearch =
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.className.toLowerCase().includes(q);
      return matchRole && matchSearch;
    });
  }, [allUsers, userSearch, roleFilter]);

  if (profile.role !== 'admin') {
    return (
      <div className="card-soft p-8 max-w-xl mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[#EEF6F8] text-[#2B788B] flex items-center justify-center mx-auto">
          <ShieldCheck size={24} />
        </div>
        <h1 className="text-xl font-extrabold text-[#111827]">Khu vực dành riêng cho Quản trị viên</h1>
        <p className="text-sm text-[#58656E]">
          Tài khoản hiện tại đang có vai trò <strong>{profile.role}</strong>. Nếu đang dùng Demo Mode, bạn có thể chọn <strong>Demo: Admin</strong> ở thanh trên cùng để trải nghiệm.
        </p>
        <Link
          href={profile.role === 'teacher' ? '/teacher' : '/'}
          className="inline-flex items-center px-4 py-2.5 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-bold transition-colors"
        >
          Quay lại trang chính
        </Link>
      </div>
    );
  }

  const showSuccess = (msg: string) => {
    setErrorMsg('');
    setNotice(msg);
    setTimeout(() => setNotice(''), 2500);
  };

  const handleRoleChange = async (userId: string, nextRole: UserRole) => {
    try {
      await updateUserRole(userId, nextRole);
      showSuccess('Đã cập nhật vai trò tài khoản!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể đổi vai trò.');
    }
  };

  const handleToggleActive = async (userId: string, nextActive: boolean) => {
    try {
      await toggleUserActive(userId, nextActive);
      showSuccess(nextActive ? 'Đã mở khóa tài khoản!' : 'Đã tạm khóa tài khoản!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể thay đổi trạng thái tài khoản.');
    }
  };

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMessage.trim()) return;
    try {
      await createAnnouncement({
        title: annTitle.trim(),
        message: annMessage.trim(),
        level: annLevel,
        isActive: true,
      });
      setAnnTitle('');
      setAnnMessage('');
      setAnnLevel('info');
      showSuccess('Đã đăng thông báo chung!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể tạo thông báo.');
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: 'Tổng quan', icon: BarChart3 },
    { id: 'users', label: `Tài khoản & Quyền (${allUsers.length})`, icon: Users },
    { id: 'content', label: `Kiểm duyệt (${subjects.length + quizzes.length})`, icon: BookOpen },
    { id: 'announcements', label: `Thông báo (${announcements.length})`, icon: Megaphone },
  ];

  return (
    <StaggerSection className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] flex items-center gap-2.5 tracking-[-0.02em]">
            <ShieldCheck size={26} className="text-[#2B788B]" />
            <span>Trang Quản trị Hệ thống (Admin)</span>
          </h1>
          <p className="text-sm text-[#58656E] mt-1">
            Phân quyền tài khoản, kiểm duyệt môn học / đề thi toàn trường và quản lý thông báo chung.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 bg-white border border-[#E6E8EA] rounded-2xl p-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#2B788B] text-white shadow-xs'
                  : 'text-[#4B5563] hover:bg-[#EEF4F6]'
              }`}
            >
              <Icon size={15} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {notice && (
        <div className="rounded-xl bg-[#EEF6F8] border border-[#C3DCE3] px-4 py-3 text-xs font-bold text-[#205E6E]">
          {notice}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-bold text-rose-700">
          {errorMsg}
        </div>
      )}

      {/* TAB 1: TỔNG QUAN */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div data-stagger className="card-soft p-5">
              <div className="text-xs font-bold text-[#58656E]">Tổng tài khoản</div>
              <div className="text-2xl font-extrabold text-[#111827] mt-2">
                <AnimatedNumber value={userStats.total} />
              </div>
              <div className="text-[11px] text-[#58656E] mt-1 tabular-nums">
                {userStats.students} HS • {userStats.teachers} GV • {userStats.admins} Admin
              </div>
            </div>
            <div data-stagger className="card-soft p-5">
              <div className="text-xs font-bold text-[#58656E]">Môn học & Bài giảng</div>
              <div className="text-2xl font-extrabold text-[#111827] mt-2">
                <AnimatedNumber value={subjects.length} suffix=" môn" />
              </div>
              <div className="text-[11px] text-[#58656E] mt-1 tabular-nums">{lessons.length} bài giảng</div>
            </div>
            <div data-stagger className="card-soft p-5">
              <div className="text-xs font-bold text-[#58656E]">Ngân hàng Đề thi</div>
              <div className="text-2xl font-extrabold text-[#111827] mt-2">
                <AnimatedNumber value={quizzes.length} suffix=" đề" />
              </div>
              <div className="text-[11px] text-[#58656E] mt-1 tabular-nums">
                {quizzes.reduce((s, q) => s + q.questions.length, 0)} câu hỏi
              </div>
            </div>
            <div data-stagger className="card-soft p-5">
              <div className="text-xs font-bold text-[#58656E]">Lượt làm bài</div>
              <div className="text-2xl font-extrabold text-[#111827] mt-2">
                <AnimatedNumber value={attempts.length} />
              </div>
              <div className="text-[11px] text-[#58656E] mt-1 tabular-nums">Điểm TB toàn trường: {avgScore}/100</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className="text-left card-soft hover:border-[#2B788B] p-5 transition-colors cursor-pointer"
            >
              <div className="text-sm font-extrabold text-[#111827]">1. Cấp quyền Giáo viên</div>
              <p className="text-xs text-[#58656E] mt-1">
                Nâng tài khoản Google/Email mới đăng ký từ Học sinh lên Giáo viên chỉ với 1 cú chọn.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('content')}
              className="text-left card-soft hover:border-[#2B788B] p-5 transition-colors cursor-pointer"
            >
              <div className="text-sm font-extrabold text-[#111827]">2. Kiểm duyệt nội dung</div>
              <p className="text-xs text-[#58656E] mt-1">
                Ẩn hoặc xóa các môn học, đề thi trùng lặp hoặc chưa đạt chuẩn trên toàn hệ thống.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('announcements')}
              className="text-left card-soft hover:border-[#2B788B] p-5 transition-colors cursor-pointer"
            >
              <div className="text-sm font-extrabold text-[#111827]">3. Đăng thông báo chung</div>
              <p className="text-xs text-[#58656E] mt-1">
                Ghim thông báo lịch thi hoặc hướng dẫn học tập lên đầu trang cho mọi người dùng.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: TÀI KHOẢN & PHÂN QUYỀN */}
      {activeTab === 'users' && (
        <div className="card-soft overflow-hidden">
          <div className="p-4 border-b border-[#F1F2F3] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(['all', 'student', 'teacher', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoleFilter(r)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    roleFilter === r
                      ? 'bg-[#2B788B] text-white'
                      : 'bg-[#EEF4F6] text-[#4B5563] hover:bg-[#C3DCE3]/50'
                  }`}
                >
                  {r === 'all'
                    ? 'Tất cả'
                    : r === 'student'
                    ? 'Học sinh'
                    : r === 'teacher'
                    ? 'Giáo viên'
                    : 'Admin'}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#58656E]" />
              <input
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Tìm tên, email, lớp..."
                className="w-full h-9 pl-9 pr-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-xs text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F6F5F4] text-xs font-bold text-[#58656E] border-b border-[#F1F2F3]">
                  <th className="py-3 px-4">Họ tên</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Lớp / Đơn vị</th>
                  <th className="py-3 px-4">Vai trò</th>
                  <th className="py-3 px-4">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F2F3]">
                {filteredUsers.map((u) => {
                  const isSelf = u.id === profile.id;
                  const active = u.isActive !== false;
                  return (
                    <tr key={u.id} className="hover:bg-[#F6F5F4]">
                      <td className="py-3 px-4 font-bold text-[#111827]">
                        {u.fullName}{' '}
                        {isSelf && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#EEF6F8] text-[#205E6E] ml-1">
                            Bạn
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#58656E]">{u.email}</td>
                      <td className="py-3 px-4 text-xs text-[#58656E]">{u.className}</td>
                      <td className="py-3 px-4">
                        <select
                          disabled={isSelf}
                          value={u.role}
                          onChange={(e) => void handleRoleChange(u.id, e.target.value as UserRole)}
                          className="h-8 px-2.5 rounded-lg border border-[#E6E8EA] bg-white text-xs font-bold text-[#111827] disabled:opacity-50"
                        >
                          <option value="student">Học sinh</option>
                          <option value="teacher">Giáo viên</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          disabled={isSelf}
                          onClick={() => void handleToggleActive(u.id, !active)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold disabled:opacity-40 cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#EEF6F8] text-[#205E6E] hover:bg-[#C3DCE3]'
                              : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                          }`}
                        >
                          {active ? <Unlock size={12} /> : <Lock size={12} />}
                          <span>{active ? 'Hoạt động' : 'Đã khóa'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: KIỂM DUYỆT NỘI DUNG */}
      {activeTab === 'content' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="card-soft p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
              <BookOpen size={18} className="text-[#2B788B]" />
              <span>Kiểm duyệt Môn học ({subjects.length})</span>
            </h2>
            <div className="divide-y divide-[#F1F2F3]">
              {subjects.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-extrabold text-[#111827]">{s.title}</div>
                    <div className="text-xs text-[#58656E]">
                      {s.code} • {s.grade} • {s.isPublished ? 'Đang hiện' : 'Đang ẩn'}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void updateSubject(s.id, { isPublished: !s.isPublished })}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EEF4F6] hover:bg-[#C3DCE3]/50 text-xs font-bold text-[#111827] cursor-pointer transition-colors"
                    >
                      {s.isPublished ? <EyeOff size={13} /> : <Eye size={13} />}
                      <span>{s.isPublished ? 'Ẩn' : 'Hiện'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteSubject(s.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                      title="Xóa môn học"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-soft p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
              <ClipboardCheck size={18} className="text-[#639B6D]" />
              <span>Kiểm duyệt Đề kiểm tra ({quizzes.length})</span>
            </h2>
            <div className="divide-y divide-[#F1F2F3]">
              {quizzes.map((q) => (
                <div key={q.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-extrabold text-[#111827]">{q.title}</div>
                    <div className="text-xs text-[#58656E] tabular-nums">
                      {q.questions.length} câu • {q.isPublished ? 'Đang mở' : 'Đang ẩn'}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void updateQuiz(q.id, { isPublished: !q.isPublished })}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EEF4F6] hover:bg-[#C3DCE3]/50 text-xs font-bold text-[#111827] cursor-pointer transition-colors"
                    >
                      {q.isPublished ? <EyeOff size={13} /> : <Eye size={13} />}
                      <span>{q.isPublished ? 'Ẩn' : 'Mở'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteQuiz(q.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                      title="Xóa đề kiểm tra"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: THÔNG BÁO CHUNG */}
      {activeTab === 'announcements' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <form
            onSubmit={(e) => void handleCreateAnnouncement(e)}
            className="xl:col-span-5 card-soft p-5 space-y-3.5"
          >
            <h2 className="text-base font-extrabold text-[#111827]">Đăng thông báo toàn trường</h2>
            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">Tiêu đề *</label>
              <input
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="VD: Lịch kiểm tra định kỳ tuần 12"
                className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">Mức độ</label>
              <select
                value={annLevel}
                onChange={(e) => setAnnLevel(e.target.value as Announcement['level'])}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827]"
              >
                <option value="info">Thông tin chung (Xanh biển)</option>
                <option value="success">Tin vui / Hoàn thành (Xanh lá)</option>
                <option value="warning">Lưu ý quan trọng (Hồng phấn)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#58656E] mb-1">Nội dung *</label>
              <textarea
                required
                rows={3}
                value={annMessage}
                onChange={(e) => setAnnMessage(e.target.value)}
                placeholder="Nội dung hiển thị ở đầu trang..."
                className="w-full p-3 rounded-xl border border-[#E6E8EA] bg-[#F6F5F4] text-sm text-[#111827] focus:outline-none focus:border-[#2B788B]"
              />
            </div>
            <button
              type="submit"
              className="w-full h-10 rounded-xl bg-[#2B788B] hover:bg-[#205E6E] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus size={15} />
              <span>Đăng thông báo</span>
            </button>
          </form>

          <div className="xl:col-span-7 card-soft p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#111827]">
              Danh sách Thông báo ({announcements.length})
            </h2>
            {announcements.length === 0 ? (
              <p className="text-xs text-[#58656E]">Chưa có thông báo nào.</p>
            ) : (
              <div className="divide-y divide-[#F1F2F3]">
                {announcements.map((a) => (
                  <div key={a.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-[#111827]">{a.title}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            a.isActive
                              ? 'bg-[#EEF6F8] text-[#205E6E]'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {a.isActive ? 'Đang ghim' : 'Đã tắt'}
                        </span>
                      </div>
                      <p className="text-xs text-[#58656E] mt-1">{a.message}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => void toggleAnnouncement(a.id, !a.isActive)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#EEF4F6] hover:bg-[#C3DCE3]/50 text-xs font-bold text-[#111827] cursor-pointer transition-colors"
                      >
                        {a.isActive ? 'Tắt' : 'Bật'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteAnnouncement(a.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                        title="Xóa thông báo"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </StaggerSection>
  );
}
