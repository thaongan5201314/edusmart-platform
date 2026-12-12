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
      'Các em từ Khối 6 đến Khối 9 hoàn thành đầy đủ bài giảng và đề kiểm tra thực hành trước Chủ nhật nhé!',
    level: 'info' as const,
    isActive: true,
    createdAt: '2026-12-10T07:00:00.000Z',
  },
];

export const SEED_SUBJECTS: Subject[] = [
  {
    id: 'subj-tin6',
    title: 'Tin học 6',
    code: 'TIN6',
    grade: 'Khối 6',
    description:
      'Thông tin và dữ liệu số, mạng máy tính – Internet, soạn thảo văn bản, sơ đồ tư duy và thuật toán cơ bản.',
    color: '#2B788B',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-01T08:00:00.000Z',
  },
  {
    id: 'subj-tin7',
    title: 'Tin học 7',
    code: 'TIN7',
    grade: 'Khối 7',
    description:
      'Thiết bị vào – ra & hệ điều hành, ứng xử an toàn trên mạng xã hội, bảng tính điện tử, bài trình chiếu và thuật toán tìm kiếm – sắp xếp.',
    color: '#639B6D',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-02T08:00:00.000Z',
  },
  {
    id: 'subj-tin8',
    title: 'Tin học 8',
    code: 'TIN8',
    grade: 'Khối 8',
    description:
      'Sắp xếp, lọc dữ liệu bảng tính, trực quan hóa biểu đồ, đạo đức & an toàn thông tin số và lập trình trực quan.',
    color: '#49BBBD',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-03T08:00:00.000Z',
  },
  {
    id: 'subj-tin9',
    title: 'Tin học 9',
    code: 'TIN9',
    grade: 'Khối 9',
    description:
      'Thế giới kỹ thuật số, đánh giá chất lượng thông tin, phần mềm mô phỏng, bảng tính nâng cao và định hướng nghề nghiệp Tin học.',
    color: '#C44D34',
    teacherId: 'demo-teacher-2',
    isPublished: true,
    createdAt: '2026-09-04T08:00:00.000Z',
  },
];

