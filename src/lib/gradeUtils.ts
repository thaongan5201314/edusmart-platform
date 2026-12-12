import type { Classroom, UserRole } from '@/types/edu';

/** Chuẩn hóa tên khối về dạng "Khối 6", "Khối 7", ... */
export function normalizeGradeLabel(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const match = trimmed.match(/(\d{1,2})/);
  return match ? `Khối ${match[1]}` : trimmed;
}

/** Suy ra khối lớp hiện tại của học sinh từ tên lớp và danh sách lớp học. */
export function resolveStudentGrade(className: string, classes: Classroom[]): string | null {
  const clean = className.trim();
  if (!clean) return null;

  const matched = classes.find(
    (c) => c.name.trim().toLowerCase() === clean.toLowerCase()
  );
  if (matched) {
    const normalized = normalizeGradeLabel(matched.grade);
    if (normalized) return normalized;
  }

  const digits = clean.match(/^(\d{1,2})/);
  return digits ? `Khối ${digits[1]}` : null;
}

/** Kiểm tra tài khoản hiện tại có được phép truy cập môn học/khóa học của khối này không. */
export function canStudentAccessSubject(
  role: UserRole,
  studentGrade: string | null,
  subjectGrade: string
): boolean {
  if (role === 'teacher' || role === 'admin') return true;
  if (!studentGrade) return false;
  return (
    normalizeGradeLabel(studentGrade).toLowerCase() ===
    normalizeGradeLabel(subjectGrade).toLowerCase()
  );
}
