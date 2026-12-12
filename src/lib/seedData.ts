import {
  KNTT_LESSONS,
  KNTT_QUIZZES,
  KNTT_SUBJECTS,
  LESSON_IDS,
  QUIZ_IDS,
  SUBJ_IDS,
} from '@/lib/knttCurriculum';
import type {
  Classroom,
  Lesson,
  LessonProgress,
  Quiz,
  QuizAttempt,
  Subject,
  UserProfile,
} from '@/types/edu';

export const DEMO_STUDENT_PROFILE: UserProfile = {
  id: 'demo-student-1',
  email: 'an.nguyen@learnix.edu.vn',
  fullName: 'Nguyễn Minh An',
  role: 'student',
  className: '8A',
  school: 'THCS Thực Hành',
};

export const DEMO_TEACHER_PROFILE: UserProfile = {
  id: 'demo-teacher-1',
  email: 'giaovien@learnix.edu.vn',
  fullName: 'Cô Trần Thanh Hà',
  role: 'teacher',
  className: 'Tổ Tin học THCS',
  school: 'THCS Thực Hành',
  isActive: true,
};

export const DEMO_ADMIN_PROFILE: UserProfile = {
  id: 'demo-admin-1',
  email: 'admin@learnix.edu.vn',
  fullName: 'Quản trị viên Hệ thống',
  role: 'admin',
  className: 'Ban quản trị',
  school: 'THCS Thực Hành',
  isActive: true,
};

export const SEED_USERS: UserProfile[] = [
  DEMO_ADMIN_PROFILE,
  DEMO_TEACHER_PROFILE,
  {
    id: 'demo-teacher-2',
    email: 'thaynam.tinhoc@learnix.edu.vn',
    fullName: 'Thầy Nguyễn Hoàng Nam',
    role: 'teacher',
    className: 'Tổ Tin học THCS',
    school: 'THCS Thực Hành',
    isActive: true,
    createdAt: '2026-09-01T08:00:00.000Z',
  },
  { ...DEMO_STUDENT_PROFILE, isActive: true, createdAt: '2026-09-02T08:00:00.000Z' },
  {
    id: 'demo-student-2',
    email: 'ngoc.le@learnix.edu.vn',
    fullName: 'Lê Bảo Ngọc',
    role: 'student',
    className: '6A',
    school: 'THCS Thực Hành',
    isActive: true,
    createdAt: '2026-09-03T08:00:00.000Z',
  },
  {
    id: 'demo-student-3',
    email: 'minh.tran@learnix.edu.vn',
    fullName: 'Trần Gia Minh',
    role: 'student',
    className: '7B',
    school: 'THCS Thực Hành',
    isActive: true,
    createdAt: '2026-09-04T08:00:00.000Z',
  },
  {
    id: 'demo-student-4',
    email: 'khanh.pham@learnix.edu.vn',
    fullName: 'Phạm Bảo Khánh',
    role: 'student',
    className: '9A',
    school: 'THCS Thực Hành',
    isActive: true,
    createdAt: '2026-09-05T08:00:00.000Z',
  },
];

export const SEED_ANNOUNCEMENTS = [
  {
    id: 'ann-demo-1',
    title: 'Tuần lễ ôn tập kiểm tra Tin học THCS',
    message:
      'Học sinh Khối 6–9 hoàn thành lộ trình bài giảng và bộ đề Kết nối tri thức trước Chủ nhật nhé!',
    level: 'info' as const,
    isActive: true,
    createdAt: '2026-12-10T07:00:00.000Z',
  },
];

export const SEED_CLASSES: Classroom[] = [
  {
    id: 'cls-6a',
    name: '6A',
    grade: 'Khối 6',
    joinCode: '6A2026',
    school: 'THCS Thực Hành',
    teacherId: 'demo-teacher-1',
    isActive: true,
    createdAt: '2026-09-01T08:00:00.000Z',
  },
  {
    id: 'cls-7a',
    name: '7A',
    grade: 'Khối 7',
    joinCode: '7A2026',
    school: 'THCS Thực Hành',
    teacherId: 'demo-teacher-1',
    isActive: true,
    createdAt: '2026-09-01T08:05:00.000Z',
  },
  {
    id: 'cls-8a',
    name: '8A',
    grade: 'Khối 8',
    joinCode: '8A2026',
    school: 'THCS Thực Hành',
    teacherId: 'demo-teacher-2',
    isActive: true,
    createdAt: '2026-09-01T08:10:00.000Z',
  },
  {
    id: 'cls-9a',
    name: '9A',
    grade: 'Khối 9',
    joinCode: '9A2026',
    school: 'THCS Thực Hành',
    teacherId: 'demo-teacher-2',
    isActive: true,
    createdAt: '2026-09-01T08:15:00.000Z',
  },
];

export const SEED_SUBJECTS: Subject[] = KNTT_SUBJECTS;

export const SEED_LESSONS: Lesson[] = KNTT_LESSONS;

export const SEED_QUIZZES: Quiz[] = KNTT_QUIZZES;

export const SEED_PROGRESS: Record<string, LessonProgress> = {
  [LESSON_IDS.TIN8_4]: {
    lessonId: LESSON_IDS.TIN8_4,
    completed: true,
    note: 'Nhớ chọn vùng tiêu đề trước khi bật Filter để không bị sót cột.',
    updatedAt: '2026-12-10T09:30:00.000Z',
  },
  [LESSON_IDS.TIN6_1]: {
    lessonId: LESSON_IDS.TIN6_1,
    completed: true,
    note: 'Phân biệt rõ vật mang tin và thông tin thu nhận được.',
    updatedAt: '2026-12-11T14:15:00.000Z',
  },
};

export const SEED_ATTEMPTS: QuizAttempt[] = [
  {
    id: 'att-demo-1',
    quizId: QUIZ_IDS.TIN8_CK1,
    quizTitle: 'Tin học 8 • Kiểm tra Bài 5–7: Sort, Filter & Biểu đồ',
    subjectId: SUBJ_IDS.TIN8,
    subjectTitle: 'Tin học 8',
    studentName: 'Nguyễn Minh An',
    className: '8A',
    score: 80,
    correctCount: 4,
    totalQuestions: 5,
    timeSpentSeconds: 245,
    submittedAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'att-demo-2',
    quizId: QUIZ_IDS.TIN6_GK1,
    quizTitle: 'Tin học 6 • Kiểm tra Giữa kì I (Chủ đề 1–2)',
    subjectId: SUBJ_IDS.TIN6,
    subjectTitle: 'Tin học 6',
    studentName: 'Lê Bảo Ngọc',
    className: '6A',
    score: 100,
    correctCount: 5,
    totalQuestions: 5,
    timeSpentSeconds: 185,
    submittedAt: '2026-12-11T15:05:00.000Z',
  },
  {
    id: 'att-demo-3',
    quizId: QUIZ_IDS.TIN9_GK1,
    quizTitle: 'Tin học 9 • Kiểm tra Giữa kì I (Chủ đề 1–3)',
    subjectId: SUBJ_IDS.TIN9,
    subjectTitle: 'Tin học 9',
    studentName: 'Phạm Bảo Khánh',
    className: '9A',
    score: 100,
    correctCount: 5,
    totalQuestions: 5,
    timeSpentSeconds: 210,
    submittedAt: '2026-12-11T16:20:00.000Z',
  },
];
