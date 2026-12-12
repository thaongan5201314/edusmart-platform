import type {
  Lesson,
  LessonProgress,
  Quiz,
  QuizAttempt,
  Subject,
  UserProfile,
} from '@/types/edu';

export const DEMO_STUDENT_PROFILE: UserProfile = {
  id: 'demo-student-1',
  email: 'an.nguyen@vinastudy.edu.vn',
  fullName: 'Nguyễn Minh An',
  role: 'student',
  className: '8A',
  school: 'THCS Thực Hành',
};

export const DEMO_TEACHER_PROFILE: UserProfile = {
  id: 'demo-teacher-1',
  email: 'giaovien@vinastudy.edu.vn',
  fullName: 'Cô Trần Thanh Hà',
  role: 'teacher',
  className: 'Phụ trách đa môn',
  school: 'THCS Thực Hành',
  isActive: true,
};

export const DEMO_ADMIN_PROFILE: UserProfile = {
  id: 'demo-admin-1',
  email: 'admin@vinastudy.edu.vn',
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
    email: 'thaynam.toan@vinastudy.edu.vn',
    fullName: 'Thầy Nguyễn Hoàng Nam',
    role: 'teacher',
    className: 'Tổ Toán - Tin',
    school: 'THCS Thực Hành',
    isActive: true,
    createdAt: '2026-09-01T08:00:00.000Z',
  },
  { ...DEMO_STUDENT_PROFILE, isActive: true, createdAt: '2026-09-02T08:00:00.000Z' },
  {
    id: 'demo-student-2',
    email: 'ngoc.le@vinastudy.edu.vn',
    fullName: 'Lê Bảo Ngọc',
    role: 'student',
    className: '8A',
    school: 'THCS Thực Hành',
    isActive: true,
    createdAt: '2026-09-03T08:00:00.000Z',
  },
  {
    id: 'demo-student-3',
    email: 'minh.tran@vinastudy.edu.vn',
    fullName: 'Trần Gia Minh',
    role: 'student',
    className: '8B',
    school: 'THCS Thực Hành',
    isActive: true,
    createdAt: '2026-09-04T08:00:00.000Z',
  },
];

export const SEED_ANNOUNCEMENTS = [
  {
    id: 'ann-demo-1',
    title: 'Tuần lễ ôn tập kiểm tra giữa kỳ',
    message: 'Các em hoàn thành đầy đủ bài tập chặng 3 của Tin học 8 và Toán học 8 trước Chủ nhật nhé!',
    level: 'info' as const,
    isActive: true,
    createdAt: '2026-12-10T07:00:00.000Z',
  },
];

export const SEED_SUBJECTS: Subject[] = [
  {
    id: 'subj-tin8',
    title: 'Tin học 8',
    code: 'TIN8',
    grade: 'Khối 8',
    description:
      'Sắp xếp, lọc dữ liệu bảng tính, trực quan hóa biểu đồ và thực hành an toàn thông tin số.',
    color: '#0D9488',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-01T08:00:00.000Z',
  },
  {
    id: 'subj-aiedu',
    title: 'AI Học Đường',
    code: 'AI-EDU',
    grade: 'Liên môn',
    description:
      'Hiểu đúng bản chất Trí tuệ nhân tạo, kỹ năng đặt câu hỏi (prompt) và đạo đức sử dụng AI trong học tập.',
    color: '#1db97b',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-02T08:00:00.000Z',
  },
  {
    id: 'subj-toan8',
    title: 'Toán học 8',
    code: 'TOAN8',
    grade: 'Khối 8',
    description:
      'Hằng đẳng thức đáng nhớ, phân thức đại số, hàm số bậc nhất và định lý Thalès trong hình học.',
    color: '#2563eb',
    teacherId: 'demo-teacher-2',
    isPublished: true,
    createdAt: '2026-09-03T08:00:00.000Z',
  },
  {
    id: 'subj-eng8',
    title: 'Tiếng Anh 8',
    code: 'ENG8',
    grade: 'Khối 8',
    description:
      'Ngữ pháp trọng tâm, từ vựng học thuật theo chủ điểm và kỹ năng đọc hiểu – viết câu chuẩn xác.',
    color: '#f59e0b',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-04T08:00:00.000Z',
  },
];

