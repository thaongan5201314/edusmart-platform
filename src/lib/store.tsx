'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createBrowserSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { resolveStudentGrade } from '@/lib/gradeUtils';
import {
  DEMO_ADMIN_PROFILE,
  DEMO_STUDENT_PROFILE,
  DEMO_TEACHER_PROFILE,
  SEED_ANNOUNCEMENTS,
  SEED_ATTEMPTS,
  SEED_CLASSES,
  SEED_LESSONS,
  SEED_PROGRESS,
  SEED_QUIZZES,
  SEED_SUBJECTS,
  SEED_USERS,
} from '@/lib/seedData';
import type {
  Announcement,
  BadgeItem,
  Classroom,
  Lesson,
  LessonProgress,
  Quiz,
  QuizAttempt,
  QuizQuestion,
  Subject,
  UserProfile,
  UserRole,
} from '@/types/edu';

const STORAGE_KEYS = {
  ROLE: 'edusmart_hub_demo_role',
  CLASSES: 'edusmart_hub_classes',
  SUBJECTS: 'edusmart_hub_subjects',
  LESSONS: 'edusmart_hub_lessons',
  PROGRESS: 'edusmart_hub_progress',
  QUIZZES: 'edusmart_hub_quizzes',
  ATTEMPTS: 'edusmart_hub_attempts',
  USERS: 'edusmart_hub_users',
  ANNOUNCEMENTS: 'edusmart_hub_announcements',
  STUDENT_PROFILE: 'edusmart_hub_student_profile',
  TEACHER_PROFILE: 'edusmart_hub_teacher_profile',
  ADMIN_PROFILE: 'edusmart_hub_admin_profile',
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

export interface CreateSubjectInput {
  title: string;
  code: string;
  grade: string;
  description: string;
  color: string;
  isPublished: boolean;
}

export interface CreateLessonInput {
  subjectId: string;
  title: string;
  description: string;
  stage: Lesson['stage'];
  content: string;
  videoUrl: string;
  duration: string;
  orderIndex: number;
  isPublished: boolean;
}

export interface CreateQuizInput {
  subjectId: string;
  lessonId: string | null;
  title: string;
  description: string;
  timeLimitMinutes: number;
  passScore: number;
  isPublished: boolean;
}

export interface CreateAnnouncementInput {
  title: string;
  message: string;
  level: Announcement['level'];
  isActive: boolean;
}

export interface CreateClassInput {
  name: string;
  grade: string;
  joinCode?: string;
  school?: string;
  teacherId?: string | null;
}

export interface AdminCreateUserInput {
  fullName: string;
  email: string;
  password: string;
  role: 'student' | 'teacher';
  className: string;
}

function normalizeClassCode(raw: string): string {
  return raw.trim().replace(/\s+/g, '').toUpperCase();
}

function generateClassCode(name: string, existingCodes: string[]): string {
  const prefix = normalizeClassCode(name).replace(/[^A-Z0-9]/g, '') || 'LOP';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const used = new Set(existingCodes.map(normalizeClassCode));
  for (let i = 0; i < 20; i++) {
    let suffix = '';
    for (let j = 0; j < 4; j++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    const candidate = `${prefix}${suffix}`;
    if (!used.has(candidate)) return candidate;
  }
  return `${prefix}${Date.now().toString(36).toUpperCase().slice(-4)}`;
}

interface EduContextValue {
  backendMode: 'supabase' | 'demo';
  supabaseReady: boolean;
  isLoading: boolean;
  isAuthenticated: boolean;
  profile: UserProfile;
  studentGrade: string | null;
  allUsers: UserProfile[];
  classes: Classroom[];
  announcements: Announcement[];
  subjects: Subject[];
  lessons: Lesson[];
  progressMap: Record<string, LessonProgress>;
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  badges: BadgeItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  switchDemoRole: (role: UserRole) => void;
  resetDemoData: () => void;
  signOut: () => Promise<void>;
  refreshData: () => Promise<void>;
  updateProfile: (patch: Partial<Pick<UserProfile, 'fullName' | 'className' | 'school'>>) => Promise<void>;
  updateUserRole: (userId: string, role: UserRole) => Promise<void>;
  toggleUserActive: (userId: string, isActive: boolean) => Promise<void>;
  adminCreateUser: (input: AdminCreateUserInput) => Promise<UserProfile>;
  createClass: (input: CreateClassInput) => Promise<Classroom>;
  assignClassTeacher: (id: string, teacherId: string | null) => Promise<void>;
  toggleClassActive: (id: string, isActive: boolean) => Promise<void>;
  deleteClass: (id: string) => Promise<void>;
  joinClassByCode: (joinCode: string) => Promise<Classroom>;
  createAnnouncement: (input: CreateAnnouncementInput) => Promise<Announcement>;
  toggleAnnouncement: (id: string, isActive: boolean) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  createSubject: (input: CreateSubjectInput) => Promise<Subject>;
  updateSubject: (id: string, input: Partial<CreateSubjectInput>) => Promise<void>;
  deleteSubject: (id: string) => Promise<void>;
  createLesson: (input: CreateLessonInput) => Promise<Lesson>;
  updateLesson: (id: string, input: Partial<CreateLessonInput>) => Promise<void>;
  deleteLesson: (id: string) => Promise<void>;
  toggleLessonComplete: (lessonId: string, completed?: boolean) => Promise<void>;
  saveLessonNote: (lessonId: string, note: string) => Promise<void>;
  createQuiz: (input: CreateQuizInput, questions: Omit<QuizQuestion, 'id' | 'quizId'>[]) => Promise<Quiz>;
  updateQuiz: (id: string, input: Partial<CreateQuizInput>, questions?: Omit<QuizQuestion, 'id' | 'quizId'>[]) => Promise<void>;
  deleteQuiz: (id: string) => Promise<void>;
  recordAttempt: (attempt: Omit<QuizAttempt, 'id' | 'submittedAt'>) => Promise<QuizAttempt>;
}

const EduContext = createContext<EduContextValue | null>(null);

export function EduProvider({ children }: { children: React.ReactNode }) {
  const supabaseReady = isSupabaseConfigured();
  const [backendMode, setBackendMode] = useState<'supabase' | 'demo'>('demo');
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [demoRole, setDemoRole] = useState<UserRole>('student');
  const [profile, setProfile] = useState<UserProfile>(DEMO_STUDENT_PROFILE);
  const [allUsers, setAllUsers] = useState<UserProfile[]>(SEED_USERS);
  const [classes, setClasses] = useState<Classroom[]>(SEED_CLASSES);
  const [announcements, setAnnouncements] = useState<Announcement[]>(SEED_ANNOUNCEMENTS);
  const [subjects, setSubjects] = useState<Subject[]>(SEED_SUBJECTS);
  const [lessons, setLessons] = useState<Lesson[]>(SEED_LESSONS);
  const [progressMap, setProgressMap] = useState<Record<string, LessonProgress>>(SEED_PROGRESS);
  const [quizzes, setQuizzes] = useState<Quiz[]>(SEED_QUIZZES);
  const [attempts, setAttempts] = useState<QuizAttempt[]>(SEED_ATTEMPTS);
  const [searchQuery, setSearchQuery] = useState('');

  const loadDemoFromStorage = useCallback(() => {
    const savedRole = readStorage<UserRole>(STORAGE_KEYS.ROLE, 'student');
    const studentProf = readStorage<UserProfile>(STORAGE_KEYS.STUDENT_PROFILE, DEMO_STUDENT_PROFILE);
    const teacherProf = readStorage<UserProfile>(STORAGE_KEYS.TEACHER_PROFILE, DEMO_TEACHER_PROFILE);
    const adminProf = readStorage<UserProfile>(STORAGE_KEYS.ADMIN_PROFILE, DEMO_ADMIN_PROFILE);

    setDemoRole(savedRole);
    setProfile(
      savedRole === 'admin' ? adminProf : savedRole === 'teacher' ? teacherProf : studentProf
    );
    setAllUsers(readStorage<UserProfile[]>(STORAGE_KEYS.USERS, SEED_USERS));
    setClasses(readStorage<Classroom[]>(STORAGE_KEYS.CLASSES, SEED_CLASSES));
    setAnnouncements(readStorage<Announcement[]>(STORAGE_KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS));
    setSubjects(readStorage<Subject[]>(STORAGE_KEYS.SUBJECTS, SEED_SUBJECTS));
    setLessons(readStorage<Lesson[]>(STORAGE_KEYS.LESSONS, SEED_LESSONS));
    setProgressMap(readStorage<Record<string, LessonProgress>>(STORAGE_KEYS.PROGRESS, SEED_PROGRESS));
    setQuizzes(readStorage<Quiz[]>(STORAGE_KEYS.QUIZZES, SEED_QUIZZES));
    setAttempts(readStorage<QuizAttempt[]>(STORAGE_KEYS.ATTEMPTS, SEED_ATTEMPTS));
    setBackendMode('demo');
    setIsAuthenticated(false);
  }, []);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    const supabase = createBrowserSupabaseClient();

    if (!supabase) {
      loadDemoFromStorage();
      setIsLoading(false);
      return;
    }

    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        loadDemoFromStorage();
        setIsLoading(false);
        return;
      }

      const { data: profileRow } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      const resolvedRole: UserRole =
        profileRow?.role === 'admin'
          ? 'admin'
          : profileRow?.role === 'teacher'
          ? 'teacher'
          : 'student';

      setProfile({
        id: user.id,
        email: profileRow?.email ?? user.email ?? '',
        fullName: profileRow?.full_name ?? user.email?.split('@')[0] ?? 'Người dùng',
        role: resolvedRole,
        className: profileRow?.class_name ?? '',
        school: profileRow?.school ?? 'THCS Thực Hành',
        isActive: profileRow?.is_active ?? true,
      });

      const [subjRes, lessonRes, progRes, quizRes, qRes, attemptRes, annRes, classRes, usersRes] =
        await Promise.all([
          supabase.from('subjects').select('*').order('created_at', { ascending: true }),
          supabase.from('lessons').select('*').order('order_index', { ascending: true }),
          supabase.from('lesson_progress').select('*').eq('user_id', user.id),
          supabase.from('quizzes').select('*').order('created_at', { ascending: true }),
          supabase.from('quiz_questions').select('*').order('order_index', { ascending: true }),
          supabase
            .from('quiz_attempts')
            .select('*, profiles(full_name, class_name), quizzes(title, subject_id, subjects(title))')
            .order('submitted_at', { ascending: false }),
          supabase.from('announcements').select('*').order('created_at', { ascending: false }),
          supabase
            .from('classes')
            .select('*')
            .order('grade', { ascending: true })
            .order('name', { ascending: true }),
          resolvedRole === 'admin' || resolvedRole === 'teacher'
            ? supabase.from('profiles').select('*').order('created_at', { ascending: false })
            : Promise.resolve({ data: [] as Record<string, unknown>[] }),
        ]);

      const mappedSubjects: Subject[] = (subjRes.data ?? []).map((row) => ({
        id: row.id,
        title: row.title,
        code: row.code ?? '',
        grade: row.grade ?? 'Khối 8',
        description: row.description ?? '',
        color: row.color ?? '#2B788B',
        teacherId: row.teacher_id ?? null,
        isPublished: Boolean(row.is_published),
        createdAt: row.created_at,
      }));

      const mappedLessons: Lesson[] = (lessonRes.data ?? []).map((row) => ({
        id: row.id,
        subjectId: row.subject_id,
        title: row.title,
        description: row.description ?? '',
        stage: (row.stage as Lesson['stage']) ?? 'before',
        content: row.content ?? '',
        videoUrl: row.video_url ?? '',
        duration: row.duration ?? '15 phút',
        orderIndex: row.order_index ?? 1,
        isPublished: Boolean(row.is_published),
      }));

      const nextProgress: Record<string, LessonProgress> = {};
      for (const row of progRes.data ?? []) {
        nextProgress[row.lesson_id] = {
          lessonId: row.lesson_id,
          completed: Boolean(row.completed),
          note: row.note ?? '',
          updatedAt: row.updated_at,
        };
      }

      const questionsByQuiz = new Map<string, QuizQuestion[]>();
      for (const q of qRes.data ?? []) {
        const list = questionsByQuiz.get(q.quiz_id) ?? [];
        list.push({
          id: q.id,
          quizId: q.quiz_id,
          questionText: q.question_text,
          optionA: q.option_a,
          optionB: q.option_b,
          optionC: q.option_c,
          optionD: q.option_d,
          correctOption: q.correct_option,
          explanation: q.explanation ?? '',
          orderIndex: q.order_index ?? 1,
        });
        questionsByQuiz.set(q.quiz_id, list);
      }

      const mappedQuizzes: Quiz[] = (quizRes.data ?? []).map((row) => ({
        id: row.id,
        subjectId: row.subject_id,
        lessonId: row.lesson_id ?? null,
        title: row.title,
        description: row.description ?? '',
        timeLimitMinutes: row.time_limit_minutes ?? 15,
        passScore: row.pass_score ?? 70,
        teacherId: row.teacher_id ?? null,
        isPublished: Boolean(row.is_published),
        questions: questionsByQuiz.get(row.id) ?? [],
      }));

      const mappedAttempts: QuizAttempt[] = (attemptRes.data ?? []).map((row) => {
        const quizMeta = row.quizzes as {
          title?: string;
          subject_id?: string;
          subjects?: { title?: string } | null;
        } | null;
        const profMeta = row.profiles as { full_name?: string; class_name?: string } | null;
        return {
          id: row.id,
          quizId: row.quiz_id,
          quizTitle: quizMeta?.title ?? 'Bài kiểm tra',
          subjectId: quizMeta?.subject_id ?? '',
          subjectTitle: quizMeta?.subjects?.title ?? 'Môn học',
          studentName: profMeta?.full_name ?? 'Học sinh',
          className: profMeta?.class_name ?? '',
          score: row.score,
          correctCount: row.correct_count,
          totalQuestions: row.total_questions,
          timeSpentSeconds: row.time_spent_seconds ?? 0,
          submittedAt: row.submitted_at,
        };
      });

      const mappedAnnouncements: Announcement[] = (annRes.data ?? []).map((row) => ({
        id: row.id,
        title: row.title,
        message: row.message,
        level: (row.level as Announcement['level']) ?? 'info',
        isActive: Boolean(row.is_active),
        createdAt: row.created_at,
      }));

      const mappedUsers: UserProfile[] = (usersRes.data ?? []).map((u) => ({
        id: String(u.id),
        email: String(u.email ?? ''),
        fullName: String(u.full_name ?? 'Người dùng'),
        role: (u.role === 'admin' ? 'admin' : u.role === 'teacher' ? 'teacher' : 'student') as UserRole,
        className: String(u.class_name ?? ''),
        school: String(u.school ?? 'THCS Thực Hành'),
        isActive: u.is_active === undefined ? true : Boolean(u.is_active),
        createdAt: u.created_at ? String(u.created_at) : undefined,
      }));

      const mappedClasses: Classroom[] = (classRes.data ?? []).map((c) => ({
        id: String(c.id),
        name: String(c.name),
        grade: String(c.grade ?? 'Khối 6'),
        joinCode: String(c.join_code),
        school: String(c.school ?? 'THCS Thực Hành'),
        teacherId: c.teacher_id ? String(c.teacher_id) : null,
        isActive: Boolean(c.is_active),
        createdAt: String(c.created_at),
      }));

      setSubjects(mappedSubjects);
      setLessons(mappedLessons);
      setProgressMap(nextProgress);
      setQuizzes(mappedQuizzes);
      setAttempts(mappedAttempts);
      setAnnouncements(mappedAnnouncements);
      setClasses(mappedClasses);
      setAllUsers(mappedUsers);
      setBackendMode('supabase');
      setIsAuthenticated(true);
    } catch {
      loadDemoFromStorage();
    } finally {
      setIsLoading(false);
    }
  }, [loadDemoFromStorage]);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  const switchDemoRole = useCallback(
    (role: UserRole) => {
      if (backendMode === 'supabase') return;
      setDemoRole(role);
      writeStorage(STORAGE_KEYS.ROLE, role);
      const target =
        role === 'admin'
          ? readStorage<UserProfile>(STORAGE_KEYS.ADMIN_PROFILE, DEMO_ADMIN_PROFILE)
          : role === 'teacher'
          ? readStorage<UserProfile>(STORAGE_KEYS.TEACHER_PROFILE, DEMO_TEACHER_PROFILE)
          : readStorage<UserProfile>(STORAGE_KEYS.STUDENT_PROFILE, DEMO_STUDENT_PROFILE);
      setProfile(target);
    },
    [backendMode]
  );

  const resetDemoData = useCallback(() => {
    if (typeof window !== 'undefined') {
      Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k));
    }
    loadDemoFromStorage();
  }, [loadDemoFromStorage]);

  const signOut = useCallback(async () => {
    const supabase = createBrowserSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    loadDemoFromStorage();
  }, [loadDemoFromStorage]);

  const updateProfile = useCallback(
    async (patch: Partial<Pick<UserProfile, 'fullName' | 'className' | 'school'>>) => {
      const next = { ...profile, ...patch };

      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (!supabase) {
          throw new Error('Không thể kết nối máy chủ để lưu hồ sơ.');
        }

        const { data: updatedRows, error: updateError } = await supabase
          .from('profiles')
          .update({
            full_name: next.fullName,
            class_name: next.className,
            school: next.school,
          })
          .eq('id', next.id)
          .select('id');

        if (updateError) throw updateError;

        if (!updatedRows || updatedRows.length === 0) {
          const { error: insertError } = await supabase.from('profiles').insert({
            id: next.id,
            email: next.email,
            full_name: next.fullName,
            role: 'student',
            class_name: next.className,
            school: next.school,
          });
          if (insertError) throw insertError;
        }
      } else {
        const key =
          demoRole === 'admin'
            ? STORAGE_KEYS.ADMIN_PROFILE
            : demoRole === 'teacher'
            ? STORAGE_KEYS.TEACHER_PROFILE
            : STORAGE_KEYS.STUDENT_PROFILE;
        writeStorage(key, next);
      }

      setProfile(next);
    },
    [backendMode, demoRole, profile]
  );

  const updateUserRole = useCallback(
    async (userId: string, role: UserRole) => {
      if (userId === profile.id) return;
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { error } = await supabase.from('profiles').update({ role }).eq('id', userId);
          if (error) throw error;
        }
      }

      setAllUsers((prev) => {
        const next = prev.map((u) => (u.id === userId ? { ...u, role } : u));
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.USERS, next);
        return next;
      });
    },
    [backendMode, profile.id]
  );

  const toggleUserActive = useCallback(
    async (userId: string, isActive: boolean) => {
      if (userId === profile.id) return;
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { error } = await supabase
            .from('profiles')
            .update({ is_active: isActive })
            .eq('id', userId);
          if (error) throw error;
        }
      }

      setAllUsers((prev) => {
        const next = prev.map((u) => (u.id === userId ? { ...u, isActive } : u));
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.USERS, next);
        return next;
      });
    },
    [backendMode, profile.id]
  );

  const adminCreateUser = useCallback(
    async (input: AdminCreateUserInput): Promise<UserProfile> => {
      if (profile.role !== 'admin') {
        throw new Error('Chỉ Quản trị viên mới có quyền cấp tài khoản.');
      }

      if (backendMode === 'supabase') {
        const res = await fetch('/api/admin/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...input,
            school: profile.school,
          }),
        });
        const data = (await res.json()) as { user?: UserProfile; error?: string };
        if (!res.ok || !data.user) {
          throw new Error(data.error || 'Không thể tạo tài khoản mới.');
        }
        const created = data.user;
        setAllUsers((prev) => [created, ...prev]);
        return created;
      }

      const created: UserProfile = {
        id: `user-${Date.now()}`,
        email: input.email.trim().toLowerCase(),
        fullName: input.fullName.trim(),
        role: input.role,
        className: input.role === 'teacher' ? (input.className || 'Tổ Tin học THCS') : input.className,
        school: profile.school,
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      setAllUsers((prev) => {
        const next = [created, ...prev];
        writeStorage(STORAGE_KEYS.USERS, next);
        return next;
      });
      return created;
    },
    [backendMode, profile.role, profile.school]
  );

  const createClass = useCallback(
    async (input: CreateClassInput): Promise<Classroom> => {
      if (profile.role !== 'admin') {
        throw new Error('Chỉ quản trị viên mới được phép tạo lớp học.');
      }
      const cleanName = input.name.trim();
      if (!cleanName) {
        throw new Error('Vui lòng nhập tên lớp (ví dụ: 6B, 7A, 9C).');
      }
      if (classes.some((c) => c.name.trim().toLowerCase() === cleanName.toLowerCase())) {
        throw new Error(`Lớp ${cleanName} đã tồn tại.`);
      }

      const existingCodes = classes.map((c) => c.joinCode);
      const resolvedCode = input.joinCode?.trim()
        ? normalizeClassCode(input.joinCode)
        : generateClassCode(cleanName, existingCodes);
      if (!resolvedCode) {
        throw new Error('Mã lớp không hợp lệ.');
      }
      if (existingCodes.some((c) => normalizeClassCode(c) === resolvedCode)) {
        throw new Error(`Mã lớp ${resolvedCode} đã được sử dụng cho lớp khác.`);
      }

      const cleanGrade = input.grade.trim() || 'Khối 6';
      const cleanSchool = input.school?.trim() || profile.school || 'THCS Thực Hành';
      const assignedTeacherId = input.teacherId?.trim() || null;

      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase
            .from('classes')
            .insert({
              name: cleanName,
              grade: cleanGrade,
              join_code: resolvedCode,
              school: cleanSchool,
              teacher_id: assignedTeacherId,
              is_active: true,
            })
            .select('*')
            .single();
          if (error) {
            if (error.code === '23505') {
              throw new Error('Tên lớp hoặc mã lớp đã tồn tại trong hệ thống.');
            }
            throw error;
          }
          const created: Classroom = {
            id: String(data.id),
            name: String(data.name),
            grade: String(data.grade),
            joinCode: String(data.join_code),
            school: String(data.school ?? cleanSchool),
            teacherId: data.teacher_id ? String(data.teacher_id) : null,
            isActive: Boolean(data.is_active),
            createdAt: String(data.created_at),
          };
          setClasses((prev) => [...prev, created]);
          return created;
        }
      }

      const created: Classroom = {
        id: `cls-${Date.now()}`,
        name: cleanName,
        grade: cleanGrade,
        joinCode: resolvedCode,
        school: cleanSchool,
        teacherId: assignedTeacherId,
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      setClasses((prev) => {
        const next = [...prev, created];
        writeStorage(STORAGE_KEYS.CLASSES, next);
        return next;
      });
      return created;
    },
    [backendMode, classes, profile.role, profile.school]
  );

  const assignClassTeacher = useCallback(
    async (id: string, teacherId: string | null) => {
      if (profile.role !== 'admin') {
        throw new Error('Chỉ quản trị viên mới được phân công giáo viên phụ trách.');
      }
      const nextTeacherId = teacherId?.trim() || null;
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { error } = await supabase
            .from('classes')
            .update({ teacher_id: nextTeacherId })
            .eq('id', id);
          if (error) throw error;
        }
      }
      setClasses((prev) => {
        const next = prev.map((c) => (c.id === id ? { ...c, teacherId: nextTeacherId } : c));
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.CLASSES, next);
        return next;
      });
    },
    [backendMode, profile.role]
  );

  const toggleClassActive = useCallback(
    async (id: string, isActive: boolean) => {
      const target = classes.find((c) => c.id === id);
      if (!target) {
        throw new Error('Không tìm thấy lớp học.');
      }
      const canToggle =
        profile.role === 'admin' ||
        (profile.role === 'teacher' && target.teacherId === profile.id);
      if (!canToggle) {
        throw new Error('Bạn chỉ có thể đóng/mở đăng ký cho lớp mình phụ trách.');
      }
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { error } = await supabase.from('classes').update({ is_active: isActive }).eq('id', id);
          if (error) throw error;
        }
      }
      setClasses((prev) => {
        const next = prev.map((c) => (c.id === id ? { ...c, isActive } : c));
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.CLASSES, next);
        return next;
      });
    },
    [backendMode, classes, profile.id, profile.role]
  );

  const deleteClass = useCallback(
    async (id: string) => {
      if (profile.role !== 'admin') {
        throw new Error('Chỉ quản trị viên mới được phép xóa lớp học.');
      }
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { error } = await supabase.from('classes').delete().eq('id', id);
          if (error) throw error;
        }
      }
      setClasses((prev) => {
        const next = prev.filter((c) => c.id !== id);
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.CLASSES, next);
        return next;
      });
    },
    [backendMode, profile.role]
  );

  const joinClassByCode = useCallback(
    async (joinCode: string): Promise<Classroom> => {
      const norm = normalizeClassCode(joinCode);
      if (!norm) {
        throw new Error('Vui lòng nhập mã lớp.');
      }
      const matched = classes.find(
        (c) => c.isActive && normalizeClassCode(c.joinCode) === norm
      );
      if (!matched) {
        throw new Error('Mã lớp không tồn tại hoặc đã đóng đăng ký.');
      }
      await updateProfile({ className: matched.name });
      return matched;
    },
    [classes, updateProfile]
  );

  const createAnnouncement = useCallback(
    async (input: CreateAnnouncementInput): Promise<Announcement> => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase
            .from('announcements')
            .insert({
              title: input.title,
              message: input.message,
              level: input.level,
              is_active: input.isActive,
              created_by: profile.id,
            })
            .select('*')
            .single();
          if (error) throw error;
          const created: Announcement = {
            id: data.id,
            title: data.title,
            message: data.message,
            level: data.level,
            isActive: Boolean(data.is_active),
            createdAt: data.created_at,
          };
          setAnnouncements((prev) => [created, ...prev]);
          return created;
        }
      }

      const created: Announcement = {
        ...input,
        id: `ann-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setAnnouncements((prev) => {
        const next = [created, ...prev];
        writeStorage(STORAGE_KEYS.ANNOUNCEMENTS, next);
        return next;
      });
      return created;
    },
    [backendMode, profile.id]
  );

  const toggleAnnouncement = useCallback(
    async (id: string, isActive: boolean) => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase.from('announcements').update({ is_active: isActive }).eq('id', id);
        }
      }
      setAnnouncements((prev) => {
        const next = prev.map((a) => (a.id === id ? { ...a, isActive } : a));
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.ANNOUNCEMENTS, next);
        return next;
      });
    },
    [backendMode]
  );

  const deleteAnnouncement = useCallback(
    async (id: string) => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase.from('announcements').delete().eq('id', id);
        }
      }
      setAnnouncements((prev) => {
        const next = prev.filter((a) => a.id !== id);
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.ANNOUNCEMENTS, next);
        return next;
      });
    },
    [backendMode]
  );

  const createSubject = useCallback(
    async (input: CreateSubjectInput): Promise<Subject> => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase
            .from('subjects')
            .insert({
              title: input.title,
              code: input.code,
              grade: input.grade,
              description: input.description,
              color: input.color,
              is_published: input.isPublished,
              teacher_id: profile.id,
            })
            .select('*')
            .single();
          if (error) throw error;
          const created: Subject = {
            id: data.id,
            title: data.title,
            code: data.code ?? '',
            grade: data.grade ?? 'Khối 8',
            description: data.description ?? '',
            color: data.color ?? '#2B788B',
            teacherId: data.teacher_id ?? profile.id,
            isPublished: Boolean(data.is_published),
            createdAt: data.created_at,
          };
          setSubjects((prev) => [...prev, created]);
          return created;
        }
      }

      const created: Subject = {
        ...input,
        id: `subj-${Date.now()}`,
        teacherId: profile.id,
        createdAt: new Date().toISOString(),
      };
      setSubjects((prev) => {
        const next = [...prev, created];
        writeStorage(STORAGE_KEYS.SUBJECTS, next);
        return next;
      });
      return created;
    },
    [backendMode, profile.id]
  );

  const updateSubject = useCallback(
    async (id: string, input: Partial<CreateSubjectInput>) => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase
            .from('subjects')
            .update({
              ...(input.title !== undefined && { title: input.title }),
              ...(input.code !== undefined && { code: input.code }),
              ...(input.grade !== undefined && { grade: input.grade }),
              ...(input.description !== undefined && { description: input.description }),
              ...(input.color !== undefined && { color: input.color }),
              ...(input.isPublished !== undefined && { is_published: input.isPublished }),
            })
            .eq('id', id);
        }
      }

      setSubjects((prev) => {
        const next = prev.map((s) => (s.id === id ? { ...s, ...input } : s));
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.SUBJECTS, next);
        return next;
      });
    },
    [backendMode]
  );

  const deleteSubject = useCallback(
    async (id: string) => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase.from('subjects').delete().eq('id', id);
        }
      }

      setSubjects((prev) => {
        const next = prev.filter((s) => s.id !== id);
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.SUBJECTS, next);
        return next;
      });
      setLessons((prev) => {
        const next = prev.filter((l) => l.subjectId !== id);
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.LESSONS, next);
        return next;
      });
      setQuizzes((prev) => {
        const next = prev.filter((q) => q.subjectId !== id);
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.QUIZZES, next);
        return next;
      });
    },
    [backendMode]
  );

  const createLesson = useCallback(
    async (input: CreateLessonInput): Promise<Lesson> => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase
            .from('lessons')
            .insert({
              subject_id: input.subjectId,
              title: input.title,
              description: input.description,
              stage: input.stage,
              content: input.content,
              video_url: input.videoUrl,
              duration: input.duration,
              order_index: input.orderIndex,
              is_published: input.isPublished,
            })
            .select('*')
            .single();
          if (error) throw error;
          const created: Lesson = {
            id: data.id,
            subjectId: data.subject_id,
            title: data.title,
            description: data.description ?? '',
            stage: data.stage,
            content: data.content ?? '',
            videoUrl: data.video_url ?? '',
            duration: data.duration ?? '15 phút',
            orderIndex: data.order_index ?? 1,
            isPublished: Boolean(data.is_published),
          };
          setLessons((prev) => [...prev, created]);
          return created;
        }
      }

      const created: Lesson = {
        ...input,
        id: `lesson-${Date.now()}`,
      };
      setLessons((prev) => {
        const next = [...prev, created];
        writeStorage(STORAGE_KEYS.LESSONS, next);
        return next;
      });
      return created;
    },
    [backendMode]
  );

  const updateLesson = useCallback(
    async (id: string, input: Partial<CreateLessonInput>) => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase
            .from('lessons')
            .update({
              ...(input.subjectId !== undefined && { subject_id: input.subjectId }),
              ...(input.title !== undefined && { title: input.title }),
              ...(input.description !== undefined && { description: input.description }),
              ...(input.stage !== undefined && { stage: input.stage }),
              ...(input.content !== undefined && { content: input.content }),
              ...(input.videoUrl !== undefined && { video_url: input.videoUrl }),
              ...(input.duration !== undefined && { duration: input.duration }),
              ...(input.orderIndex !== undefined && { order_index: input.orderIndex }),
              ...(input.isPublished !== undefined && { is_published: input.isPublished }),
            })
            .eq('id', id);
        }
      }

      setLessons((prev) => {
        const next = prev.map((l) => (l.id === id ? { ...l, ...input } : l));
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.LESSONS, next);
        return next;
      });
    },
    [backendMode]
  );

  const deleteLesson = useCallback(
    async (id: string) => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase.from('lessons').delete().eq('id', id);
        }
      }

      setLessons((prev) => {
        const next = prev.filter((l) => l.id !== id);
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.LESSONS, next);
        return next;
      });
    },
    [backendMode]
  );

  const toggleLessonComplete = useCallback(
    async (lessonId: string, explicit?: boolean) => {
      const current = progressMap[lessonId];
      const nextCompleted = explicit !== undefined ? explicit : !current?.completed;
      const now = new Date().toISOString();

      const updatedItem: LessonProgress = {
        lessonId,
        completed: nextCompleted,
        note: current?.note ?? '',
        updatedAt: now,
      };

      setProgressMap((prev) => {
        const next = { ...prev, [lessonId]: updatedItem };
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.PROGRESS, next);
        return next;
      });

      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase.from('lesson_progress').upsert(
            {
              user_id: profile.id,
              lesson_id: lessonId,
              completed: nextCompleted,
              note: updatedItem.note,
              completed_at: nextCompleted ? now : null,
              updated_at: now,
            },
            { onConflict: 'user_id,lesson_id' }
          );
        }
      }
    },
    [backendMode, profile.id, progressMap]
  );

  const saveLessonNote = useCallback(
    async (lessonId: string, note: string) => {
      const current = progressMap[lessonId];
      const now = new Date().toISOString();
      const updatedItem: LessonProgress = {
        lessonId,
        completed: current?.completed ?? false,
        note,
        updatedAt: now,
      };

      setProgressMap((prev) => {
        const next = { ...prev, [lessonId]: updatedItem };
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.PROGRESS, next);
        return next;
      });

      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase.from('lesson_progress').upsert(
            {
              user_id: profile.id,
              lesson_id: lessonId,
              completed: updatedItem.completed,
              note,
              updated_at: now,
            },
            { onConflict: 'user_id,lesson_id' }
          );
        }
      }
    },
    [backendMode, profile.id, progressMap]
  );

  const createQuiz = useCallback(
    async (
      input: CreateQuizInput,
      questionsInput: Omit<QuizQuestion, 'id' | 'quizId'>[]
    ): Promise<Quiz> => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { data: qData, error } = await supabase
            .from('quizzes')
            .insert({
              subject_id: input.subjectId,
              lesson_id: input.lessonId,
              title: input.title,
              description: input.description,
              time_limit_minutes: input.timeLimitMinutes,
              pass_score: input.passScore,
              is_published: input.isPublished,
              teacher_id: profile.id,
            })
            .select('*')
            .single();
          if (error) throw error;

          let savedQuestions: QuizQuestion[] = [];
          if (questionsInput.length > 0) {
            const { data: rows } = await supabase
              .from('quiz_questions')
              .insert(
                questionsInput.map((q, idx) => ({
                  quiz_id: qData.id,
                  question_text: q.questionText,
                  option_a: q.optionA,
                  option_b: q.optionB,
                  option_c: q.optionC,
                  option_d: q.optionD,
                  correct_option: q.correctOption,
                  explanation: q.explanation,
                  order_index: idx + 1,
                }))
              )
              .select('*');

            savedQuestions = (rows ?? []).map((r) => ({
              id: r.id,
              quizId: r.quiz_id,
              questionText: r.question_text,
              optionA: r.option_a,
              optionB: r.option_b,
              optionC: r.option_c,
              optionD: r.option_d,
              correctOption: r.correct_option,
              explanation: r.explanation ?? '',
              orderIndex: r.order_index,
            }));
          }

          const created: Quiz = {
            id: qData.id,
            subjectId: qData.subject_id,
            lessonId: qData.lesson_id ?? null,
            title: qData.title,
            description: qData.description ?? '',
            timeLimitMinutes: qData.time_limit_minutes,
            passScore: qData.pass_score,
            teacherId: qData.teacher_id ?? profile.id,
            isPublished: Boolean(qData.is_published),
            questions: savedQuestions,
          };
          setQuizzes((prev) => [...prev, created]);
          return created;
        }
      }

      const quizId = `quiz-${Date.now()}`;
      const created: Quiz = {
        ...input,
        id: quizId,
        teacherId: profile.id,
        questions: questionsInput.map((q, idx) => ({
          ...q,
          id: `qq-${Date.now()}-${idx}`,
          quizId,
          orderIndex: idx + 1,
        })),
      };

      setQuizzes((prev) => {
        const next = [...prev, created];
        writeStorage(STORAGE_KEYS.QUIZZES, next);
        return next;
      });
      return created;
    },
    [backendMode, profile.id]
  );

  const updateQuiz = useCallback(
    async (
      id: string,
      input: Partial<CreateQuizInput>,
      questionsInput?: Omit<QuizQuestion, 'id' | 'quizId'>[]
    ) => {
      let nextQuestions: QuizQuestion[] | undefined;

      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase
            .from('quizzes')
            .update({
              ...(input.subjectId !== undefined && { subject_id: input.subjectId }),
              ...(input.lessonId !== undefined && { lesson_id: input.lessonId }),
              ...(input.title !== undefined && { title: input.title }),
              ...(input.description !== undefined && { description: input.description }),
              ...(input.timeLimitMinutes !== undefined && {
                time_limit_minutes: input.timeLimitMinutes,
              }),
              ...(input.passScore !== undefined && { pass_score: input.passScore }),
              ...(input.isPublished !== undefined && { is_published: input.isPublished }),
            })
            .eq('id', id);

          if (questionsInput) {
            await supabase.from('quiz_questions').delete().eq('quiz_id', id);
            if (questionsInput.length > 0) {
              const { data: rows } = await supabase
                .from('quiz_questions')
                .insert(
                  questionsInput.map((q, idx) => ({
                    quiz_id: id,
                    question_text: q.questionText,
                    option_a: q.optionA,
                    option_b: q.optionB,
                    option_c: q.optionC,
                    option_d: q.optionD,
                    correct_option: q.correctOption,
                    explanation: q.explanation,
                    order_index: idx + 1,
                  }))
                )
                .select('*');

              nextQuestions = (rows ?? []).map((r) => ({
                id: r.id,
                quizId: r.quiz_id,
                questionText: r.question_text,
                optionA: r.option_a,
                optionB: r.option_b,
                optionC: r.option_c,
                optionD: r.option_d,
                correctOption: r.correct_option,
                explanation: r.explanation ?? '',
                orderIndex: r.order_index,
              }));
            } else {
              nextQuestions = [];
            }
          }
        }
      } else if (questionsInput) {
        nextQuestions = questionsInput.map((q, idx) => ({
          ...q,
          id: `qq-${Date.now()}-${idx}`,
          quizId: id,
          orderIndex: idx + 1,
        }));
      }

      setQuizzes((prev) => {
        const next = prev.map((quiz) =>
          quiz.id === id
            ? {
                ...quiz,
                ...input,
                ...(nextQuestions !== undefined ? { questions: nextQuestions } : {}),
              }
            : quiz
        );
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.QUIZZES, next);
        return next;
      });
    },
    [backendMode]
  );

  const deleteQuiz = useCallback(
    async (id: string) => {
      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          await supabase.from('quizzes').delete().eq('id', id);
        }
      }

      setQuizzes((prev) => {
        const next = prev.filter((q) => q.id !== id);
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.QUIZZES, next);
        return next;
      });
    },
    [backendMode]
  );

  const recordAttempt = useCallback(
    async (attemptInput: Omit<QuizAttempt, 'id' | 'submittedAt'>): Promise<QuizAttempt> => {
      const now = new Date().toISOString();

      if (backendMode === 'supabase') {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase
            .from('quiz_attempts')
            .insert({
              quiz_id: attemptInput.quizId,
              user_id: profile.id,
              score: attemptInput.score,
              correct_count: attemptInput.correctCount,
              total_questions: attemptInput.totalQuestions,
              time_spent_seconds: attemptInput.timeSpentSeconds,
              submitted_at: now,
            })
            .select('*')
            .single();

          if (!error && data) {
            const created: QuizAttempt = {
              ...attemptInput,
              id: data.id,
              submittedAt: data.submitted_at,
            };
            setAttempts((prev) => [created, ...prev]);
            return created;
          }
        }
      }

      const created: QuizAttempt = {
        ...attemptInput,
        id: `att-${Date.now()}`,
        submittedAt: now,
      };
      setAttempts((prev) => {
        const next = [created, ...prev];
        if (backendMode === 'demo') writeStorage(STORAGE_KEYS.ATTEMPTS, next);
        return next;
      });
      return created;
    },
    [backendMode, profile.id]
  );

  const badges = useMemo<BadgeItem[]>(() => {
    const completedCount = Object.values(progressMap).filter((p) => p.completed).length;
    const noteCount = Object.values(progressMap).filter((p) => p.note.trim().length > 0).length;
    const myAttempts = attempts.filter(
      (a) => backendMode === 'supabase' || a.studentName === profile.fullName || a.id.startsWith('att-1')
    );
    const highScore = attempts.some((a) => a.score >= 80);
    const perfectScore = attempts.some((a) => a.score === 100);

    return [
      {
        id: 'badge-starter',
        title: 'Người tự học chủ động',
        description: 'Hoàn thành ít nhất 1 bài học trên hệ thống.',
        unlocked: completedCount >= 1,
        accent: '#2B788B',
      },
      {
        id: 'badge-notetaker',
        title: 'Nhà ghi chép thông minh',
        description: 'Lưu ghi chú cá nhân cho ít nhất 1 bài giảng.',
        unlocked: noteCount >= 1,
        accent: '#49BBBD',
      },
      {
        id: 'badge-challenger',
        title: 'Chiến binh luyện đề',
        description: 'Hoàn thành tối thiểu 2 bài kiểm tra trắc nghiệm.',
        unlocked: myAttempts.length >= 2 || attempts.length >= 2,
        accent: '#C44D34',
      },
      {
        id: 'badge-high',
        title: 'Điểm cao xuất sắc',
        description: 'Đạt từ 80 điểm trở lên ở một bài kiểm tra.',
        unlocked: highScore,
        accent: '#639B6D',
      },
      {
        id: 'badge-master',
        title: 'Chinh phục 100 điểm',
        description: 'Đạt điểm tuyệt đối 100/100 ở một bài kiểm tra.',
        unlocked: perfectScore,
        accent: '#ec4899',
      },
    ];
  }, [attempts, backendMode, profile.fullName, progressMap]);

  const studentGrade = useMemo(
    () => (profile.role === 'student' ? resolveStudentGrade(profile.className, classes) : null),
    [classes, profile.className, profile.role]
  );

  const value: EduContextValue = {
    backendMode,
    supabaseReady,
    isLoading,
    isAuthenticated,
    profile,
    studentGrade,
    allUsers,
    classes,
    announcements,
    subjects,
    lessons,
    progressMap,
    quizzes,
    attempts,
    badges,
    searchQuery,
    setSearchQuery,
    switchDemoRole,
    resetDemoData,
    signOut,
    refreshData,
    updateProfile,
    updateUserRole,
    toggleUserActive,
    adminCreateUser,
    createClass,
    assignClassTeacher,
    toggleClassActive,
    deleteClass,
    joinClassByCode,
    createAnnouncement,
    toggleAnnouncement,
    deleteAnnouncement,
    createSubject,
    updateSubject,
    deleteSubject,
    createLesson,
    updateLesson,
    deleteLesson,
    toggleLessonComplete,
    saveLessonNote,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    recordAttempt,
  };

  return <EduContext.Provider value={value}>{children}</EduContext.Provider>;
}

export function useEdu(): EduContextValue {
  const ctx = useContext(EduContext);
  if (!ctx) {
    throw new Error('useEdu phải được sử dụng bên trong EduProvider.');
  }
  return ctx;
}
