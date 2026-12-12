import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

interface AiTutorRequest {
  message?: string;
  history?: { sender: 'user' | 'bot'; text: string }[];
  subjectTitle?: string;
  lessonTitle?: string;
  lessonContent?: string;
}

function buildFallbackReply(req: AiTutorRequest): string {
  const userMessage = (req.message ?? '').trim();
  const subjectTitle = req.subjectTitle || 'Tin học THCS';
  const lessonTitle = req.lessonTitle || 'bài học hiện tại';
  const lower = userMessage.toLowerCase();

  const excerpt = (req.lessonContent ?? '')
    .split('\n')
    .map((line) => line.replace(/^#+\s*/, '').trim())
    .filter(Boolean)
    .slice(0, 4)
    .join('\n- ');

  if (lower.includes('tóm tắt') || lower.includes('tom tat') || lower.includes('trọng tâm')) {
    return `**Tóm tắt trọng tâm (${subjectTitle} — ${lessonTitle}):**\n${
      excerpt ? `- ${excerpt}` : '- Nắm chắc khái niệm cốt lõi, đọc kỹ ví dụ minh họa và làm bài trắc nghiệm củng cố.'
    }\n\n*Gợi ý học tiếp:* Bạn hãy thử tóm tắt lại 3 ý chính bằng lời của mình vào khung **Ghi chú cá nhân**, rồi làm ngay bài kiểm tra ngắn nhé!`;
  }

  if (lower.includes('câu hỏi') || lower.includes('kiểm tra') || lower.includes('ôn tập')) {
    return `**2 câu hỏi tự kiểm tra nhanh cho "${lessonTitle}":**\n1. Ý nghĩa cốt lõi nhất của bài học này là gì và áp dụng vào thực tế như thế nào?\n2. Những lỗi sai phổ biến nào cần tránh khi làm bài tập của môn **${subjectTitle}**?\n\nBạn có thể trả lời thử ngay tại đây, mình sẽ gợi ý chỉnh sửa giúp bạn!`;
  }

  return `Mình đang ở **Chế độ Gia sư nội bộ** (chưa gắn \`GEMINI_API_KEY\` hoặc đang tạm giới hạn API).\n\nVới câu hỏi *"${userMessage || 'hướng dẫn học bài'}"* trong môn **${subjectTitle}** (${lessonTitle}), bạn có thể học theo 3 bước:\n1. **Xác định từ khóa chính** trong phần mục tiêu bài học.\n2. **Liên hệ ví dụ thực tế**${excerpt ? `:\n- ${excerpt}` : '.'}\n3. **Làm bài kiểm tra nhanh** để xem câu nào còn vướng và đọc phần giải thích đáp án.\n\n*Mẹo:* Thêm \`GEMINI_API_KEY\` miễn phí từ Google AI Studio vào \`.env.local\` để mở khóa trả lời AI tự do theo từng bước với Gemini!`;
}

export async function POST(request: Request) {
  let body: AiTutorRequest;
  try {
    body = (await request.json()) as AiTutorRequest;
  } catch {
    return NextResponse.json({ error: 'Dữ liệu gửi lên không hợp lệ.' }, { status: 400 });
  }

  const message = body.message?.trim();
  if (!message) {
    return NextResponse.json({ error: 'Vui lòng nhập câu hỏi cho Trợ lý AI.' }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({
      reply: buildFallbackReply(body),
      mode: 'fallback',
    });
  }

  try {
    const client = new GoogleGenAI({ apiKey });

    const historyText = (body.history ?? [])
      .slice(-6)
      .map((item) => `${item.sender === 'user' ? 'Học sinh' : 'Gia sư'}: ${item.text}`)
      .join('\n');

    const systemInstruction = [
      'Bạn là Learnix AI — gia sư chuyên môn Tin học THCS (từ Lớp 6 đến Lớp 9 theo chương trình GDPT 2018, bộ sách Kết nối tri thức với cuộc sống) trên nền tảng Learnix.',
      'Luôn trả lời bằng tiếng Việt rõ ràng, ngắn gọn, phù hợp lứa tuổi học sinh THCS, có gạch đầu dòng và ví dụ thực tế (máy tính, Internet, bảng tính, thuật toán, Scratch, an toàn số).',
      'Hướng dẫn học sinh hiểu bản chất từng bước, gợi ý tư duy chứ không làm hộ nguyên bài kiểm tra.',
      body.subjectTitle ? `Môn học hiện tại: ${body.subjectTitle}.` : '',
      body.lessonTitle ? `Bài học hiện tại: ${body.lessonTitle}.` : '',
      body.lessonContent
        ? `Nội dung tham khảo của bài học:\n${body.lessonContent.slice(0, 2500)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const promptInput = historyText
      ? `Lịch sử trò chuyện gần đây:\n${historyText}\n\nCâu hỏi mới của học sinh: ${message}`
      : message;

    const interaction = await client.interactions.create({
      model: 'gemini-4-hydrogen',
      input: promptInput,
      system_instruction: systemInstruction,
      store: false,
    });

    const text = interaction.output_text?.trim();
    if (!text) {
      return NextResponse.json({
        reply: buildFallbackReply(body),
        mode: 'fallback',
      });
    }

    return NextResponse.json({
      reply: text,
      mode: 'gemini',
    });
  } catch {
    return NextResponse.json({
      reply: buildFallbackReply(body),
      mode: 'fallback',
    });
  }
}