export const SEED_LESSONS: Lesson[] = [
  {
    id: 'lesson-tin8-6',
    subjectId: 'subj-tin8',
    title: 'Bài 6: Sắp xếp và lọc dữ liệu trong bảng tính',
    description:
      'Nắm vững thao tác Sort tăng/giảm dần và AutoFilter nhiều điều kiện để trích xuất nhanh thông tin.',
    stage: 'before',
    videoUrl: 'https://drive.google.com/file/d/1JiQU6koXuFSukk5pj7t5MPYQshZxvaVT/view',
    duration: '15 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Mục tiêu bài học
- Hiểu được ý nghĩa của việc **sắp xếp (Sort)** và **lọc (Filter)** khi xử lý bảng dữ liệu lớn.
- Biết sắp xếp tăng dần (A → Z, nhỏ → lớn) hoặc giảm dần (Z → A, lớn → nhỏ) theo một hay nhiều tiêu chí.
- Thực hiện được bộ lọc điều kiện để chọn lọc nhanh các dòng dữ liệu cần quan tâm.

## Quy trình thực hành chuẩn
1. Chọn một ô bất kỳ bên trong bảng dữ liệu (hoặc bôi đen cả bảng có dòng tiêu đề).
2. Vào thẻ **Data → Sort & Filter**.
3. Dùng **Filter** để bật mũi tên lọc ở dòng tiêu đề, sau đó chọn giá trị hoặc điều kiện số (*Number Filters*).

## Lưu ý tránh sai sót
- Không để dòng trống hoặc cột trống cắt ngang bảng dữ liệu trước khi lọc.
- Dữ liệu lọc chỉ **tạm thời ẩn** các hàng không đạt điều kiện, không làm mất dữ liệu gốc.`,
  },
  {
    id: 'lesson-tin8-7',
    subjectId: 'subj-tin8',
    title: 'Bài 7: Trực quan hóa dữ liệu bằng biểu đồ',
    description:
      'Phân biệt biểu đồ cột, biểu đồ đường và biểu đồ tròn để truyền đạt số liệu trực quan nhất.',
    stage: 'class',
    videoUrl: 'https://drive.google.com/file/d/1tLRZrufs1DbPA4YReY62n1NBRwp5B3mq/view',
    duration: '20 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Chọn đúng loại biểu đồ
- **Biểu đồ cột (Column / Bar):** Phù hợp khi muốn so sánh độ lớn giữa các đối tượng, lớp học hoặc danh mục.
- **Biểu đồ đường (Line):** Phù hợp khi thể hiện xu hướng tăng/giảm liên tục theo thời gian (tháng, quý, năm).
- **Biểu đồ tròn (Pie):** Phù hợp khi biểu diễn tỷ lệ phần trăm đóng góp trong một tổng thể (tổng = 100%).

## Yêu cầu trình bày biểu đồ đẹp
- Luôn có **tiêu đề biểu đồ** rõ ràng và chú thích (**Legend**) dễ đọc.
- Tránh chọn quá nhiều lát cắt (trên 7 mục) cho biểu đồ tròn vì sẽ gây rối mắt.`,
  },
  {
    id: 'lesson-tin8-8',
    subjectId: 'subj-tin8',
    title: 'Bài 8: Dự án thực hành An toàn số',
    description:
      'Tổng hợp kỹ năng lọc, xếp hạng và biểu đồ để giải quyết bài toán tuyển chọn ý tưởng An toàn số.',
    stage: 'practice',
    videoUrl: '',
    duration: '25 phút',
    orderIndex: 3,
    isPublished: true,
    content: `## Nhiệm vụ thực hành
- Phân tích bảng đề xuất ý tưởng truyền thông về **An toàn trên không gian mạng**.
- Áp dụng 3 điều kiện lọc: mức độ khả thi, đối tượng thụ hưởng và kinh phí hợp lý.
- Xếp hạng Top 3 ý tưởng xuất sắc nhất và vẽ biểu đồ minh họa điểm đánh giá.`,
  },
  {
    id: 'lesson-ai-1',
    subjectId: 'subj-aiedu',
    title: 'Bài 1: AI là gì? Cách mô hình AI suy luận',
    description:
      'Khám phá khái niệm Trí tuệ nhân tạo, Machine Learning và cách các trợ lý AI tạo sinh hoạt động.',
    stage: 'before',
    videoUrl: '',
    duration: '12 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Trí tuệ nhân tạo (AI) là gì?
AI (Artificial Intelligence) là ngành khoa học máy tính xây dựng các hệ thống có khả năng thực hiện nhiệm vụ vốn đòi hỏi trí thông minh con người như hiểu ngôn ngữ, nhận diện hình ảnh và ra quyết định.

## Điểm mạnh và giới hạn của AI tạo sinh
- **Điểm mạnh:** Tổng hợp ý tưởng nhanh, giải thích khái niệm theo nhiều cấp độ, hỗ trợ luyện tập.
- **Giới hạn:** Có thể mắc lỗi **Ảo giác AI (Hallucination)** — trả lời nghe rất thuyết phục nhưng sai sự thật. Vì vậy học sinh luôn cần đối chiếu với sách giáo khoa và kiến thức trên lớp.`,
  },
  {
    id: 'lesson-ai-2',
    subjectId: 'subj-aiedu',
    title: 'Bài 2: Dùng AI thông minh & Đạo đức học đường',
    description:
      'Phân biệt giữa dùng AI làm gia sư hỗ trợ tư duy với việc lạm dụng sao chép bài làm.',
    stage: 'class',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Nguyên tắc 3Đ khi học cùng AI
1. **Đúng mục đích:** Dùng AI để gợi ý dàn ý, hỏi nguyên nhân sai, hoặc tạo thêm bài tập luyện tập.
2. **Đối chiếu:** Luôn kiểm tra lại phép tính, công thức và dẫn chứng mà AI cung cấp.
3. **Độc lập:** Tự diễn đạt và tự hoàn thành sản phẩm học tập bằng tư duy của chính mình.`,
  },
  {
    id: 'lesson-toan8-1',
    subjectId: 'subj-toan8',
    title: 'Bài 1: Bảy hằng đẳng thức đáng nhớ (Phần 1)',
    description:
      'Nắm chắc bình phương của một tổng, bình phương của một hiệu và hiệu hai bình phương.',
    stage: 'before',
    videoUrl: '',
    duration: '18 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Ba hằng đẳng thức nền tảng
1. **Bình phương của một tổng:** $(a + b)^2 = a^2 + 2ab + b^2$
2. **Bình phương của một hiệu:** $(a - b)^2 = a^2 - 2ab + b^2$
3. **Hiệu hai bình phương:** $a^2 - b^2 = (a - b)(a + b)$

## Ví dụ tính nhanh
- $101^2 = (100 + 1)^2 = 100^2 + 2 \\cdot 100 \\cdot 1 + 1^2 = 10201$
- $99 \\cdot 101 = (100 - 1)(100 + 1) = 100^2 - 1^2 = 9999$`,
  },
  {
    id: 'lesson-toan8-2',
    subjectId: 'subj-toan8',
    title: 'Bài 2: Định lý Thalès trong tam giác',
    description:
      'Hiểu tỉ số đoạn thẳng và cách chứng minh hai đường thẳng song song bằng định lý Thalès đảo.',
    stage: 'class',
    videoUrl: '',
    duration: '20 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Nội dung định lý Thalès thuận
Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng **tương ứng tỉ lệ**.

## Ứng dụng thực tế
- Đo gián tiếp chiều cao cây xanh, cột cờ hoặc bề rộng khúc sông bằng tam giác đồng dạng và bóng nắng.`,
  },
  {
    id: 'lesson-eng8-1',
    subjectId: 'subj-eng8',
    title: 'Unit 1: Leisure Time — Verbs of Liking + V-ing / to-V',
    description:
      'Phân biệt nhóm động từ chỉ sở thích đi kèm danh động từ (gerund) hoặc động từ nguyên mẫu có to.',
    stage: 'before',
    videoUrl: '',
    duration: '14 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Quy tắc sử dụng Verbs of Liking
- **Chỉ đi với V-ing:** *adore, enjoy, fancy, detest, dislike, mind* (Ví dụ: *She enjoys reading science books.*).
- **Đi được với cả V-ing và to-V (nghĩa tương đương):** *like, love, hate, prefer* (Ví dụ: *I love playing / to play badminton.*).

## Cụm từ thường gặp
- *be keen on + V-ing* / *be fond of + V-ing* / *be interested in + V-ing*`,
  },
];

export const SEED_QUIZZES: Quiz[] = [
  {
    id: 'quiz-tin8-1',
    subjectId: 'subj-tin8',
    lessonId: 'lesson-tin8-6',
    title: 'Kiểm tra Bài 6: Sắp xếp & Lọc dữ liệu',
    description: 'Bộ 5 câu trắc nghiệm đánh giá hiểu biết về Sort, Filter và xử lý bảng tính.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      {
        id: 'q-tin8-1',
        quizId: 'quiz-tin8-1',
        questionText: 'Để sắp xếp cột Điểm tổng kết từ cao xuống thấp, ta dùng tùy chọn nào?',
        optionA: 'Sort A to Z (Tăng dần)',
        optionB: 'Sort Z to A / Largest to Smallest (Giảm dần)',
        optionC: 'Filter by Color',
        optionD: 'Merge & Center',
        correctOption: 'B',
        explanation: 'Muốn giá trị lớn nhất lên đầu ta phải sắp xếp giảm dần (Largest to Smallest / Z to A).',
        orderIndex: 1,
      },
      {
        id: 'q-tin8-2',
        quizId: 'quiz-tin8-1',
        questionText: 'Khi lọc dữ liệu (Filter), các dòng KHÔNG thỏa mãn điều kiện sẽ như thế nào?',
        optionA: 'Bị xóa vĩnh viễn khỏi bảng tính',
        optionB: 'Tạm thời bị ẩn đi để tập trung vào dữ liệu đạt điều kiện',
        optionC: 'Tự động chuyển sang màu xám',
        optionD: 'Bị nhân đôi sang sheet mới',
        correctOption: 'B',
        explanation: 'Chế độ Filter chỉ ẩn tạm thời các dòng không thỏa mãn, có thể Clear Filter để hiện lại đầy đủ.',
        orderIndex: 2,
      },
      {
        id: 'q-tin8-3',
        quizId: 'quiz-tin8-1',
        questionText: 'Nếu đặt điều kiện lọc ở cả cột "Lớp = 8A" và cột "Điểm >= 8", kết quả hiển thị là gì?',
        optionA: 'Học sinh lớp 8A HOẶC học sinh có điểm >= 8',
        optionB: 'Chỉ học sinh lớp 8A có điểm >= 8 (thỏa cả hai điều kiện)',
        optionC: 'Tất cả học sinh toàn trường',
        optionD: 'Bảng tính báo lỗi cú pháp',
        correctOption: 'B',
        explanation: 'Lọc trên nhiều cột khác nhau kết hợp theo phép VÀ (AND), phải thỏa mãn đồng thời mọi cột.',
        orderIndex: 3,
      },
      {
        id: 'q-tin8-4',
        quizId: 'quiz-tin8-1',
        questionText: 'Để vẽ biểu đồ thể hiện tỷ lệ phần trăm học sinh Giỏi, Khá, Trung bình của một lớp, loại biểu đồ nào phù hợp nhất?',
        optionA: 'Biểu đồ tròn (Pie Chart)',
        optionB: 'Biểu đồ đường (Line Chart)',
        optionC: 'Biểu đồ tán xạ (Scatter)',
        optionD: 'Bảng thống kê thô',
        correctOption: 'A',
        explanation: 'Biểu đồ tròn chuyên dùng để biểu diễn cơ cấu tỷ lệ phần trăm trong tổng thể 100%.',
        orderIndex: 4,
      },
      {
        id: 'q-tin8-5',
        quizId: 'quiz-tin8-1',
        questionText: 'Trước khi bấm nút Sort & Filter, thao tác chuẩn nhất là gì?',
        optionA: 'Chọn một ô bên ngoài bảng tính',
        optionB: 'Chọn một ô bất kỳ trong bảng dữ liệu có dòng tiêu đề rõ ràng',
        optionC: 'Xóa dòng tiêu đề bảng',
        optionD: 'Ẩn tất cả các cột số',
        correctOption: 'B',
        explanation: 'Chọn ô nằm trong bảng (hoặc bôi đen toàn bảng kèm tiêu đề) giúp phần mềm nhận diện đúng vùng cần sắp xếp/lọc.',
        orderIndex: 5,
      },
    ],
  },
  {
    id: 'quiz-ai-1',
    subjectId: 'subj-aiedu',
    lessonId: 'lesson-ai-1',
    title: 'Kiểm tra Kiến thức & Đạo đức AI',
    description: 'Đánh giá hiểu biết về bản chất AI và cách ứng dụng AI an toàn, trung thực.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      {
        id: 'q-ai-1',
        quizId: 'quiz-ai-1',
        questionText: 'Hành vi nào thể hiện việc dùng AI đúng đắn trong học tập?',
        optionA: 'Chép nguyên văn bài luận AI viết và nộp cho giáo viên',
        optionB: 'Nhờ AI gợi ý dàn ý, giải thích khái niệm khó rồi tự viết bài',
        optionC: 'Tin tuyệt đối mọi số liệu AI tạo ra mà không kiểm tra',
        optionD: 'Gửi dữ liệu riêng tư của bạn bè lên AI công cộng',
        correctOption: 'B',
        explanation: 'AI nên đóng vai trò gia sư gợi ý và giải thích; người học vẫn phải tự suy nghĩ và kiểm chứng.',
        orderIndex: 1,
      },
      {
        id: 'q-ai-2',
        quizId: 'quiz-ai-1',
        questionText: 'Hiện tượng AI trả lời tự tin nhưng thông tin bị sai hoặc tự bịa ra gọi là gì?',
        optionA: 'Ảo giác AI (Hallucination)',
        optionB: 'Ép xung CPU',
        optionC: 'Mã hóa đầu cuối',
        optionD: 'Sao lưu đám mây',
        correctOption: 'A',
        explanation: 'Hallucination là hiện tượng mô hình AI tạo ra thông tin sai lệch nhưng trình bày rất tự nhiên.',
        orderIndex: 2,
      },
      {
        id: 'q-ai-3',
        quizId: 'quiz-ai-1',
        questionText: 'Một câu lệnh (prompt) hiệu quả khi hỏi AI gia sư nên có yếu tố nào?',
        optionA: 'Chỉ gõ một từ duy nhất',
        optionB: 'Nêu rõ bối cảnh bài học, chỗ đang vướng và yêu cầu giải thích từng bước',
        optionC: 'Yêu cầu AI chỉ đưa mỗi đáp án cuối cùng',
        optionD: 'Lặp lại cùng một câu hỏi 10 lần',
        correctOption: 'B',
        explanation: 'Càng cung cấp rõ ngữ cảnh và mục tiêu học tập, câu trả lời của AI càng sát và dễ hiểu.',
        orderIndex: 3,
      },
      {
        id: 'q-ai-4',
        quizId: 'quiz-ai-1',
        questionText: 'Thông tin nào KHÔNG nên nhập vào công cụ AI trực tuyến công khai?',
        optionA: 'Đề bài toán trong sách giáo khoa',
        optionB: 'Mật khẩu tài khoản, số CCCD, địa chỉ nhà riêng',
        optionC: 'Ý tưởng thuyết trình về bảo vệ môi trường',
        optionD: 'Câu hỏi ngữ pháp tiếng Anh',
        correctOption: 'B',
        explanation: 'Tuyệt đối bảo mật thông tin cá nhân nhạy cảm và mật khẩu khi dùng các dịch vụ trực tuyến.',
        orderIndex: 4,
      },
    ],
  },
  {
    id: 'quiz-toan8-1',
    subjectId: 'subj-toan8',
    lessonId: 'lesson-toan8-1',
    title: 'Luyện tập Hằng đẳng thức đáng nhớ',
    description: 'Kiểm tra kỹ năng khai triển, rút gọn và tính nhanh bằng hằng đẳng thức.',
    timeLimitMinutes: 15,
    passScore: 70,
    isPublished: true,
    questions: [
      {
        id: 'q-toan-1',
        quizId: 'quiz-toan8-1',
        questionText: 'Khai triển biểu thức (x + 3)^2 ta được kết quả nào sau đây?',
        optionA: 'x^2 + 3x + 9',
        optionB: 'x^2 + 6x + 9',
        optionC: 'x^2 + 6x + 6',
        optionD: 'x^2 - 6x + 9',
        correctOption: 'B',
        explanation: 'Áp dụng (a + b)^2 = a^2 + 2ab + b^2 với a = x, b = 3 ta có x^2 + 2·x·3 + 9 = x^2 + 6x + 9.',
        orderIndex: 1,
      },
      {
        id: 'q-toan-2',
        quizId: 'quiz-toan8-1',
        questionText: 'Giá trị của biểu thức 55^2 - 45^2 bằng bao nhiêu?',
        optionA: '100',
        optionB: '500',
        optionC: '1000',
        optionD: '2500',
        correctOption: 'C',
        explanation: '55^2 - 45^2 = (55 - 45)(55 + 45) = 10 × 100 = 1000.',
        orderIndex: 2,
      },
      {
        id: 'q-toan-3',
        quizId: 'quiz-toan8-1',
        questionText: 'Biểu thức x^2 - 10x + 25 viết dưới dạng bình phương của một hiệu là:',
        optionA: '(x - 5)^2',
        optionB: '(x + 5)^2',
        optionC: '(x - 25)^2',
        optionD: '(5 - x)^3',
        correctOption: 'A',
        explanation: 'x^2 - 2·x·5 + 5^2 = (x - 5)^2.',
        orderIndex: 3,
      },
      {
        id: 'q-toan-4',
        quizId: 'quiz-toan8-1',
        questionText: 'Biết (2x - 1)^2 = 4x^2 + kx + 1. Giá trị của k là:',
        optionA: '4',
        optionB: '-2',
        optionC: '-4',
        optionD: '2',
        correctOption: 'C',
        explanation: '(2x - 1)^2 = 4x^2 - 2·2x·1 + 1 = 4x^2 - 4x + 1, suy ra k = -4.',
        orderIndex: 4,
      },
    ],
  },
  {
    id: 'quiz-eng8-1',
    subjectId: 'subj-eng8',
    lessonId: 'lesson-eng8-1',
    title: 'Unit 1 Check: Verbs of Liking',
    description: 'Kiểm tra nhanh cấu trúc V-ing / to-V sau các động từ chỉ sở thích.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      {
        id: 'q-eng-1',
        quizId: 'quiz-eng8-1',
        questionText: 'Chọn đáp án đúng: "Minh adores _______ origami in his free time."',
        optionA: 'make',
        optionB: 'making',
        optionC: 'to making',
        optionD: 'made',
        correctOption: 'B',
        explanation: 'Sau động từ "adore" chỉ dùng danh động từ (V-ing).',
        orderIndex: 1,
      },
      {
        id: 'q-eng-2',
        quizId: 'quiz-eng8-1',
        questionText: 'Chọn đáp án đúng: "My sister is very keen _______ learning foreign languages."',
        optionA: 'at',
        optionB: 'in',
        optionC: 'on',
        optionD: 'with',
        correctOption: 'C',
        explanation: 'Cấu trúc cố định: be keen on + V-ing / N (rất thích làm gì).',
        orderIndex: 2,
      },
      {
        id: 'q-eng-3',
        quizId: 'quiz-eng8-1',
        questionText: 'Động từ nào sau đây CHỈ đi với V-ing mà không đi với to-V?',
        optionA: 'love',
        optionB: 'like',
        optionC: 'enjoy',
        optionD: 'prefer',
        correctOption: 'C',
        explanation: 'Love, like, prefer dùng được cả V-ing và to-V, còn "enjoy" chỉ dùng V-ing.',
        orderIndex: 3,
      },
    ],
  },
];

export const SEED_PROGRESS: Record<string, LessonProgress> = {
  'lesson-tin8-6': {
    lessonId: 'lesson-tin8-6',
    completed: true,
    note: 'Nhớ chọn vùng tiêu đề trước khi bật Filter để không bị sót cột.',
    updatedAt: '2026-12-10T09:30:00.000Z',
  },
  'lesson-ai-1': {
    lessonId: 'lesson-ai-1',
    completed: true,
    note: 'Cần đối chiếu số liệu từ AI với sách giáo khoa để tránh lỗi ảo giác AI.',
    updatedAt: '2026-12-11T14:15:00.000Z',
  },
};

export const SEED_ATTEMPTS: QuizAttempt[] = [
  {
    id: 'att-demo-1',
    quizId: 'quiz-tin8-1',
    quizTitle: 'Kiểm tra Bài 6: Sắp xếp & Lọc dữ liệu',
    subjectId: 'subj-tin8',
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
    quizId: 'quiz-ai-1',
    quizTitle: 'Kiểm tra Kiến thức & Đạo đức AI',
    subjectId: 'subj-aiedu',
    subjectTitle: 'AI Học Đường',
    studentName: 'Nguyễn Minh An',
    className: '8A',
    score: 100,
    correctCount: 4,
    totalQuestions: 4,
    timeSpentSeconds: 180,
    submittedAt: '2026-12-11T15:05:00.000Z',
  },
  {
    id: 'att-demo-3',
    quizId: 'quiz-toan8-1',
    quizTitle: 'Luyện tập Hằng đẳng thức đáng nhớ',
    subjectId: 'subj-toan8',
    subjectTitle: 'Toán học 8',
    studentName: 'Lê Bảo Ngọc',
    className: '8A',
    score: 75,
    correctCount: 3,
    totalQuestions: 4,
    timeSpentSeconds: 310,
    submittedAt: '2026-12-11T16:20:00.000Z',
  },
];