export const SEED_LESSONS: Lesson[] = [
  {
    id: 'lesson-tin6-1',
    subjectId: 'subj-tin6',
    title: 'Bài 1: Thông tin và dữ liệu',
    description:
      'Phân biệt thông tin với vật mang tin, hiểu quá trình thu nhận – xử lý – lưu trữ và truyền thông tin.',
    stage: 'before',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Phân biệt thông tin và dữ liệu
- **Thông tin** là những gì đem lại hiểu biết cho con người về thế giới xung quanh và về chính bản thân mình.
- **Dữ liệu** là thông tin đã được đưa vào máy tính để lưu trữ và xử lý (dưới dạng văn bản, hình ảnh, âm thanh, con số...).
- **Vật mang tin** là phương tiện dùng để lưu trữ và truyền tải thông tin (giấy, bảng, ổ cứng, thẻ nhớ...).

## Hoạt động xử lý thông tin gồm 4 bước
1. **Thu nhận** thông tin từ môi trường.
2. **Lưu trữ** vào bộ nhớ hoặc vật mang tin.
3. **Xử lý** để tạo ra thông tin mới hữu ích.
4. **Truyền** thông tin tới người nhận.`,
  },
  {
    id: 'lesson-tin6-2',
    subjectId: 'subj-tin6',
    title: 'Bài 2: Mạng máy tính và Internet',
    description:
      'Hiểu cấu trúc mạng máy tính, thiết bị kết nối cơ bản và lợi ích của Internet trong học tập.',
    stage: 'class',
    videoUrl: '',
    duration: '18 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Mạng máy tính là gì?
Hai hay nhiều máy tính và các thiết bị được kết nối để **truyền thông tin cho nhau** tạo thành một mạng máy tính.

## Thành phần cơ bản của mạng
- **Thiết bị đầu cuối:** Máy tính để bàn, laptop, điện thoại thông minh, máy in mạng.
- **Thiết bị kết nối:** Bộ chuyển mạch (Switch), bộ định tuyến không dây (Router Wi-Fi), cáp mạng.
- **Phần mềm mạng:** Trình duyệt web, ứng dụng gửi nhận tệp và giao tiếp trực tuyến.`,
  },
  {
    id: 'lesson-tin7-1',
    subjectId: 'subj-tin7',
    title: 'Bài 1: Thiết bị vào – ra và Hệ điều hành',
    description:
      'Nhận diện đúng thiết bị vào, thiết bị ra và vai trò trung tâm của hệ điều hành trên máy tính.',
    stage: 'before',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Thiết bị vào và thiết bị ra
- **Thiết bị vào (Input):** Thu nhận thông tin đưa vào máy tính như bàn phím, chuột, micro, máy quét.
- **Thiết bị ra (Output):** Đưa thông tin đã xử lý ra ngoài cho con người như màn hình, loa, máy in, máy chiếu.
- **Thiết bị vừa vào vừa ra:** Màn hình cảm ứng.

## Vai trò của Hệ điều hành
- Quản lý phần cứng, bộ nhớ và thiết bị ngoại vi.
- Tổ chức tệp và thư mục gọn gàng, cung cấp giao diện làm việc cho người dùng.`,
  },
  {
    id: 'lesson-tin7-2',
    subjectId: 'subj-tin7',
    title: 'Bài 2: Làm quen với Bảng tính điện tử & Hàm tính toán',
    description:
      'Biết cách nhập công thức và sử dụng các hàm SUM, AVERAGE, MAX, MIN cơ bản.',
    stage: 'class',
    videoUrl: '',
    duration: '20 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Quy tắc viết công thức trong bảng tính
- Mọi công thức và hàm luôn bắt đầu bằng dấu bằng \`=\`.
- Nên sử dụng **địa chỉ ô** (ví dụ \`=B2+C2\`) thay vì gõ số cố định để kết quả tự động cập nhật khi dữ liệu thay đổi.

## Các hàm thống kê cơ bản
- \`=SUM(A1:A5)\`: Tính tổng các giá trị trong vùng chọn.
- \`=AVERAGE(A1:A5)\`: Tính giá trị trung bình cộng.
- \`=MAX(A1:A5)\` / \`=MIN(A1:A5)\`: Tìm giá trị lớn nhất / nhỏ nhất.`,
  },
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
    id: 'lesson-tin9-1',
    subjectId: 'subj-tin9',
    title: 'Bài 1: Thế giới kỹ thuật số & Đánh giá thông tin',
    description:
      'Nhận biết vai trò của công nghệ số trong đời sống và tiêu chí đánh giá độ tin cậy của thông tin trên mạng.',
    stage: 'before',
    videoUrl: '',
    duration: '16 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Đánh giá chất lượng thông tin trực tuyến
Khi tìm kiếm tài liệu học tập trên Internet, học sinh cần kiểm tra theo 4 tiêu chí:
1. **Tính chính xác:** Số liệu có dẫn chứng, cơ sở khoa học hay không.
2. **Tính cập nhật:** Thời điểm đăng tải hoặc chỉnh sửa gần nhất.
3. **Tính khách quan:** Mục đích bài viết là cung cấp kiến thức hay quảng cáo, thiên kiến.
4. **Tính tin cậy của nguồn:** Tác giả, tổ chức giáo dục hoặc cơ quan uy tín phát hành.`,
  },
  {
    id: 'lesson-tin9-2',
    subjectId: 'subj-tin9',
    title: 'Bài 2: Hàm điều kiện IF, COUNTIF, SUMIF & Xác thực dữ liệu',
    description:
      'Ứng dụng các hàm có điều kiện trong bảng tính để tự động phân loại học lực và thống kê ngân sách.',
    stage: 'class',
    videoUrl: '',
    duration: '22 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Bộ ba hàm điều kiện quan trọng ở Tin học 9
- \`=IF(điều_kiện, giá_trị_đúng, giá_trị_sai)\`: Rẽ nhánh kết quả theo điều kiện kiểm tra.
- \`=COUNTIF(vùng_đếm, điều_kiện)\`: Đếm số ô thỏa mãn tiêu chí cho trước.
- \`=SUMIF(vùng_điều_kiện, điều_kiện, vùng_tính_tổng)\`: Cộng giá trị tương ứng với điều kiện lọc.

## Data Validation (Xác thực dữ liệu)
Giúp giới hạn kiểu dữ liệu hợp lệ khi nhập bảng (ví dụ tạo danh sách thả xuống hoặc chặn điểm nhập nhỏ hơn 0 / lớn hơn 10).`,
  },
];

