import { NextResponse } from 'next/server';
import { createServerSupabaseClient, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { SEED_QUIZZES } from '@/lib/seedData';
import { normalizeGradeLabel } from '@/lib/gradeUtils';
import type { OptionKey, QuizAttemptDetail, QuizQuestion } from '@/types/edu';

interface SubmitQuizRequest {
  quizId?: string;
  answers?: Record<string, string>;
  timeSpentSeconds?: number;
  questions?: QuizQuestion[];
}

export async function POST(request: Request) {
  let body: SubmitQuizRequest;
  try {
    body = (await request.json()) as SubmitQuizRequest;
  } catch {
    return NextResponse.json({ error: 'Payload không hợp lệ.' }, { status: 400 });
  }

  const quizId = body.quizId?.trim();
  const answers = body.answers ?? {};
  const timeSpentSeconds = Math.max(0, Number(body.timeSpentSeconds ?? 0));

  if (!quizId) {
    return NextResponse.json({ error: 'Thiếu mã đề kiểm tra (quizId).' }, { status: 400 });
  }

  let questionsToGrade: QuizQuestion[] = [];

  // 1. Ưu tiên lấy đáp án chuẩn từ Supabase nếu đã cấu hình và đang đăng nhập
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { data: authData } = await supabase.auth.getUser();
        if (authData.user) {
          const [{ data: profileRow }, { data: quizRow }] = await Promise.all([
            supabase
              .from('profiles')
              .select('role, class_name')
              .eq('id', authData.user.id)
              .single(),
            supabase
              .from('quizzes')
              .select('subjects(grade)')
              .eq('id', quizId)
              .single(),
          ]);

          if (profileRow?.role === 'student' && quizRow) {
            const subjectMeta = quizRow.subjects as { grade?: string } | { grade?: string }[] | null;
            const subjectGradeRaw = Array.isArray(subjectMeta)
              ? subjectMeta[0]?.grade
              : subjectMeta?.grade;

            if (subjectGradeRaw) {
              const cleanClass = String(profileRow.class_name ?? '').trim();
              let studentGrade = '';
              if (cleanClass) {
                const { data: classRow } = await supabase
                  .from('classes')
                  .select('grade')
                  .ilike('name', cleanClass)
                  .limit(1)
                  .maybeSingle();
                studentGrade = normalizeGradeLabel(classRow?.grade ?? cleanClass);
              }
              if (!studentGrade || studentGrade.toLowerCase() !== normalizeGradeLabel(subjectGradeRaw).toLowerCase()) {
                return NextResponse.json(
                  { error: 'Đề kiểm tra này thuộc khối lớp khác, không thuộc khối hiện tại của em.' },
                  { status: 403 }
                );
              }
            }
          }
        }

        const { data } = await supabase
          .from('quiz_questions')
          .select('*')
          .eq('quiz_id', quizId)
          .order('order_index', { ascending: true });

        if (data && data.length > 0) {
          questionsToGrade = data.map((row) => ({
            id: row.id,
            quizId: row.quiz_id,
            questionText: row.question_text,
            optionA: row.option_a,
            optionB: row.option_b,
            optionC: row.option_c,
            optionD: row.option_d,
            correctOption: row.correct_option as OptionKey,
            explanation: row.explanation ?? '',
            orderIndex: row.order_index,
          }));
        }
      }
    } catch {
      // Fallback sang dữ liệu demo/request nếu chưa có bảng Supabase
    }
  }

  // 2. Chế độ Demo: dùng danh sách câu hỏi của đề (seed hoặc từ localStorage payload)
  if (questionsToGrade.length === 0) {
    const seedQuiz = SEED_QUIZZES.find((q) => q.id === quizId);
    if (Array.isArray(body.questions) && body.questions.length > 0) {
      questionsToGrade = body.questions;
    } else if (seedQuiz) {
      questionsToGrade = seedQuiz.questions;
    }
  }

  if (questionsToGrade.length === 0) {
    return NextResponse.json({ error: 'Không tìm thấy câu hỏi cho đề kiểm tra này.' }, { status: 404 });
  }

  let correctCount = 0;
  const details: QuizAttemptDetail[] = questionsToGrade.map((q) => {
    const rawSelected = (answers[q.id] ?? '').toUpperCase();
    const selectedOption: OptionKey | '' =
      rawSelected === 'A' || rawSelected === 'B' || rawSelected === 'C' || rawSelected === 'D'
        ? rawSelected
        : '';
    const isCorrect = selectedOption === q.correctOption;
    if (isCorrect) correctCount += 1;

    return {
      questionId: q.id,
      questionText: q.questionText,
      selectedOption,
      correctOption: q.correctOption,
      isCorrect,
      explanation: q.explanation,
      options: {
        A: q.optionA,
        B: q.optionB,
        C: q.optionC,
        D: q.optionD,
      },
    };
  });

  const totalQuestions = questionsToGrade.length;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return NextResponse.json({
    quizId,
    score,
    correctCount,
    totalQuestions,
    timeSpentSeconds,
    details,
  });
}
