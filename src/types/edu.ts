export type UserRole = 'student' | 'teacher' | 'admin';

export type LessonStage = 'before' | 'class' | 'practice';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  className: string;
  school: string;
  isActive?: boolean;
  createdAt?: string;
}

export interface Classroom {
  id: string;
  name: string;
  grade: string;
  joinCode: string;
  school: string;
  teacherId?: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface Subject {
  id: string;
  title: string;
  code: string;
  grade: string;
  description: string;
  color: string;
  teacherId?: string | null;
  isPublished: boolean;
  createdAt: string;
}

export interface Lesson {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  stage: LessonStage;
  content: string;
  videoUrl: string;
  duration: string;
  orderIndex: number;
  isPublished: boolean;
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  note: string;
  updatedAt: string;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: OptionKey;
  explanation: string;
  orderIndex: number;
}

export interface Quiz {
  id: string;
  subjectId: string;
  lessonId: string | null;
  title: string;
  description: string;
  timeLimitMinutes: number;
  passScore: number;
  teacherId?: string | null;
  isPublished: boolean;
  questions: QuizQuestion[];
}

export interface QuizAttemptDetail {
  questionId: string;
  questionText: string;
  selectedOption: OptionKey | '';
  correctOption: OptionKey;
  isCorrect: boolean;
  explanation: string;
  options: Record<OptionKey, string>;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  subjectId: string;
  subjectTitle: string;
  studentName: string;
  className: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  submittedAt: string;
  details?: QuizAttemptDetail[];
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  accent: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  level: 'info' | 'success' | 'warning';
  isActive: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  mode?: 'gemini' | 'fallback';
  timestamp: string;
}