export const SEED_QUIZZES: Quiz[] = [
  {
    id: 'quiz-tin6-1',
    subjectId: 'subj-tin6',
    lessonId: 'lesson-tin6-1',
    title: 'Kiểm tra Tin học 6: Thông tin, Dữ liệu & Internet',
    description: 'Đánh giá kiến thức nền tảng về xử lý thông tin và mạng máy tính lớp 6.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      {
        id: 'q-tin6-1',
        quizId: 'quiz-tin6-1',
        questionText: 'Thiết bị nào sau đây dùng để kết nối các máy tính trong mạng cục bộ (LAN) hoặc phát Wi-Fi?',
        optionA: 'Máy in màu',
        optionB: 'Switch / Router',
        optionC: 'Màn hình máy tính',
        optionD: 'Bàn phím cơ',
        correctOption: 'B',
        explanation: 'Switch và Router là các thiết bị kết nối mạng giúp truyền gói tin giữa các máy tính.',
        orderIndex: 1,
      },
      {
        id: 'q-tin6-2',
        quizId: 'quiz-tin6-1',
        questionText: 'Trong quá trình xử lý thông tin, việc ghi chép kiến thức thầy cô giảng vào vở thuộc hoạt động nào?',
        optionA: 'Lưu trữ thông tin',
        optionB: 'Xóa thông tin',
        optionC: 'Mã hóa mạng',
        optionD: 'Nén phần mềm',
        correctOption: 'A',
        explanation: 'Ghi chép vào vở (vật mang tin) chính là hoạt động lưu trữ thông tin để sử dụng lại sau này.',
        orderIndex: 2,
      },
      {
        id: 'q-tin6-3',
        quizId: 'quiz-tin6-1',
        questionText: 'Đơn vị nhỏ nhất dùng để biểu diễn dữ liệu trong máy tính là gì?',
        optionA: 'Byte',
        optionB: 'Bit',
        optionC: 'Kilobyte',
        optionD: 'Megabyte',
        correctOption: 'B',
        explanation: 'Bit (viết tắt của Binary Digit) chỉ nhận một trong hai giá trị 0 hoặc 1, là đơn vị nhỏ nhất.',
        orderIndex: 3,
      },
    ],
  },
  {
    id: 'quiz-tin7-1',
    subjectId: 'subj-tin7',
    lessonId: 'lesson-tin7-2',
    title: 'Kiểm tra Tin học 7: Thiết bị & Bảng tính cơ bản',
    description: 'Ôn tập phân loại thiết bị vào – ra và cách viết công thức, hàm SUM/AVERAGE.',
    timeLimitMinutes: 12,
    passScore: 70,
    isPublished: true,
    questions: [
      {
        id: 'q-tin7-1',
        quizId: 'quiz-tin7-1',
        questionText: 'Thiết bị nào sau đây vừa là thiết bị vào, vừa là thiết bị ra?',
        optionA: 'Chuột máy tính',
        optionB: 'Loa',
        optionC: 'Màn hình cảm ứng',
        optionD: 'Máy quét (Scanner)',
        correctOption: 'C',
        explanation: 'Màn hình cảm ứng vừa hiển thị hình ảnh ra (Output) vừa nhận thao tác chạm của người dùng (Input).',
        orderIndex: 1,
      },
      {
        id: 'q-tin7-2',
        quizId: 'quiz-tin7-1',
        questionText: 'Để tính trung bình cộng các ô từ C2 đến C10 trong bảng tính, công thức nào đúng?',
        optionA: '=SUM(C2:C10)',
        optionB: '=AVERAGE(C2:C10)',
        optionC: 'AVERAGE(C2:C10)',
        optionD: '=MAX(C2:C10)',
        correctOption: 'B',
        explanation: 'Hàm tính trung bình cộng là AVERAGE và mọi công thức trong bảng tính phải bắt đầu bằng dấu =.',
        orderIndex: 2,
      },
      {
        id: 'q-tin7-3',
        quizId: 'quiz-tin7-1',
        questionText: 'Hành vi nào thể hiện văn hóa ứng xử an toàn trên mạng xã hội?',
        optionA: 'Chia sẻ mật khẩu cho bạn thân cùng lớp',
        optionB: 'Bình luận chế giễu ngoại hình người khác',
        optionC: 'Kiểm chứng thông tin trước khi chia sẻ và tôn trọng quyền riêng tư',
        optionD: 'Nhấp vào mọi đường link trúng thưởng lạ',
        correctOption: 'C',
        explanation: 'Luôn kiểm chứng thông tin và bảo vệ quyền riêng tư của bản thân cũng như người khác trên mạng.',
        orderIndex: 3,
      },
    ],
  },
  {
    id: 'quiz-tin8-1',
    subjectId: 'subj-tin8',
    lessonId: 'lesson-tin8-6',
    title: 'Kiểm tra Bài 6: Sắp xếp & Lọc dữ liệu',
    description: 'Bộ 5 câu trắc nghiệm đánh giá hiểu biết về Sort, Filter và xử lý bảng tính lớp 8.',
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
    id: 'quiz-tin9-1',
    subjectId: 'subj-tin9',
    lessonId: 'lesson-tin9-2',
    title: 'Kiểm tra Tin học 9: Hàm điều kiện & Đánh giá thông tin',
    description: 'Kiểm tra kỹ năng sử dụng hàm IF, COUNTIF, SUMIF và thẩm định thông tin số lớp 9.',
    timeLimitMinutes: 15,
    passScore: 70,
    isPublished: true,
    questions: [
      {
        id: 'q-tin9-1',
        quizId: 'quiz-tin9-1',
        questionText: 'Để đếm số học sinh có điểm Tin học từ 8 trở lên trong vùng D2:D40, ta dùng hàm nào?',
        optionA: '=SUMIF(D2:D40, ">=8")',
        optionB: '=COUNTIF(D2:D40, ">=8")',
        optionC: '=IF(D2:D40 >= 8)',
        optionD: '=AVERAGE(D2:D40)',
        correctOption: 'B',
        explanation: 'Hàm COUNTIF(vùng, điều_kiện) dùng để đếm số ô thỏa mãn điều kiện cho trước.',
        orderIndex: 1,
      },
      {
        id: 'q-tin9-2',
        quizId: 'quiz-tin9-1',
        questionText: 'Công thức =IF(B2>=5, "Đạt", "Chưa đạt") sẽ trả về kết quả gì nếu ô B2 có giá trị 4.5?',
        optionA: 'Đạt',
        optionB: 'Chưa đạt',
        optionC: 'TRUE',
        optionD: 'Báo lỗi #VALUE!',
        correctOption: 'B',
        explanation: 'Vì 4.5 >= 5 là sai (FALSE) nên hàm IF trả về đối số thứ ba là "Chưa đạt".',
        orderIndex: 2,
      },
      {
        id: 'q-tin9-3',
        quizId: 'quiz-tin9-1',
        questionText: 'Tiêu chí nào KHÔNG dùng để đánh giá độ tin cậy của một bài viết khoa học trên Internet?',
        optionA: 'Nguồn đăng tải uy tín hay không',
        optionB: 'Thời gian cập nhật thông tin',
        optionC: 'Bài viết có nhiều màu sắc bắt mắt và quảng cáo nhấp nháy',
        optionD: 'Thông tin có số liệu đối chiếu từ cơ quan chuyên môn',
        correctOption: 'C',
        explanation: 'Giao diện nhiều quảng cáo nhấp nháy không phản ánh chất lượng hay độ chính xác của thông tin.',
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
  'lesson-tin6-1': {
    lessonId: 'lesson-tin6-1',
    completed: true,
    note: 'Phân biệt rõ vật mang tin và thông tin thu nhận được.',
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
    quizId: 'quiz-tin6-1',
    quizTitle: 'Kiểm tra Tin học 6: Thông tin, Dữ liệu & Internet',
    subjectId: 'subj-tin6',
    subjectTitle: 'Tin học 6',
    studentName: 'Lê Bảo Ngọc',
    className: '6A',
    score: 100,
    correctCount: 3,
    totalQuestions: 3,
    timeSpentSeconds: 165,
    submittedAt: '2026-12-11T15:05:00.000Z',
  },
  {
    id: 'att-demo-3',
    quizId: 'quiz-tin9-1',
    quizTitle: 'Kiểm tra Tin học 9: Hàm điều kiện & Đánh giá thông tin',
    subjectId: 'subj-tin9',
    subjectTitle: 'Tin học 9',
    studentName: 'Phạm Bảo Khánh',
    className: '9A',
    score: 100,
    correctCount: 3,
    totalQuestions: 3,
    timeSpentSeconds: 210,
    submittedAt: '2026-12-11T16:20:00.000Z',
  },
];
