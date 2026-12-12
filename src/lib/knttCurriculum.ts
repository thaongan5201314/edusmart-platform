import type { Lesson, Quiz, QuizQuestion, Subject } from '@/types/edu';

export const SUBJ_IDS = {
  TIN6: '11111111-1111-4111-8111-111111111102',
  TIN7: '11111111-1111-4111-8111-111111111103',
  TIN8: '11111111-1111-4111-8111-111111111101',
  TIN9: '11111111-1111-4111-8111-111111111104',
} as const;

export const LESSON_IDS = {
  TIN6_1: '22222222-2222-4222-8222-222222222203',
  TIN6_2: '22222222-2222-4222-8222-222222222206',
  TIN6_3: '22222222-2222-4222-8222-222222222207',
  TIN6_4: '22222222-2222-4222-8222-222222222208',
  TIN6_5: '22222222-2222-4222-8222-222222222209',
  TIN6_6: '22222222-2222-4222-8222-222222222210',
  TIN6_7: '22222222-2222-4222-8222-222222222211',
  TIN6_8: '22222222-2222-4222-8222-222222222212',

  TIN7_1: '22222222-2222-4222-8222-222222222204',
  TIN7_2: '22222222-2222-4222-8222-222222222213',
  TIN7_3: '22222222-2222-4222-8222-222222222214',
  TIN7_4: '22222222-2222-4222-8222-222222222215',
  TIN7_5: '22222222-2222-4222-8222-222222222216',
  TIN7_6: '22222222-2222-4222-8222-222222222217',
  TIN7_7: '22222222-2222-4222-8222-222222222218',
  TIN7_8: '22222222-2222-4222-8222-222222222219',

  TIN8_1: '22222222-2222-4222-8222-222222222220',
  TIN8_2: '22222222-2222-4222-8222-222222222221',
  TIN8_3: '22222222-2222-4222-8222-222222222222',
  TIN8_4: '22222222-2222-4222-8222-222222222201',
  TIN8_5: '22222222-2222-4222-8222-222222222202',
  TIN8_6: '22222222-2222-4222-8222-222222222223',
  TIN8_7: '22222222-2222-4222-8222-222222222224',
  TIN8_8: '22222222-2222-4222-8222-222222222225',

  TIN9_1: '22222222-2222-4222-8222-222222222205',
  TIN9_2: '22222222-2222-4222-8222-222222222226',
  TIN9_3: '22222222-2222-4222-8222-222222222227',
  TIN9_4: '22222222-2222-4222-8222-222222222228',
  TIN9_5: '22222222-2222-4222-8222-222222222229',
  TIN9_6: '22222222-2222-4222-8222-222222222230',
  TIN9_7: '22222222-2222-4222-8222-222222222231',
  TIN9_8: '22222222-2222-4222-8222-222222222232',
} as const;

export const QUIZ_IDS = {
  TIN6_GK1: '33333333-3333-4333-8333-333333333302',
  TIN6_CK1: '33333333-3333-4333-8333-333333333305',
  TIN6_CK2: '33333333-3333-4333-8333-333333333306',

  TIN7_GK1: '33333333-3333-4333-8333-333333333303',
  TIN7_CK1: '33333333-3333-4333-8333-333333333307',
  TIN7_CK2: '33333333-3333-4333-8333-333333333308',

  TIN8_GK1: '33333333-3333-4333-8333-333333333309',
  TIN8_CK1: '33333333-3333-4333-8333-333333333301',
  TIN8_CK2: '33333333-3333-4333-8333-333333333310',

  TIN9_GK1: '33333333-3333-4333-8333-333333333304',
  TIN9_CK1: '33333333-3333-4333-8333-333333333311',
  TIN9_CK2: '33333333-3333-4333-8333-333333333312',
} as const;

function qId(num: number): string {
  return `44444444-4444-4444-8444-${String(num).padStart(2, '0').padStart(12, '4')}`;
}

function makeQuestion(
  num: number,
  quizId: string,
  orderIndex: number,
  questionText: string,
  optionA: string,
  optionB: string,
  optionC: string,
  optionD: string,
  correctOption: 'A' | 'B' | 'C' | 'D',
  explanation: string
): QuizQuestion {
  return {
    id: qId(num),
    quizId,
    questionText,
    optionA,
    optionB,
    optionC,
    optionD,
    correctOption,
    explanation,
    orderIndex,
  };
}

export const KNTT_SUBJECTS: Subject[] = [
  {
    id: SUBJ_IDS.TIN6,
    title: 'Tin học 6',
    code: 'TIN6',
    grade: 'Khối 6',
    description:
      'Bám sát SGK Kết nối tri thức Lớp 6: Thông tin & dữ liệu, mạng máy tính – Internet, tìm kiếm – email, sơ đồ tư duy, soạn thảo văn bản và thuật toán cơ bản.',
    color: '#2B788B',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-01T08:00:00.000Z',
  },
  {
    id: SUBJ_IDS.TIN7,
    title: 'Tin học 7',
    code: 'TIN7',
    grade: 'Khối 7',
    description:
      'Bám sát SGK Kết nối tri thức Lớp 7: Thiết bị vào – ra & hệ điều hành, mạng xã hội – ứng xử số, bảng tính điện tử, bài trình chiếu và thuật toán tìm kiếm – sắp xếp.',
    color: '#639B6D',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-02T08:00:00.000Z',
  },
  {
    id: SUBJ_IDS.TIN8,
    title: 'Tin học 8',
    code: 'TIN8',
    grade: 'Khối 8',
    description:
      'Bám sát SGK Kết nối tri thức Lớp 8: Lược sử công cụ tính toán, thông tin số & đạo đức số, sắp xếp – lọc – biểu đồ, lập trình Scratch và hướng nghiệp.',
    color: '#49BBBD',
    teacherId: 'demo-teacher-1',
    isPublished: true,
    createdAt: '2026-09-03T08:00:00.000Z',
  },
  {
    id: SUBJ_IDS.TIN9,
    title: 'Tin học 9',
    code: 'TIN9',
    grade: 'Khối 9',
    description:
      'Bám sát SGK Kết nối tri thức Lớp 9: Thế giới kĩ thuật số, đánh giá thông tin, pháp lí Internet, phần mềm mô phỏng, bảng tính nâng cao và giải quyết bài toán.',
    color: '#C44D34',
    teacherId: 'demo-teacher-2',
    isPublished: true,
    createdAt: '2026-09-04T08:00:00.000Z',
  },
];

export const KNTT_LESSONS: Lesson[] = [
  // ==================== TIN HỌC 6 (8 BÀI) ====================
  {
    id: LESSON_IDS.TIN6_1,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 1 • Bài 1: Thông tin và dữ liệu',
    description: 'Phân biệt thông tin, dữ liệu và vật mang tin trong học tập và đời sống.',
    stage: 'before',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Mục tiêu bài học
- Phân biệt được **thông tin** với **vật mang tin** và **dữ liệu**.
- Nêu được ví dụ minh họa vai trò của thông tin trong việc ra quyết định.

## Kiến thức trọng tâm
- **Thông tin** là những gì đem lại hiểu biết cho con người về thế giới xung quanh.
- **Vật mang tin** là phương tiện lưu trữ, truyền tải thông tin (tờ giấy, biển báo, ổ đĩa, tệp video...).
- **Dữ liệu** là thông tin được thể hiện dưới dạng chữ, số, hình ảnh, âm thanh để ghi lên vật mang tin hoặc đưa vào máy tính.

## Ghi nhớ nhanh
Cùng một bản tin dự báo thời tiết (thông tin), nếu in ra báo giấy hoặc hiển thị trên màn hình điện thoại thì báo giấy và màn hình chính là vật mang tin.`,
  },
  {
    id: LESSON_IDS.TIN6_2,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 1 • Bài 2–3: Xử lí thông tin & Thông tin trong máy tính',
    description: '4 hoạt động xử lí thông tin, biểu diễn nhị phân (Bit) và đơn vị đo dung lượng dữ liệu.',
    stage: 'before',
    videoUrl: '',
    duration: '18 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nắm vững 4 bước xử lí thông tin và vai trò trung tâm của CPU.
- Hiểu vì sao máy tính dùng dãy bit (0 và 1) để biểu diễn mọi loại dữ liệu.

## Kiến thức trọng tâm
- **4 hoạt động xử lí thông tin:** Thu nhận → Lưu trữ → Xử lí → Truyền thông tin.
- **Số hóa dữ liệu:** Mọi văn bản, âm thanh, hình ảnh trong máy tính đều được mã hóa thành dãy **bit** (ký hiệu \`0\` và \`1\`).
- **Đơn vị đo dung lượng:** \`1 Byte = 8 bit\`, \`1 KB = 1024 Byte\`, kế tiếp là \`MB → GB → TB\`.

## Ví dụ thực tế
Ảnh chụp bằng điện thoại khoảng \`3 MB\` nặng hơn nhiều so với tệp văn bản thuần chỉ vài chục \`KB\`.`,
  },
  {
    id: LESSON_IDS.TIN6_3,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 2 • Bài 4–5: Mạng máy tính và Internet',
    description: 'Thành phần của mạng máy tính, thiết bị kết nối Switch/Router và lợi ích của Internet.',
    stage: 'before',
    videoUrl: '',
    duration: '16 phút',
    orderIndex: 3,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nhận biết thiết bị đầu cuối, thiết bị kết nối và phần mềm mạng.
- Hiểu đặc điểm của mạng không dây và mạng toàn cầu Internet.

## Kiến thức trọng tâm
- **Thiết bị đầu cuối:** Máy tính để bàn, laptop, điện thoại thông minh, máy in mạng.
- **Thiết bị kết nối:** **Switch** (kết nối có dây trong phòng máy/LAN), **Router / Access Point** (định tuyến và phát Wi-Fi), dây cáp mạng.
- **Internet:** Mạng kết nối hàng tỉ máy tính trên toàn cầu, không thuộc quyền sở hữu của riêng cá nhân hay quốc gia nào.

## Ghi nhớ nhanh
Khi máy tính mất kết nối Internet trong phòng thực hành, cần kiểm tra dây mạng / biểu tượng Wi-Fi và đèn tín hiệu trên Router.`,
  },
  {
    id: LESSON_IDS.TIN6_4,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 3 • Bài 6–8: World Wide Web, Tìm kiếm & Thư điện tử',
    description: 'Cách sử dụng trình duyệt, đặt từ khóa tìm kiếm chính xác và gửi nhận Email chuẩn mực.',
    stage: 'class',
    videoUrl: '',
    duration: '20 phút',
    orderIndex: 4,
    isPublished: true,
    content: `## Mục tiêu bài học
- Phân biệt Website, Trang chủ và Siêu liên kết (Hyperlink).
- Biết dùng dấu ngoặc kép \`"..."\` để tìm cụm từ chính xác và gửi Email lịch sự.

## Kiến thức trọng tâm
- **WWW (Mạng thông tin toàn cầu):** Hệ thống các trang siêu văn bản liên kết qua địa chỉ URL trên trình duyệt web.
- **Máy tìm kiếm (Search Engine):** Dùng từ khóa ngắn gọn, rõ nghĩa; đặt cụm từ trong \`"..."\` khi cần khớp chính xác.
- **Thư điện tử (Email):** Cấu trúc \`ten_nguoi_dung@ten_mien\`. Luôn ghi rõ **Tiêu đề (Subject)** và lời chào trước khi đính kèm tệp.

## Lưu ý thực hành
Phân biệt \`To\` (người nhận chính), \`Cc\` (gửi bản sao công khai) và \`Bcc\` (gửi bản sao ẩn danh).`,
  },
  {
    id: LESSON_IDS.TIN6_5,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 4 • Bài 9: An toàn thông tin trên Internet',
    description: 'Nhận diện nguy cơ bắt nạt mạng, mã độc, lừa đảo và quy tắc bảo vệ mật khẩu.',
    stage: 'class',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 5,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nhận biết các rủi ro thường gặp khi lên mạng ở lứa tuổi THCS.
- Thực hành các thói quen bảo vệ tài khoản cá nhân.

## Kiến thức trọng tâm
- **Nguy cơ phổ biến:** Lộ thông tin cá nhân (số điện thoại, địa chỉ nhà), tin nhắn lừa đảo trúng thưởng, liên kết chứa virus/mã độc, bắt nạt qua mạng.
- **Quy tắc mật khẩu an toàn:** Dài tối thiểu 8 kí tự, kết hợp chữ hoa, chữ thường, chữ số và kí tự đặc biệt; không dùng ngày sinh và không chia sẻ cho bạn bè.

## Ghi nhớ nhanh
Khi gặp tin nhắn đe dọa hoặc yêu cầu cung cấp thông tin riêng tư, **không trả lời** và báo ngay cho cha mẹ hoặc thầy cô.`,
  },
  {
    id: LESSON_IDS.TIN6_6,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 5 • Bài 10–11: Sơ đồ tư duy và Định dạng văn bản',
    description: 'Tổ chức ý tưởng bằng sơ đồ tư duy và định dạng kí tự, đoạn văn, trang in gọn đẹp.',
    stage: 'class',
    videoUrl: '',
    duration: '20 phút',
    orderIndex: 6,
    isPublished: true,
    content: `## Mục tiêu bài học
- Vẽ được sơ đồ tư duy gồm chủ đề trung tâm, nhánh chính và nhánh phụ ngắn gọn.
- Thực hiện thành thạo định dạng phông chữ, căn lề đoạn văn và thiết lập khổ giấy.

## Kiến thức trọng tâm
- **Sơ đồ tư duy (Mindmap):** Đặt ý tưởng chính ở giữa, tỏa ra các nhánh dùng **từ khóa ngắn**, kết hợp màu sắc và hình minh họa để ghi nhớ lâu.
- **Định dạng văn bản:**
  - *Định dạng kí tự:* Font chữ, cỡ chữ, in đậm (\`Ctrl+B\`), in nghiêng (\`Ctrl+I\`), màu chữ.
  - *Định dạng đoạn văn:* Căn lề trái/phải/giữa/đều hai bên, khoảng cách dòng.
  - *Định dạng trang:* Hướng giấy đứng (Portrait) / ngang (Landscape) và lề trang (Margins).`,
  },
  {
    id: LESSON_IDS.TIN6_7,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 5 • Bài 12–14: Trình bày bảng & Tìm kiếm thay thế',
    description: 'Tạo bảng dữ liệu trong văn bản, căn chỉnh hàng cột và dùng Find & Replace xử lí nhanh.',
    stage: 'practice',
    videoUrl: '',
    duration: '22 phút',
    orderIndex: 7,
    isPublished: true,
    content: `## Mục tiêu bài học
- Biết tạo bảng biểu, thêm/xóa hàng cột và gộp/tách ô hợp lí.
- Sử dụng công cụ Tìm kiếm và Thay thế (\`Ctrl+H\`) để chỉnh sửa lỗi lặp trong văn bản dài.

## Kiến thức trọng tâm
- **Tạo bảng:** Vào thẻ **Insert → Table**, chọn số cột và số hàng phù hợp.
- **Chỉnh sửa bảng:** Dùng chuột kéo đường biên để đổi độ rộng cột; dùng **Merge Cells** để gộp ô tiêu đề.
- **Tìm và thay thế:** Phím tắt \`Ctrl+F\` để tìm từ khóa, \`Ctrl+H\` để thay thế đồng loạt một cụm từ sai chính tả.`,
  },
  {
    id: LESSON_IDS.TIN6_8,
    subjectId: SUBJ_IDS.TIN6,
    title: 'Chủ đề 6 • Bài 15–17: Thuật toán, Cấu trúc điều khiển & Chương trình',
    description: 'Hiểu khái niệm thuật toán, mô tả bằng liệt kê/sơ đồ khối và 3 cấu trúc điều khiển cơ bản.',
    stage: 'practice',
    videoUrl: '',
    duration: '25 phút',
    orderIndex: 8,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nêu được khái niệm thuật toán (dãy các bước hữu hạn, rõ ràng từ Đầu vào → Đầu ra).
- Phân biệt 3 cấu trúc điều khiển và mối quan hệ giữa thuật toán với chương trình máy tính.

## Kiến thức trọng tâm
- **Sơ đồ khối:** Hình thoi biểu diễn *kiểm tra điều kiện*, hình chữ nhật biểu diễn *xử lí/tính toán*, hình oval biểu diễn *Bắt đầu / Kết thúc*.
- **3 cấu trúc điều khiển:**
  1. **Tuần tự:** Thực hiện lần lượt từng bước từ trên xuống.
  2. **Rẽ nhánh (Nếu ... thì ...):** Chọn hướng đi tùy theo điều kiện đúng hay sai.
  3. **Lặp:** Thực hiện lặp lại một dãy thao tác khi điều kiện còn đúng.`,
  },

  // ==================== TIN HỌC 7 (8 BÀI) ====================
  {
    id: LESSON_IDS.TIN7_1,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 1 • Bài 1–2: Thiết bị vào – ra và Phần mềm máy tính',
    description: 'Phân loại thiết bị vào/ra, phân biệt hệ điều hành với phần mềm ứng dụng.',
    stage: 'before',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Mục tiêu bài học
- Phân biệt rõ thiết bị vào (Input), thiết bị ra (Output) và thiết bị đa chức năng.
- Nêu được chức năng của Hệ điều hành và Phần mềm ứng dụng.

## Kiến thức trọng tâm
- **Thiết bị vào:** Bàn phím, chuột, micro, webcam, máy quét.
- **Thiết bị ra:** Màn hình, loa, tai nghe, máy in, máy chiếu.
- **Vừa vào vừa ra:** Màn hình cảm ứng, ổ đĩa đọc/ghi ngoài.
- **Hệ điều hành (OS):** Quản lí phần cứng, điều phối phần mềm và tổ chức tệp (Windows, Linux, macOS, Android, iOS).
- **Phần mềm ứng dụng:** Phục vụ nhu cầu cụ thể (Word, Excel, trình duyệt web, Scratch...).`,
  },
  {
    id: LESSON_IDS.TIN7_2,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 1 • Bài 3: Quản lí dữ liệu trong máy tính',
    description: 'Tổ chức cây thư mục khoa học, đặt tên tệp đúng quy tắc và phân biệt phần mở rộng tệp.',
    stage: 'before',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Mục tiêu bài học
- Sắp xếp thư mục theo cấu trúc cây hợp lí và tránh mất mát dữ liệu khi thao tác tệp.
- Nhận biết loại tệp thông qua phần mở rộng (.docx, .xlsx, .pptx, .png, .mp4).

## Kiến thức trọng tâm
- **Tên tệp** gồm *phần tên* và *phần mở rộng* ngăn cách bởi dấu chấm (\`.\`). Không dùng các kí tự đặc biệt như \`\\ / : * ? " < > |\` để đặt tên.
- **Sao chép vs Di chuyển:** \`Copy\` giữ nguyên tệp gốc; \`Cut/Move\` chuyển tệp sang vị trí mới.
- **Sao lưu (Backup):** Nên lưu bản dự phòng bài học quan trọng lên USB hoặc dịch vụ đám mây để tránh mất dữ liệu khi máy hỏng.`,
  },
  {
    id: LESSON_IDS.TIN7_3,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 2–3 • Bài 4–5: Mạng xã hội và Ứng xử trên mạng',
    description: 'Đặc điểm của mạng xã hội, giao tiếp văn minh và phòng tránh rủi ro nghiện mạng xã hội.',
    stage: 'before',
    videoUrl: '',
    duration: '16 phút',
    orderIndex: 3,
    isPublished: true,
    content: `## Mục tiêu bài học
- Hiểu tính năng cốt lõi của mạng xã hội và phân biệt nguồn tin chính thống với tin giả.
- Thực hành ứng xử văn minh, tôn trọng bản quyền và kiểm soát thời gian dùng mạng.

## Kiến thức trọng tâm
- **Mạng xã hội:** Cho phép tạo hồ sơ cá nhân, kết bạn, chia sẻ bài viết, bình luận và học nhóm trực tuyến.
- **Ứng xử văn minh trên mạng:**
  - Không đăng thông tin bịa đặt, không công kích hoặc bình luận khiếm nhã.
  - Kiểm chứng nguồn tin trước khi chia sẻ; xin phép trước khi đăng ảnh của người khác.
  - Cân bằng thời gian học tập, vận động thể chất và sử dụng thiết bị số.`,
  },
  {
    id: LESSON_IDS.TIN7_4,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 4 • Bài 6–7: Làm quen bảng tính & Tính toán tự động',
    description: 'Cấu trúc ô/vùng dữ liệu, địa chỉ ô và cách viết công thức tự động cập nhật kết quả.',
    stage: 'class',
    videoUrl: '',
    duration: '20 phút',
    orderIndex: 4,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nhận biết trang tính, cột (A, B, C...), hàng (1, 2, 3...) và địa chỉ ô (ví dụ \`B3\`) hay vùng dữ liệu (\`A1:C5\`).
- Viết được công thức bắt đầu bằng dấu \`=\` sử dụng địa chỉ ô.

## Kiến thức trọng tâm
- **Kiểu dữ liệu cơ bản:** Số (mặc định căn phải), văn bản (căn trái), ngày tháng và công thức.
- **Phép toán trong bảng tính:** Cộng (\`+\`), trừ (\`-\`), nhân (\`*\`), chia (\`/\`), lũy thừa (\`^\`).
- **Lợi ích dùng địa chỉ ô:** Khi thay đổi điểm số ở ô gốc \`C2\`, công thức \`=(C2+D2)/2\` tự động tính lại ngay lập tức mà không cần gõ lại.`,
  },
  {
    id: LESSON_IDS.TIN7_5,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 4 • Bài 8–10: Hàm thống kê & Trình bày hoàn thiện bảng tính',
    description: 'Vận dụng hàm SUM, AVERAGE, MAX, MIN, định dạng số liệu và chuẩn bị in ấn trang tính.',
    stage: 'class',
    videoUrl: '',
    duration: '22 phút',
    orderIndex: 5,
    isPublished: true,
    content: `## Mục tiêu bài học
- Sử dụng thành thạo 4 hàm thống kê cơ bản và sao chép công thức nhanh bằng tay nắm điền.
- Trình bày bảng điểm lớp rõ ràng, căn chỉnh cột và xem trước khi in.

## Kiến thức trọng tâm
- \`=SUM(A1:A10)\`: Tính tổng các số trong vùng chọn.
- \`=AVERAGE(A1:A10)\`: Tính trung bình cộng.
- \`=MAX(A1:A10)\` / \`=MIN(A1:A10)\`: Tìm giá trị lớn nhất / nhỏ nhất.
- **Hoàn thiện bảng tính:** Dùng *Merge & Center* cho tiêu đề bảng, kẻ viền (*Borders*), tô màu nền hàng tiêu đề và kiểm tra *Print Preview* để bảng không bị ngắt trang dở dang.`,
  },
  {
    id: LESSON_IDS.TIN7_6,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 4 • Bài 11–13: Tạo và hoàn thiện Bài trình chiếu',
    description: 'Bố cục trang chiếu hợp lí, chèn hình ảnh – danh sách và hiệu ứng chuyển trang tinh tế.',
    stage: 'class',
    videoUrl: '',
    duration: '20 phút',
    orderIndex: 6,
    isPublished: true,
    content: `## Mục tiêu bài học
- Xây dựng bài trình chiếu có cấu trúc mở đầu, nội dung từng ý và kết luận rõ ràng.
- Chèn hình ảnh minh họa, dùng phân cấp gạch đầu dòng và chọn hiệu ứng vừa phải.

## Kiến thức trọng tâm
- **Nguyên tắc trình chiếu đẹp:** Mỗi slide chỉ nên tập trung 1 ý chính, chữ ngắn gọn (không chép nguyên đoạn văn dài), tương phản chữ/nền cao để cả lớp dễ đọc.
- **Hai loại hiệu ứng:**
  - *Transitions:* Hiệu ứng chuyển tiếp giữa các trang chiếu.
  - *Animations:* Hiệu ứng xuất hiện/nhấn mạnh cho từng đối tượng trên trang chiếu.`,
  },
  {
    id: LESSON_IDS.TIN7_7,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 5 • Bài 14–15: Thuật toán Tìm kiếm tuần tự & Tìm kiếm nhị phân',
    description: 'So sánh nguyên lí tìm kiếm tuần tự từng phần tử và chia đôi khoảng tìm kiếm trên danh sách đã sắp xếp.',
    stage: 'practice',
    videoUrl: '',
    duration: '22 phút',
    orderIndex: 7,
    isPublished: true,
    content: `## Mục tiêu bài học
- Mô tả từng bước thuật toán tìm kiếm tuần tự và tìm kiếm nhị phân.
- Hiểu điều kiện bắt buộc để áp dụng tìm kiếm nhị phân.

## Kiến thức trọng tâm
- **Tìm kiếm tuần tự (Sequential Search):** Kiểm tra lần lượt từ đầu danh sách đến cuối danh sách; dừng lại ngay khi thấy phần tử cần tìm hoặc đã hết danh sách. Áp dụng cho **mọi danh sách**.
- **Tìm kiếm nhị phân (Binary Search):** Chỉ áp dụng khi danh sách **đã được sắp xếp** (tăng dần hoặc giảm dần). Mỗi bước so sánh với phần tử ở giữa để loại bỏ một nửa danh sách, giúp tìm nhanh hơn rất nhiều khi dữ liệu lớn.`,
  },
  {
    id: LESSON_IDS.TIN7_8,
    subjectId: SUBJ_IDS.TIN7,
    title: 'Chủ đề 5 • Bài 16: Thuật toán Sắp xếp',
    description: 'Hiểu tư tưởng thuật toán sắp xếp nổi bọt (Bubble Sort) và sắp xếp chọn (Selection Sort).',
    stage: 'practice',
    videoUrl: '',
    duration: '20 phút',
    orderIndex: 8,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nắm được cách sắp xếp dãy số theo thứ tự tăng dần hoặc giảm dần.
- Mô phỏng từng vòng lặp của thuật toán sắp xếp chọn và sắp xếp nổi bọt.

## Kiến thức trọng tâm
- **Sắp xếp chọn (Selection Sort):** Ở mỗi lượt, tìm phần tử nhỏ nhất trong phần chưa sắp xếp rồi đổi chỗ với phần tử đầu của phần đó.
- **Sắp xếp nổi bọt (Bubble Sort):** So sánh từng cặp phần tử liền kề, nếu ngược thứ tự thì đổi chỗ cho nhau; sau mỗi lượt phần tử lớn nhất (hoặc nhỏ nhất) "nổi" dần về cuối dãy.`,
  },

  // ==================== TIN HỌC 8 (8 BÀI) ====================
  {
    id: LESSON_IDS.TIN8_1,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 1 • Bài 1: Lược sử công cụ tính toán',
    description: 'Từ bàn tính cổ, máy tính cơ học Pascaline đến máy tính điện tử ENIAC và các thế hệ máy tính.',
    stage: 'before',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Mục tiêu bài học
- Trình bày sơ lược lịch sử phát triển công cụ tính toán từ cơ học đến điện tử hiện đại.
- Nhận biết bước ngoặt của ý tưởng máy tính có chương trình lưu trữ sẵn.

## Kiến thức trọng tâm
- **Cột mốc tiêu biểu:** Bàn tính gảy → Máy cộng cơ học *Pascaline* (Blaise Pascal, 1642) → Máy phân tích *Analytical Engine* (Charles Babbage & Ada Lovelace) → Máy tính điện tử *ENIAC* (1946).
- **Xu hướng phát triển:** Từ đèn điện tử chân không cồng kềnh → bóng bán dẫn → mạch tích hợp (IC) → vi xử lí siêu nhỏ, tốc độ cao và tiết kiệm năng lượng.`,
  },
  {
    id: LESSON_IDS.TIN8_2,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 2 • Bài 2–3: Thông tin trong môi trường số & Khai thác thông tin',
    description: 'Đặc điểm thông tin số, kiểm chứng độ tin cậy và khai thác tài nguyên số phục vụ học tập.',
    stage: 'before',
    videoUrl: '',
    duration: '16 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nêu được đặc điểm nổi bật của thông tin trong môi trường số.
- Biết kiểm tra nguồn tin, tác giả và đối chiếu nhiều nguồn để tránh tin giả.

## Kiến thức trọng tâm
- **Đặc điểm thông tin số:** Dễ dàng sao chép – lan truyền nhanh, khó thu hồi hoàn toàn, khối lượng khổng lồ và có thể bị chỉnh sửa sai lệch.
- **Khai thác hiệu quả:** Xác định rõ từ khóa tìm kiếm, ưu tiên trang thông tin chính thống của cơ quan giáo dục/khoa học (\`.edu\`, \`.gov\`, nhà xuất bản uy tín) và kiểm tra ngày đăng tải.`,
  },
  {
    id: LESSON_IDS.TIN8_3,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 3 • Bài 4: Đạo đức và văn hóa trong sử dụng công nghệ kĩ thuật số',
    description: 'Tôn trọng bản quyền tác giả, trích dẫn nguồn trung thực và bảo vệ danh dự người khác trên không gian mạng.',
    stage: 'before',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 3,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nhận biết các hành vi vi phạm đạo đức, pháp luật và bản quyền trong môi trường số.
- Biết cách ghi nguồn khi sử dụng hình ảnh, bài viết hoặc phần mềm của người khác.

## Kiến thức trọng tâm
- **Biểu hiện thiếu văn hóa số:** Đạo văn (sao chép không ghi nguồn), bẻ khóa phần mềm lậu, quay lén/đăng tải thông tin riêng tư khi chưa được đồng ý, phát ngôn thô tục trên mạng.
- **Nguyên tắc vàng:** Trung thực khi trích dẫn tài liệu và hành xử với người khác trên mạng văn minh như ngoài đời thực.`,
  },
  {
    id: LESSON_IDS.TIN8_4,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 4 • Bài 5–6: Sắp xếp và lọc dữ liệu trong bảng tính',
    description: 'Dùng địa chỉ tuyệt đối ($), Sort tăng/giảm dần và AutoFilter nhiều điều kiện trên bảng dữ liệu.',
    stage: 'class',
    videoUrl: 'https://drive.google.com/file/d/1JiQU6koXuFSukk5pj7t5MPYQshZxvaVT/view',
    duration: '18 phút',
    orderIndex: 4,
    isPublished: true,
    content: `## Mục tiêu bài học
- Phân biệt địa chỉ tương đối (\`B2\`) và địa chỉ tuyệt đối (\`$B$2\`) khi sao chép công thức.
- Thực hiện thành thạo **sắp xếp (Sort)** và **lọc dữ liệu (Filter)** theo nhiều tiêu chí.

## Quy trình Sort & Filter chuẩn
1. Chọn một ô bất kì trong bảng dữ liệu có tiêu đề cột rõ ràng (không để hàng/cột trống cắt ngang bảng).
2. Vào thẻ **Data → Sort & Filter**.
3. Dùng **Filter** bật mũi tên lọc ở tiêu đề, kết hợp lọc nhiều cột (kết quả thỏa mãn đồng thời theo phép VÀ).

## Lưu ý tránh sai sót
Dữ liệu lọc chỉ **tạm thời ẩn** các dòng không đạt điều kiện chứ không xóa mất dữ liệu gốc.`,
  },
  {
    id: LESSON_IDS.TIN8_5,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 4 • Bài 7: Trình bày dữ liệu bằng biểu đồ',
    description: 'Chọn đúng biểu đồ cột, biểu đồ đường và biểu đồ tròn để trực quan hóa bảng số liệu.',
    stage: 'class',
    videoUrl: 'https://drive.google.com/file/d/1tLRZrufs1DbPA4YReY62n1NBRwp5B3mq/view',
    duration: '20 phút',
    orderIndex: 5,
    isPublished: true,
    content: `## Chọn đúng loại biểu đồ
- **Biểu đồ cột (Column / Bar):** So sánh độ lớn giữa các nhóm, lớp học hoặc danh mục.
- **Biểu đồ đường (Line):** Thể hiện xu hướng tăng/giảm liên tục theo thời gian (tháng, quý, năm).
- **Biểu đồ tròn (Pie):** Biểu diễn cơ cấu tỷ lệ phần trăm trong một tổng thể (tổng = 100%).

## Yêu cầu trình bày biểu đồ đẹp
- Luôn có **tiêu đề biểu đồ** rõ ràng, nhãn trục và chú thích (**Legend**) dễ đọc.
- Không nên vẽ biểu đồ tròn khi có quá nhiều hạng mục nhỏ lẻ (trên 7 lát cắt).`,
  },
  {
    id: LESSON_IDS.TIN8_6,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 4 • Bài 8a–11a: Soạn thảo văn bản & Trình chiếu nâng cao',
    description: 'Tạo danh sách liệt kê, chèn và căn chỉnh ảnh, Header/Footer đánh số trang và dùng bản mẫu Slide.',
    stage: 'class',
    videoUrl: '',
    duration: '18 phút',
    orderIndex: 6,
    isPublished: true,
    content: `## Mục tiêu bài học
- Trình bày văn bản chuyên nghiệp với danh sách dấu đầu dòng (Bullets), số thứ tự (Numbering) và đầu trang – chân trang.
- Biết sử dụng **Templates / Bản mẫu** để tạo bài trình chiếu đồng bộ nhanh chóng.

## Kiến thức trọng tâm
- **Hình ảnh trong văn bản:** Chọn chế độ *Wrap Text* (Square, Tight, Top and Bottom...) để chữ bao quanh ảnh gọn gàng.
- **Header & Footer:** Chứa tiêu đề chương, tên tác giả và đánh số trang tự động cho toàn bộ tài liệu dài.
- **Bản mẫu trình chiếu:** Định sẵn bảng màu, phông chữ và bố cục nhất quán giúp tiết kiệm thời gian thiết kế.`,
  },
  {
    id: LESSON_IDS.TIN8_7,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 5 • Bài 12–15: Lập trình trực quan Scratch & Gỡ lỗi',
    description: 'Biến và biểu thức trong Scratch, cấu trúc rẽ nhánh – lặp và kĩ thuật tìm – sửa lỗi chương trình.',
    stage: 'practice',
    videoUrl: '',
    duration: '25 phút',
    orderIndex: 7,
    isPublished: true,
    content: `## Mục tiêu bài học
- Sử dụng biến, kiểu dữ liệu (số, xâu kí tự, lôgic) và các phép toán trong Scratch.
- Vận dụng cấu trúc rẽ nhánh thiếu/đủ, vòng lặp có điều kiện và tìm lỗi (Debug) chương trình.

## Kiến thức trọng tâm
- **Biến (Variable):** Dùng để lưu trữ giá trị có thể thay đổi trong khi chương trình chạy (ví dụ biến \`điểm\`, \`thời_gian\`).
- **Cấu trúc điều khiển:** \`Nếu ... thì ...\`, \`Nếu ... thì ... nếu không thì ...\`, \`Lặp lại cho đến khi ...\`.
- **Gỡ lỗi (Debugging):** Chạy thử từng khối lệnh với bộ dữ liệu kiểm thử để phát hiện lỗi cú pháp hoặc lỗi lôgic.`,
  },
  {
    id: LESSON_IDS.TIN8_8,
    subjectId: SUBJ_IDS.TIN8,
    title: 'Chủ đề 6 • Bài 16: Tin học với nghề nghiệp',
    description: 'Khám phá nhóm nghề lập trình, thiết kế đồ họa, quản trị mạng và bình đẳng giới trong lĩnh vực CNTT.',
    stage: 'practice',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 8,
    isPublished: true,
    content: `## Mục tiêu bài học
- Kể tên được một số nghề nghiệp gắn với Tin học và mô tả công việc chính.
- Hiểu rằng mọi người không phân biệt giới tính đều có cơ hội học tập và thành công trong ngành Tin học.

## Kiến thức trọng tâm
- **Một số nghề tiêu biểu:** Kĩ sư phát triển phần mềm, Chuyên viên phân tích dữ liệu, Thiết kế đồ họa & truyền thông đa phương tiện, Quản trị mạng & An toàn thông tin.
- **Năng lực cần rèn luyện ở THCS:** Tư duy lôgic, kĩ năng làm việc nhóm, tiếng Anh chuyên ngành và tinh thần tự học công nghệ mới.`,
  },

  // ==================== TIN HỌC 9 (8 BÀI) ====================
  {
    id: LESSON_IDS.TIN9_1,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 1 • Bài 1: Thế giới kĩ thuật số',
    description: 'Vai trò của bộ xử lí thông tin trong đời sống hiện đại và tác động hai mặt của công nghệ số.',
    stage: 'before',
    videoUrl: '',
    duration: '16 phút',
    orderIndex: 1,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nhận biết sự có mặt của máy tính và bộ vi xử lí nhúng trong các thiết bị thông minh quanh ta.
- Đánh giá đúng mặt tích cực và hạn chế của công nghệ số đối với xã hội.

## Kiến thức trọng tâm
- **Thiết bị có gắn bộ xử lí:** Máy giặt tự động, đồng hồ thông minh, máy chụp X-quang y tế, hệ thống đèn giao thông thông minh, dây chuyền sản xuất tự động.
- **Tác động hai mặt:** Công nghệ số giúp kết nối nhanh, tự động hóa sản xuất và học tập trực tuyến thuận tiện; nhưng cũng đặt ra nguy cơ lệ thuộc thiết bị, rò rỉ dữ liệu và lừa đảo mạng.`,
  },
  {
    id: LESSON_IDS.TIN9_2,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 2 • Bài 2–3: Thông tin & Đánh giá chất lượng thông tin',
    description: '4 tiêu chí vàng đánh giá thông tin trực tuyến: tính mới, tính chính xác, tính đầy đủ và tính sử dụng được.',
    stage: 'before',
    videoUrl: '',
    duration: '18 phút',
    orderIndex: 2,
    isPublished: true,
    content: `## Mục tiêu bài học
- Hiểu vai trò của chất lượng thông tin khi ra quyết định giải quyết vấn đề.
- Vận dụng 4 tiêu chí để thẩm định một bài viết hoặc trang web tìm được.

## 4 tiêu chí đánh giá chất lượng thông tin
1. **Tính mới (Cập nhật):** Thời gian công bố có còn phù hợp hiện tại hay đã lỗi thời.
2. **Tính chính xác:** Số liệu có căn cứ, nguồn trích dẫn rõ ràng, không sai sự thật.
3. **Tính đầy đủ:** Cung cấp đủ khía cạnh cần thiết cho vấn đề đang tìm hiểu, không cắt xén phiến diện.
4. **Tính sử dụng được:** Trình bày dễ hiểu, đúng ngôn ngữ và định dạng người dùng cần.`,
  },
  {
    id: LESSON_IDS.TIN9_3,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 3 • Bài 4: Một số vấn đề pháp lí về sử dụng dịch vụ Internet',
    description: 'Nhận biết các hành vi vi phạm pháp luật trên không gian mạng và trách nhiệm công dân số.',
    stage: 'before',
    videoUrl: '',
    duration: '16 phút',
    orderIndex: 3,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nêu được một số quy định cơ bản của Luật An ninh mạng và Luật Sở hữu trí tuệ liên quan tới học sinh.
- Biết cách phòng tránh và tự bảo vệ trước các hành vi vi phạm pháp luật trên Internet.

## Hành vi bị nghiêm cấm trên không gian mạng
- Đăng tải thông tin xuyên tạc, vu khống, xúc phạm danh dự nhân phẩm người khác.
- Phát tán phần mềm độc hại, tấn công đánh cắp tài khoản hoặc lừa đảo chiếm đoạt tài sản.
- Sao chép, buôn bán trái phép sách, phim, nhạc, phần mềm có bản quyền.`,
  },
  {
    id: LESSON_IDS.TIN9_4,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 4 • Bài 5–6: Tìm hiểu & Khai thác Phần mềm mô phỏng',
    description: 'Vai trò của mô phỏng (PhET, GeoGebra...) trong thí nghiệm ảo Toán – Lí – Hóa – Sinh.',
    stage: 'class',
    videoUrl: '',
    duration: '18 phút',
    orderIndex: 4,
    isPublished: true,
    content: `## Mục tiêu bài học
- Giải thích được vì sao phần mềm mô phỏng giúp việc học khoa học trực quan và an toàn hơn.
- Thực hành thay đổi tham số trên mô phỏng để quan sát quy luật biến đổi.

## Kiến thức trọng tâm
- **Phần mềm mô phỏng** tái tạo hoạt động của sự vật, hiện tượng thực tế trên máy tính (ví dụ: *PhET Interactive Simulations* cho mạch điện/quang học, *GeoGebra* cho hình học động, phần mềm giả lập lái xe).
- **Lợi ích:** Quan sát được quá trình diễn ra quá nhanh hoặc quá chậm, không tốn hóa chất, tránh nguy hiểm và dễ lặp lại nhiều lần.`,
  },
  {
    id: LESSON_IDS.TIN9_5,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 4 • Bài 7–8: Trình bày thông tin trong trao đổi và hợp tác',
    description: 'Kết hợp sơ đồ tư duy, biểu đồ, bảng biểu và tệp đính kèm trực quan khi thảo luận nhóm.',
    stage: 'class',
    videoUrl: '',
    duration: '18 phút',
    orderIndex: 5,
    isPublished: true,
    content: `## Mục tiêu bài học
- Biết chọn công cụ trực quan (sơ đồ tư duy, trang chiếu, biểu đồ) phù hợp mục đích thuyết trình nhóm.
- Biết đính kèm tệp dữ liệu hoặc liên kết bài giảng vào sơ đồ tư duy để trình bày tập trung.

## Kiến thức trọng tâm
- Khi hợp tác làm dự án học tập, nên phân công nhiệm vụ rõ ràng trên tài liệu dùng chung trực tuyến.
- Dùng **sơ đồ tư duy** để khái quát cấu trúc ý tưởng, kết hợp **trang chiếu** hoặc **biểu đồ số liệu** để minh họa bằng chứng thuyết phục.`,
  },
  {
    id: LESSON_IDS.TIN9_6,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 4 • Bài 9a–13a: Bảng tính nâng cao (Validation, COUNTIF, SUMIF, IF)',
    description: 'Xác thực dữ liệu đầu vào và dùng bộ ba hàm điều kiện đếm, tính tổng, phân loại tự động.',
    stage: 'class',
    videoUrl: '',
    duration: '25 phút',
    orderIndex: 6,
    isPublished: true,
    content: `## Mục tiêu bài học
- Thiết lập **Data Validation** để chặn dữ liệu sai quy định ngay khi nhập liệu.
- Sử dụng thành thạo \`COUNTIF\`, \`SUMIF\` và \`IF\` cho bài toán quản lí tài chính gia đình / bảng điểm.

## Bộ hàm điều kiện trọng tâm Lớp 9
- \`=COUNTIF(range, criteria)\`: Đếm số ô trong \`range\` thỏa mãn \`criteria\` (VD: \`=COUNTIF(B2:B20, ">=8")\`).
- \`=SUMIF(range, criteria, [sum_range])\`: Tính tổng các ô ở \`sum_range\` ứng với các dòng thỏa mãn \`criteria\`.
- \`=IF(logical_test, value_if_true, value_if_false)\`: Kiểm tra điều kiện để trả về 1 trong 2 kết quả (VD: \`=IF(C2>=5, "Đạt", "Chưa đạt")\`).`,
  },
  {
    id: LESSON_IDS.TIN9_7,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 5 • Bài 14–16: Giải quyết vấn đề, Bài toán tin học & Lập trình',
    description: 'Quy trình 4 bước giải quyết vấn đề, xác định Input/Output của bài toán tin học và chuyển sang chương trình.',
    stage: 'practice',
    videoUrl: '',
    duration: '24 phút',
    orderIndex: 7,
    isPublished: true,
    content: `## Mục tiêu bài học
- Nắm vững quy trình giải quyết vấn đề và xác định đúng đầu vào (Input) – đầu ra (Output) của bài toán tin học.
- Viết chương trình hoàn chỉnh giải quyết bài toán cụ thể và kiểm thử kết quả.

## Quy trình 4 bước giải quyết vấn đề bằng máy tính
1. **Tìm hiểu vấn đề:** Xác định rõ Input (dữ liệu đã cho) và Output (kết quả cần tìm).
2. **Xây dựng thuật toán:** Chia nhỏ bài toán, thiết kế các bước xử lí bằng mô tả tự nhiên hoặc sơ đồ khối.
3. **Viết chương trình:** Chuyển thuật toán sang câu lệnh của ngôn ngữ lập trình (như Scratch hoặc Python).
4. **Kiểm thử & Hoàn thiện:** Chạy thử với nhiều bộ dữ liệu (kể cả trường hợp biên) và sửa lỗi nếu có.`,
  },
  {
    id: LESSON_IDS.TIN9_8,
    subjectId: SUBJ_IDS.TIN9,
    title: 'Chủ đề 6 • Bài 17: Tin học và thế giới nghề nghiệp',
    description: 'Tìm hiểu đặc thù công việc các ngành Tin học, chọn hướng học tập THPT phù hợp sở thích năng lực.',
    stage: 'practice',
    videoUrl: '',
    duration: '15 phút',
    orderIndex: 8,
    isPublished: true,
    content: `## Mục tiêu bài học
- Tìm hiểu sâu hơn hai nhóm định hướng lớn: **Khoa học máy tính** và **Tin học ứng dụng**.
- Tự đánh giá sở thích, năng lực để định hướng lựa chọn môn Tin học ở bậc THPT hoặc nghề nghiệp tương lai.

## Hai nhánh nghề nghiệp Tin học phổ biến
- **Khoa học máy tính (CS):** Nghiên cứu thuật toán, trí tuệ nhân tạo (AI), kĩ thuật phần mềm, an toàn thông tin.
- **Tin học ứng dụng (ICT):** Thiết kế truyền thông đa phương tiện, quản trị hệ thống thông tin, thương mại điện tử và phân tích nghiệp vụ.`,
  },
];

export const KNTT_QUIZZES: Quiz[] = [
  // ==================== TIN HỌC 6 (3 ĐỀ • 15 CÂU) ====================
  {
    id: QUIZ_IDS.TIN6_GK1,
    subjectId: SUBJ_IDS.TIN6,
    lessonId: LESSON_IDS.TIN6_1,
    title: 'Tin học 6 • Kiểm tra Giữa kì I (Chủ đề 1–2)',
    description: 'Ôn tập Thông tin, Dữ liệu, Bit và Mạng máy tính – Internet (SGK KNTT Lớp 6).',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        3,
        QUIZ_IDS.TIN6_GK1,
        1,
        'Trong quá trình xử lí thông tin, việc ghi chép bài giảng của thầy cô vào vở thuộc hoạt động nào?',
        'Lưu trữ thông tin',
        'Xóa thông tin',
        'Mã hóa mạng',
        'Truyền dữ liệu qua vệ tinh',
        'A',
        'Ghi chép vào vở (vật mang tin) là hoạt động lưu trữ thông tin để sử dụng lại khi ôn tập.'
      ),
      makeQuestion(
        4,
        QUIZ_IDS.TIN6_GK1,
        2,
        'Đơn vị nhỏ nhất dùng để biểu diễn dữ liệu trong máy tính là gì?',
        'Byte',
        'Bit',
        'Kilobyte (KB)',
        'Megabyte (MB)',
        'B',
        'Bit (Binary Digit) chỉ nhận giá trị 0 hoặc 1, là đơn vị nhỏ nhất biểu diễn dữ liệu trong máy tính.'
      ),
      makeQuestion(
        9,
        QUIZ_IDS.TIN6_GK1,
        3,
        'Phát biểu nào sau đây đúng về mối quan hệ giữa Byte và Bit?',
        '1 Byte = 2 Bit',
        '1 Byte = 8 Bit',
        '1 Byte = 1024 Bit',
        '1 Bit = 8 Byte',
        'B',
        'Theo quy ước chuẩn quốc tế, 1 Byte gồm đúng 8 Bit.'
      ),
      makeQuestion(
        10,
        QUIZ_IDS.TIN6_GK1,
        4,
        'Thiết bị nào dùng để kết nối các máy tính trong mạng LAN hoặc phát sóng Wi-Fi?',
        'Máy in màu',
        'Màn hình LCD',
        'Switch / Router',
        'Bàn phím cơ',
        'C',
        'Switch và Router là các thiết bị kết nối mạng giúp truyền gói tin giữa các thiết bị đầu cuối.'
      ),
      makeQuestion(
        11,
        QUIZ_IDS.TIN6_GK1,
        5,
        'Đặc điểm nào dưới đây mô tả đúng về mạng Internet?',
        'Chỉ hoạt động trong phạm vi một trường học',
        'Là mạng máy tính toàn cầu kết nối hàng tỉ máy tính và thiết bị',
        'Thuộc quyền sở hữu độc quyền của một công ty',
        'Chỉ truyền được văn bản, không truyền được âm thanh',
        'B',
        'Internet là mạng toàn cầu công cộng kết nối vô số mạng nhỏ trên khắp thế giới.'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN6_CK1,
    subjectId: SUBJ_IDS.TIN6,
    lessonId: LESSON_IDS.TIN6_5,
    title: 'Tin học 6 • Kiểm tra Cuối kì I (Chủ đề 3–4)',
    description: 'Kiểm tra kĩ năng WWW, Tìm kiếm Internet, Thư điện tử và An toàn thông tin.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        12,
        QUIZ_IDS.TIN6_CK1,
        1,
        'Để máy tìm kiếm trả về kết quả chứa chính xác nguyên cụm từ "Lịch sử Thăng Long", em nên gõ từ khóa như thế nào?',
        '#Lich_su_Thang_Long',
        '"Lịch sử Thăng Long"',
        '(Lịch sử Thăng Long)',
        '*Lịch sử Thăng Long*',
        'B',
        'Đặt cụm từ trong dấu ngoặc kép "..." giúp máy tìm kiếm lọc đúng chính xác thứ tự các từ đó.'
      ),
      makeQuestion(
        13,
        QUIZ_IDS.TIN6_CK1,
        2,
        'Địa chỉ thư điện tử (Email) nào dưới đây viết đúng cú pháp chuẩn?',
        'minhan.gmail.com',
        'minhan@truongthcs.edu.vn',
        '@minhan@gmail.com',
        'minhan truong@edu.vn',
        'B',
        'Địa chỉ Email hợp lệ phải có dạng ten_nguoi_dung@ten_mien, không chứa khoảng trắng và chỉ có một kí tự @.'
      ),
      makeQuestion(
        14,
        QUIZ_IDS.TIN6_CK1,
        3,
        'Khi gửi Email cho nhiều bạn nhưng muốn mỗi bạn không nhìn thấy địa chỉ Email của những người khác, ta điền danh sách người nhận vào mục nào?',
        'To',
        'Cc',
        'Bcc',
        'Subject',
        'C',
        'Bcc (Blind Carbon Copy) dùng để gửi bản sao ẩn danh sách người nhận.'
      ),
      makeQuestion(
        15,
        QUIZ_IDS.TIN6_CK1,
        4,
        'Mật khẩu nào sau đây có độ an toàn cao nhất?',
        '12345678',
        'nguyenvanan',
        '15082012',
        'Tr@ngHoc#2026!',
        'D',
        'Mật khẩu mạnh cần đủ dài (≥ 8 kí tự) và kết hợp chữ hoa, chữ thường, chữ số cùng kí tự đặc biệt.'
      ),
      makeQuestion(
        16,
        QUIZ_IDS.TIN6_CK1,
        5,
        'Nếu nhận được tin nhắn từ người lạ đe dọa hoặc rủ nhấp vào link nhận quà miễn phí, em nên làm gì?',
        'Nhấp vào link để kiểm tra xem có thật không',
        'Gửi mật khẩu tài khoản để xác minh',
        'Không trả lời, không nhấp link và báo ngay cho cha mẹ hoặc thầy cô',
        'Chuyển tiếp đường link cho các bạn trong lớp',
        'C',
        'Tuyệt đối không mở đường link lạ, giữ bình tĩnh và báo người lớn tin cậy hỗ trợ.'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN6_CK2,
    subjectId: SUBJ_IDS.TIN6,
    lessonId: LESSON_IDS.TIN6_8,
    title: 'Tin học 6 • Kiểm tra Cuối kì II (Chủ đề 5–6)',
    description: 'Đánh giá kiến thức Sơ đồ tư duy, Soạn thảo văn bản bảng biểu và Thuật toán lớp 6.',
    timeLimitMinutes: 12,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        17,
        QUIZ_IDS.TIN6_CK2,
        1,
        'Thành phần nào nằm ở vị trí trung tâm của một sơ đồ tư duy?',
        'Tên phần mềm vẽ sơ đồ',
        'Chủ đề chính của bài học / vấn đề',
        'Các ví dụ chi tiết nhất',
        'Danh sách tài liệu tham khảo',
        'B',
        'Chủ đề chính luôn đặt ở trung tâm, từ đó tỏa ra các nhánh lớn và nhánh phụ.'
      ),
      makeQuestion(
        18,
        QUIZ_IDS.TIN6_CK2,
        2,
        'Trong phần mềm soạn thảo văn bản, tổ hợp phím nào dùng để mở nhanh hộp thoại Tìm kiếm và Thay thế?',
        'Ctrl + B',
        'Ctrl + S',
        'Ctrl + H',
        'Ctrl + Z',
        'C',
        'Ctrl + H mở trực tiếp tab Replace (Tìm kiếm và Thay thế); Ctrl + F chỉ mở Tìm kiếm.'
      ),
      makeQuestion(
        19,
        QUIZ_IDS.TIN6_CK2,
        3,
        'Để tạo một bảng mới trong phần mềm soạn thảo văn bản (Word / LibreOffice Writer), ta vào thẻ nào?',
        'Insert → Table',
        'View → Zoom',
        'Review → Spelling',
        'File → Print',
        'A',
        'Thao tác chèn bảng luôn nằm trong nhóm Insert → Table.'
      ),
      makeQuestion(
        20,
        QUIZ_IDS.TIN6_CK2,
        4,
        'Trong sơ đồ khối mô tả thuật toán, hình thoi dùng để biểu diễn bước nào?',
        'Bắt đầu hoặc Kết thúc thuật toán',
        'Thao tác tính toán, xử lí dữ liệu',
        'Kiểm tra điều kiện rẽ nhánh (Đúng / Sai)',
        'Nhập dữ liệu đầu vào',
        'C',
        'Hình thoi biểu diễn điều kiện để quyết định hướng rẽ nhánh Đúng hoặc Sai.'
      ),
      makeQuestion(
        21,
        QUIZ_IDS.TIN6_CK2,
        5,
        'Hoạt động "Nếu trời mưa thì mang áo mưa, ngược lại thì đội mũ" minh họa cho cấu trúc điều khiển nào?',
        'Cấu trúc tuần tự',
        'Cấu trúc rẽ nhánh',
        'Cấu trúc lặp vô hạn',
        'Cấu trúc sắp xếp',
        'B',
        'Việc lựa chọn hành động phụ thuộc vào điều kiện "trời mưa" là ví dụ điển hình của cấu trúc rẽ nhánh.'
      ),
    ],
  },

  // ==================== TIN HỌC 7 (3 ĐỀ • 15 CÂU) ====================
  {
    id: QUIZ_IDS.TIN7_GK1,
    subjectId: SUBJ_IDS.TIN7,
    lessonId: LESSON_IDS.TIN7_1,
    title: 'Tin học 7 • Kiểm tra Giữa kì I (Chủ đề 1–3)',
    description: 'Ôn tập Thiết bị vào–ra, Quản lí tệp/thư mục và Văn hóa ứng xử trên mạng xã hội.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        5,
        QUIZ_IDS.TIN7_GK1,
        1,
        'Thiết bị nào sau đây vừa đóng vai trò thiết bị vào (Input), vừa là thiết bị ra (Output)?',
        'Chuột máy tính',
        'Loa ngoài',
        'Màn hình cảm ứng',
        'Máy quét ảnh (Scanner)',
        'C',
        'Màn hình cảm ứng vừa hiển thị thông tin ra ngoài vừa nhận thao tác chạm từ người dùng.'
      ),
      makeQuestion(
        6,
        QUIZ_IDS.TIN7_GK1,
        2,
        'Phần mềm nào giữ vai trò điều khiển toàn bộ phần cứng và cung cấp môi trường để các phần mềm khác hoạt động?',
        'Phần mềm trình chiếu PowerPoint',
        'Hệ điều hành (Operating System)',
        'Phần mềm gõ tiếng Việt',
        'Trò chơi điện tử',
        'B',
        'Hệ điều hành quản lí phần cứng, bộ nhớ, hệ thống tệp và làm cầu nối cho phần mềm ứng dụng.'
      ),
      makeQuestion(
        22,
        QUIZ_IDS.TIN7_GK1,
        3,
        'Kí tự nào KHÔNG được phép sử dụng khi đặt tên tệp hoặc thư mục trong Windows?',
        'Dấu gạch dưới (_)',
        'Dấu gạch nối (-)',
        'Dấu hỏi (?) hoặc dấu hai chấm (:)',
        'Chữ số từ 0 đến 9',
        'C',
        'Windows cấm các kí tự đặc biệt dành cho hệ thống đường dẫn như \\ / : * ? " < > |.'
      ),
      makeQuestion(
        23,
        QUIZ_IDS.TIN7_GK1,
        4,
        'Biện pháp nào giúp hạn chế nguy cơ mất toàn bộ bài thực hành khi máy tính bất ngờ bị hỏng ổ cứng?',
        'Đổi tên tệp thật dài',
        'Sao lưu (Backup) dự phòng sang USB hoặc lưu trữ đám mây',
        'Xóa hết phần mở rộng của tệp',
        'Tắt máy bằng cách rút thẳng phích cắm',
        'B',
        'Luôn sao lưu các tệp dữ liệu quan trọng ở nhiều nơi an toàn để phòng sự cố phần cứng.'
      ),
      makeQuestion(
        24,
        QUIZ_IDS.TIN7_GK1,
        5,
        'Hành vi nào thể hiện văn hóa ứng xử đúng mực trên mạng xã hội?',
        'Chia sẻ ngay mọi tin giật gân chưa rõ nguồn gốc để câu tương tác',
        'Bình luận chế giễu bài làm của bạn khác',
        'Kiểm chứng thông tin trước khi chia sẻ và tôn trọng quyền riêng tư của người khác',
        'Đăng ảnh riêng tư của bạn cùng lớp khi chưa xin phép',
        'C',
        'Công dân số văn minh cần kiểm chứng thông tin và tôn trọng danh dự, quyền riêng tư của mọi người.'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN7_CK1,
    subjectId: SUBJ_IDS.TIN7,
    lessonId: LESSON_IDS.TIN7_5,
    title: 'Tin học 7 • Kiểm tra Cuối kì I (Chủ đề 4 • Bảng tính & Trình chiếu)',
    description: 'Kiểm tra công thức bảng tính, hàm SUM/AVERAGE/MAX/MIN và kĩ năng trình chiếu.',
    timeLimitMinutes: 12,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        25,
        QUIZ_IDS.TIN7_CK1,
        1,
        'Để tính trung bình cộng giá trị các ô từ C2 đến C10 trong bảng tính, công thức nào viết đúng?',
        '=SUM(C2:C10)',
        '=AVERAGE(C2:C10)',
        'AVERAGE(C2:C10)',
        '=MAX(C2:C10)',
        'B',
        'Hàm tính trung bình cộng là AVERAGE và mọi công thức trong bảng tính phải bắt đầu bằng dấu =.'
      ),
      makeQuestion(
        26,
        QUIZ_IDS.TIN7_CK1,
        2,
        'Vì sao nên dùng địa chỉ ô (ví dụ =B2+C2) thay vì nhập số trực tiếp vào công thức?',
        'Để bảng tính nhiều màu sắc hơn',
        'Để kết quả tự động cập nhật khi số liệu ở ô B2 hoặc C2 thay đổi',
        'Vì bảng tính không cho phép cộng hai số trực tiếp',
        'Để ẩn công thức khỏi người xem',
        'B',
        'Sử dụng địa chỉ ô giúp bảng tính tự động tính lại toàn bộ kết quả khi dữ liệu đầu vào thay đổi.'
      ),
      makeQuestion(
        27,
        QUIZ_IDS.TIN7_CK1,
        3,
        'Nếu vùng A1:A4 lần lượt chứa các số 6, 9, 5, 8 thì công thức =MAX(A1:A4)+MIN(A1:A4) cho kết quả bao nhiêu?',
        '11',
        '14',
        '15',
        '28',
        'B',
        'MAX(A1:A4) = 9 và MIN(A1:A4) = 5, do đó 9 + 5 = 14.'
      ),
      makeQuestion(
        28,
        QUIZ_IDS.TIN7_CK1,
        4,
        'Để gộp nhiều ô tiêu đề liền kề và căn chữ vào chính giữa bảng điểm, ta chọn nút lệnh nào?',
        'Wrap Text',
        'Merge & Center',
        'Sort A to Z',
        'Format Painter',
        'B',
        'Nút Merge & Center dùng để trộn các ô đang chọn thành một ô lớn và căn giữa nội dung.'
      ),
      makeQuestion(
        29,
        QUIZ_IDS.TIN7_CK1,
        5,
        'Nguyên tắc nào giúp trang chiếu (Slide) đạt hiệu quả truyền đạt tốt nhất trước lớp?',
        'Chép toàn bộ văn bản dài từ sách giáo khoa lên một slide',
        'Dùng thật nhiều cỡ chữ nhỏ và màu sắc tương phản thấp',
        'Tóm tắt ý chính ngắn gọn theo gạch đầu dòng, kết hợp hình minh họa và tương phản rõ',
        'Gắn mọi hiệu ứng xoay chuyển liên tục cho từng chữ cái',
        'C',
        'Slide chuẩn cần súc tích, cỡ chữ đủ lớn, tương phản tốt và dùng hình ảnh minh họa hợp lí.'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN7_CK2,
    subjectId: SUBJ_IDS.TIN7,
    lessonId: LESSON_IDS.TIN7_7,
    title: 'Tin học 7 • Kiểm tra Cuối kì II (Chủ đề 5 • Thuật toán tìm kiếm & sắp xếp)',
    description: 'Kiểm tra thuật toán tìm kiếm tuần tự, tìm kiếm nhị phân và thuật toán sắp xếp lớp 7.',
    timeLimitMinutes: 12,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        30,
        QUIZ_IDS.TIN7_CK2,
        1,
        'Điều kiện tiên quyết để có thể áp dụng Thuật toán tìm kiếm nhị phân là gì?',
        'Danh sách phải có số lượng phần tử chẵn',
        'Danh sách phải được sắp xếp sẵn theo thứ tự (tăng dần hoặc giảm dần)',
        'Danh sách chỉ chứa các số âm',
        'Không cần điều kiện gì',
        'B',
        'Tìm kiếm nhị phân chỉ đúng khi danh sách đã được sắp xếp để có thể loại bỏ một nửa ở mỗi bước.'
      ),
      makeQuestion(
        31,
        QUIZ_IDS.TIN7_CK2,
        2,
        'Khi tìm số 19 bằng Tìm kiếm tuần tự trên dãy [4, 8, 12, 19, 25], cần thực hiện bao nhiêu phép so sánh?',
        '1 lần',
        '2 lần',
        '4 lần',
        '5 lần',
        'C',
        'Tìm kiếm tuần tự kiểm tra từ đầu dãy: 4 (1), 8 (2), 12 (3), 19 (4 — tìm thấy!).'
      ),
      makeQuestion(
        32,
        QUIZ_IDS.TIN7_CK2,
        3,
        'Trên danh sách đã sắp xếp [2, 5, 9, 14, 21, 30, 42], bước đầu tiên của Tìm kiếm nhị phân sẽ so sánh giá trị cần tìm với phần tử nào?',
        'Phần tử đầu tiên (2)',
        'Phần tử chính giữa (14)',
        'Phần tử cuối cùng (42)',
        'Ngẫu nhiên một số bất kì',
        'B',
        'Dãy có 7 phần tử nên phần tử chính giữa là vị trí thứ 4 có giá trị 14.'
      ),
      makeQuestion(
        33,
        QUIZ_IDS.TIN7_CK2,
        4,
        'Thuật toán nào hoạt động bằng cách liên tục so sánh hai phần tử liền kề và đổi chỗ nếu chúng đứng sai thứ tự?',
        'Tìm kiếm tuần tự',
        'Sắp xếp nổi bọt (Bubble Sort)',
        'Tìm kiếm nhị phân',
        'Lọc dữ liệu tự động',
        'B',
        'Bubble Sort so sánh và hoán đổi từng cặp kề nhau để phần tử cực trị dần "nổi" về cuối.'
      ),
      makeQuestion(
        34,
        QUIZ_IDS.TIN7_CK2,
        5,
        'Với danh sách 1000 tên học sinh chưa theo thứ tự bảng chữ cái, muốn tìm một bạn tên "Huy", cách nào đúng và khả thi ngay lập tức?',
        'Dùng tìm kiếm nhị phân trực tiếp không cần sắp xếp',
        'Dùng tìm kiếm tuần tự (hoặc sắp xếp danh sách trước rồi tìm nhị phân)',
        'Xóa bớt một nửa danh sách',
        'Chỉ kiểm tra 10 bạn đầu tiên',
        'B',
        'Danh sách chưa sắp xếp không thể chạy tìm kiếm nhị phân trực tiếp; phải dùng tìm kiếm tuần tự hoặc sắp xếp trước.'
      ),
    ],
  },

  // ==================== TIN HỌC 8 (3 ĐỀ • 15 CÂU) ====================
  {
    id: QUIZ_IDS.TIN8_GK1,
    subjectId: SUBJ_IDS.TIN8,
    lessonId: LESSON_IDS.TIN8_1,
    title: 'Tin học 8 • Kiểm tra Giữa kì I (Chủ đề 1–3)',
    description: 'Ôn tập Lược sử công cụ tính toán, Khai thác thông tin số và Đạo đức số lớp 8.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        35,
        QUIZ_IDS.TIN8_GK1,
        1,
        'Nhà toán học nào được biết đến là người chế tạo chiếc máy tính cơ học Pascaline năm 1642?',
        'Charles Babbage',
        'Blaise Pascal',
        'Alan Turing',
        'Tim Berners-Lee',
        'B',
        'Blaise Pascal sáng chế máy tính cơ học Pascaline để thực hiện phép cộng trừ hỗ trợ cha tính thuế.'
      ),
      makeQuestion(
        36,
        QUIZ_IDS.TIN8_GK1,
        2,
        'Đặc điểm nào của thông tin trong môi trường số khiến chúng ta phải đặc biệt thận trọng trước khi đăng tải?',
        'Thông tin số biến mất sau 5 giây',
        'Thông tin số dễ sao chép, lan truyền rất nhanh và khó thu hồi hoàn toàn',
        'Chỉ một máy tính duy nhất đọc được',
        'Không thể chỉnh sửa nội dung số',
        'B',
        'Khi thông tin đưa lên mạng, người khác có thể sao lưu và phát tán tức thì nên khó xóa sạch dấu vết.'
      ),
      makeQuestion(
        37,
        QUIZ_IDS.TIN8_GK1,
        3,
        'Để kiểm chứng một tin tức y tế lan truyền trên mạng xã hội, cách làm nào đáng tin cậy nhất?',
        'Tin ngay nếu bài viết có nhiều lượt thích (Like)',
        'Đối chiếu trên trang web chính thức của Bộ Y tế hoặc bệnh viện uy tín',
        'Chỉ đọc phần tiêu đề giật gân',
        'Hỏi ý kiến một tài khoản ẩn danh',
        'B',
        'Số lượt Like không bảo đảm sự thật; cần đối chiếu nguồn chính thống (.gov, tổ chức chuyên môn).'
      ),
      makeQuestion(
        38,
        QUIZ_IDS.TIN8_GK1,
        4,
        'Hành vi nào dưới đây vi phạm bản quyền và đạo đức trong môi trường số?',
        'Trích dẫn nguồn tác giả khi dùng đoạn văn tham khảo',
        'Sử dụng hình ảnh được cấp phép mở miễn phí và ghi tên tác giả',
        'Sao chép bài thuyết trình của người khác rồi xóa tên tác giả, nhận là của mình',
        'Mua phần mềm bản quyền phục vụ học tập',
        'C',
        'Đạo văn và mạo nhận sản phẩm trí tuệ của người khác là hành vi vi phạm đạo đức và pháp luật về bản quyền.'
      ),
      makeQuestion(
        39,
        QUIZ_IDS.TIN8_GK1,
        5,
        'Khi sử dụng phần mềm chỉnh sửa ảnh hoặc video để làm báo tường lớp, nguyên tắc văn hóa nào cần tuân thủ?',
        'Chỉnh sửa ảnh dìm hàng bạn bè rồi đăng công khai cho vui',
        'Không ghép ảnh bôi nhọ danh dự người khác và xin phép trước khi đăng ảnh của họ',
        'Tự ý đăng tải thông tin cá nhân kèm số điện thoại bạn bè',
        'Lấy phần mềm lậu chứa mã độc từ trang lạ',
        'B',
        'Tôn trọng hình ảnh cá nhân, danh dự và sự đồng ý của người trong ảnh là chuẩn mực văn hóa số.'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN8_CK1,
    subjectId: SUBJ_IDS.TIN8,
    lessonId: LESSON_IDS.TIN8_4,
    title: 'Tin học 8 • Kiểm tra Bài 5–7: Sort, Filter & Biểu đồ',
    description: 'Bộ 5 câu trắc nghiệm đánh giá hiểu biết về Sort, Filter và trình bày biểu đồ lớp 8.',
    timeLimitMinutes: 10,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        1,
        QUIZ_IDS.TIN8_CK1,
        1,
        'Để sắp xếp cột Điểm trung bình theo thứ tự từ cao xuống thấp, em chọn thao tác nào?',
        'Sort A to Z / Tăng dần',
        'Sort Largest to Smallest (Z to A) / Giảm dần',
        'AutoFilter theo màu sắc',
        'Xóa các dòng có điểm thấp',
        'B',
        'Sắp xếp từ cao xuống thấp là sắp xếp giảm dần (Largest to Smallest / Z to A).'
      ),
      makeQuestion(
        2,
        QUIZ_IDS.TIN8_CK1,
        2,
        'Khi bật chế độ Lọc (Filter) trong bảng tính, điều gì xảy ra với các hàng không thỏa mãn điều kiện?',
        'Bị xóa vĩnh viễn khỏi tệp',
        'Bị đổi sang màu đỏ',
        'Chỉ tạm thời bị ẩn đi để dễ quan sát dữ liệu cần tìm',
        'Được chuyển sang trang tính mới',
        'C',
        'Lọc dữ liệu chỉ tạm thời ẩn các hàng không thỏa điều kiện, dữ liệu gốc vẫn còn nguyên.'
      ),
      makeQuestion(
        40,
        QUIZ_IDS.TIN8_CK1,
        3,
        'Nếu đặt điều kiện lọc ở cả cột "Lớp = 8A" và cột "Điểm >= 8", kết quả hiển thị là gì?',
        'Học sinh lớp 8A HOẶC học sinh có điểm >= 8',
        'Chỉ học sinh lớp 8A có điểm >= 8 (thỏa cả hai điều kiện)',
        'Tất cả học sinh toàn trường',
        'Bảng tính báo lỗi cú pháp',
        'B',
        'Lọc trên nhiều cột khác nhau kết hợp theo phép VÀ (AND), phải thỏa mãn đồng thời mọi điều kiện.'
      ),
      makeQuestion(
        41,
        QUIZ_IDS.TIN8_CK1,
        4,
        'Để biểu diễn cơ cấu tỷ lệ phần trăm học sinh Giỏi, Khá, Trung bình của một lớp, loại biểu đồ nào phù hợp nhất?',
        'Biểu đồ tròn (Pie Chart)',
        'Biểu đồ đường (Line Chart)',
        'Biểu đồ tán xạ (Scatter)',
        'Bảng thống kê thô',
        'A',
        'Biểu đồ tròn chuyên dùng để biểu diễn tỷ lệ phần trăm đóng góp trong tổng thể 100%.'
      ),
      makeQuestion(
        42,
        QUIZ_IDS.TIN8_CK1,
        5,
        'Trong công thức bảng tính, kí hiệu địa chỉ tuyệt đối (cố định cả cột B và hàng 2 khi sao chép) được viết như thế nào?',
        'B2',
        '$B2',
        'B$2',
        '$B$2',
        'D',
        'Đặt dấu $ trước cả tên cột và số hàng ($B$2) để cố định địa chỉ ô khi kéo sao chép công thức.'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN8_CK2,
    subjectId: SUBJ_IDS.TIN8,
    lessonId: LESSON_IDS.TIN8_7,
    title: 'Tin học 8 • Kiểm tra Cuối kì II (Chủ đề 5–6 • Scratch & Hướng nghiệp)',
    description: 'Kiểm tra lập trình trực quan Scratch (biến, rẽ nhánh, lặp, gỡ lỗi) và nghề nghiệp Tin học.',
    timeLimitMinutes: 12,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        43,
        QUIZ_IDS.TIN8_CK2,
        1,
        'Trong ngôn ngữ lập trình Scratch, "Biến" (Variable) được dùng để làm gì?',
        'Chỉ để đổi hình nền sân khấu',
        'Lưu trữ giá trị dữ liệu có thể thay đổi trong quá trình chương trình chạy',
        'Tắt âm thanh của máy tính',
        'Xóa vĩnh viễn nhân vật',
        'B',
        'Biến là tên gọi của vùng nhớ lưu dữ liệu (như điểm số, số bước, tên người chơi) và thay đổi được khi chạy.'
      ),
      makeQuestion(
        44,
        QUIZ_IDS.TIN8_CK2,
        2,
        'Trong Scratch, biểu thức lôgic `(5 > 3) và (10 < 8)` trả về giá trị nào?',
        'Đúng (True)',
        'Sai (False)',
        '15',
        'Báo lỗi chia cho 0',
        'B',
        'Phép VÀ chỉ đúng khi cả hai điều kiện đều đúng; vì 10 < 8 là Sai nên cả biểu thức trả về Sai.'
      ),
      makeQuestion(
        45,
        QUIZ_IDS.TIN8_CK2,
        3,
        'Khối lệnh "Lặp lại cho đến khi <điều kiện>" dừng lại khi nào?',
        'Ngay khi điều kiện trở thành Đúng (True)',
        'Khi điều kiện luôn Sai',
        'Sau đúng 1 bước duy nhất trong mọi trường hợp',
        'Không bao giờ dừng',
        'A',
        'Vòng lặp có điều kiện "Repeat until" thực hiện thân vòng lặp cho tới lúc điều kiện kiểm tra đúng thì dừng.'
      ),
      makeQuestion(
        46,
        QUIZ_IDS.TIN8_CK2,
        4,
        'Hoạt động chạy thử chương trình với các bộ dữ liệu kiểm thử để phát hiện và sửa sai sót được gọi là gì?',
        'Nén dữ liệu',
        'Gỡ lỗi (Debugging)',
        'Cài đặt hệ điều hành',
        'Mã hóa đường truyền',
        'B',
        'Gỡ lỗi (Debug) là quá trình tìm nguyên nhân chương trình chạy sai kết quả mong muốn và chỉnh sửa lại.'
      ),
      makeQuestion(
        47,
        QUIZ_IDS.TIN8_CK2,
        5,
        'Nhận định nào sau đây ĐÚNG về nghề nghiệp trong lĩnh vực Tin học?',
        'Chỉ nam giới mới phù hợp làm lập trình và công nghệ thông tin',
        'Cả nam và nữ đều có thể theo đuổi thành công các nghề nghiệp Tin học nếu có đam mê và rèn luyện',
        'Ngành Tin học chỉ có duy nhất công việc sửa máy in',
        'Học Tin học không cần kĩ năng làm việc nhóm',
        'B',
        'Lĩnh vực Tin học mở rộng bình đẳng cho mọi giới tính với rất nhiều vị trí công việc sáng tạo.'
      ),
    ],
  },

  // ==================== TIN HỌC 9 (3 ĐỀ • 15 CÂU) ====================
  {
    id: QUIZ_IDS.TIN9_GK1,
    subjectId: SUBJ_IDS.TIN9,
    lessonId: LESSON_IDS.TIN9_1,
    title: 'Tin học 9 • Kiểm tra Giữa kì I (Chủ đề 1–3)',
    description: 'Đánh giá hiểu biết về Thế giới kĩ thuật số, Đánh giá thông tin và Pháp lí Internet lớp 9.',
    timeLimitMinutes: 12,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        7,
        QUIZ_IDS.TIN9_GK1,
        1,
        'Trong đời sống hiện đại, ví dụ nào dưới đây cho thấy máy tính / bộ xử lí thông tin được tích hợp trong thiết bị gia dụng?',
        'Cái bàn gỗ học tập thông thường',
        'Máy giặt thông minh tự cân quần áo và điều chỉnh lượng nước, thời gian giặt',
        'Quyển sách giáo khoa in giấy',
        'Chiếc thước kẻ bằng nhựa',
        'B',
        'Máy giặt thông minh có gắn bộ vi xử lí để đọc cảm biến khối lượng và điều khiển chu trình giặt.'
      ),
      makeQuestion(
        8,
        QUIZ_IDS.TIN9_GK1,
        2,
        'Tiêu chí nào KHÔNG dùng để đánh giá độ tin cậy của một bài viết khoa học trên Internet?',
        'Nguồn đăng tải uy tín hay không',
        'Thời gian cập nhật thông tin',
        'Bài viết có nhiều màu sắc bắt mắt và quảng cáo nhấp nháy',
        'Thông tin có số liệu đối chiếu từ cơ quan chuyên môn',
        'C',
        'Giao diện quảng cáo nhấp nháy không phản ánh chất lượng, tính chính xác hay tính cập nhật của thông tin.'
      ),
      makeQuestion(
        48,
        QUIZ_IDS.TIN9_GK1,
        3,
        'Bốn tiêu chí đánh giá chất lượng thông tin gồm: Tính mới, Tính chính xác, Tính đầy đủ và tiêu chí nào nữa?',
        'Tính giật gân',
        'Tính sử dụng được',
        'Tính dài dòng',
        'Tính bảo mật tuyệt đối',
        'B',
        'SGK Tin học 9 KNTT nêu 4 tiêu chí chất lượng thông tin: Tính mới, Tính chính xác, Tính đầy đủ, Tính sử dụng được.'
      ),
      makeQuestion(
        49,
        QUIZ_IDS.TIN9_GK1,
        4,
        'Hành vi nào sau đây VI PHẠM pháp luật về sử dụng dịch vụ Internet?',
        'Tìm tài liệu ôn thi trên trang chính thức của Sở GD&ĐT',
        'Đăng bài viết bịa đặt, bôi nhọ danh dự của thầy cô hoặc bạn học trên mạng xã hội',
        'Gửi bài tập qua hệ thống học trực tuyến của nhà trường',
        'Cài đặt phần mềm diệt virus có bản quyền',
        'B',
        'Xúc phạm nhân phẩm, danh dự và tung tin sai sự thật trên không gian mạng là hành vi vi phạm pháp luật.'
      ),
      makeQuestion(
        50,
        QUIZ_IDS.TIN9_GK1,
        5,
        'Khi sử dụng phần mềm bản quyền miễn phí hoặc tài liệu chia sẻ công khai trên mạng, người dùng cần làm gì?',
        'Bẻ khóa để bán lại kiếm tiền',
        'Tuân thủ đúng điều khoản giấy phép sử dụng mà tác giả quy định',
        'Xóa tên tác giả gốc',
        'Phát tán kèm tệp quảng cáo độc hại',
        'B',
        'Ngay cả với phần mềm miễn phí hoặc tài nguyên mở, vẫn phải tôn trọng điều khoản bản quyền của tác giả.'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN9_CK1,
    subjectId: SUBJ_IDS.TIN9,
    lessonId: LESSON_IDS.TIN9_6,
    title: 'Tin học 9 • Kiểm tra Cuối kì I (Chủ đề 4 • Mô phỏng & Bảng tính nâng cao)',
    description: 'Kiểm tra Phần mềm mô phỏng, Data Validation và các hàm điều kiện COUNTIF, SUMIF, IF.',
    timeLimitMinutes: 15,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        51,
        QUIZ_IDS.TIN9_CK1,
        1,
        'Ưu điểm lớn nhất của phần mềm mô phỏng thí nghiệm (như PhET) trong học tập khoa học là gì?',
        'Giúp học sinh thay đổi tham số trực quan, an toàn và thực hiện nhiều lần không tốn vật tư',
        'Không cần máy tính hay điện thoại vẫn chạy được',
        'Thay thế hoàn toàn mọi bài kiểm tra viết',
        'Chỉ vẽ được hình chữ nhật tĩnh',
        'A',
        'Phần mềm mô phỏng cho phép quan sát hiện tượng trừu tượng, thử nghiệm an toàn với chi phí thấp.'
      ),
      makeQuestion(
        52,
        QUIZ_IDS.TIN9_CK1,
        2,
        'Công cụ Data Validation trong phần mềm bảng tính được dùng nhằm mục đích gì?',
        'Tô màu nền ngẫu nhiên cho toàn bộ trang tính',
        'Giới hạn và kiểm soát giá trị hợp lệ khi nhập dữ liệu vào ô tính',
        'Xóa tất cả công thức trong bảng',
        'Chuyển bảng tính thành tệp âm thanh',
        'B',
        'Data Validation ngăn người dùng nhập sai loại dữ liệu (ví dụ chỉ cho nhập điểm từ 0 đến 10 hoặc chọn từ danh sách).'
      ),
      makeQuestion(
        53,
        QUIZ_IDS.TIN9_CK1,
        3,
        'Để đếm số học sinh có điểm Tin học từ 8 trở lên trong vùng D2:D40, ta dùng công thức nào?',
        '=SUMIF(D2:D40, ">=8")',
        '=COUNTIF(D2:D40, ">=8")',
        '=IF(D2:D40 >= 8)',
        '=AVERAGE(D2:D40)',
        'B',
        'Hàm COUNTIF(vùng_dữ_liệu, điều_kiện) dùng để đếm số ô thỏa mãn điều kiện cho trước.'
      ),
      makeQuestion(
        54,
        QUIZ_IDS.TIN9_CK1,
        4,
        'Muốn tính TỔNG số tiền chi cho mục "Học tập" (cột B ghi loại chi, cột C ghi số tiền từ dòng 2 đến dòng 15), công thức nào đúng?',
        '=COUNTIF(B2:B15, "Học tập")',
        '=SUMIF(B2:B15, "Học tập", C2:C15)',
        '=SUM(B2:B15, C2:C15)',
        '=IF(B2:B15="Học tập", C2:C15)',
        'B',
        'Cú pháp hàm SUMIF là SUMIF(vùng_điều_kiện, điều_kiện, vùng_tính_tổng).'
      ),
      makeQuestion(
        55,
        QUIZ_IDS.TIN9_CK1,
        5,
        'Công thức `=IF(B2>=5, "Đạt", "Chưa đạt")` trả về kết quả gì nếu ô B2 có giá trị 4.5?',
        'Đạt',
        'Chưa đạt',
        'TRUE',
        'Báo lỗi #VALUE!',
        'B',
        'Vì 4.5 >= 5 là sai (FALSE) nên hàm IF trả về đối số thứ ba là "Chưa đạt".'
      ),
    ],
  },
  {
    id: QUIZ_IDS.TIN9_CK2,
    subjectId: SUBJ_IDS.TIN9,
    lessonId: LESSON_IDS.TIN9_7,
    title: 'Tin học 9 • Kiểm tra Cuối kì II (Chủ đề 5–6 • Giải quyết vấn đề & Hướng nghiệp)',
    description: 'Kiểm tra quy trình giải bài toán tin học, xác định Input/Output và định hướng nghề nghiệp lớp 9.',
    timeLimitMinutes: 12,
    passScore: 70,
    isPublished: true,
    questions: [
      makeQuestion(
        56,
        QUIZ_IDS.TIN9_CK2,
        1,
        'Trong quy trình 4 bước giải quyết vấn đề bằng máy tính, bước đầu tiên cần thực hiện là gì?',
        'Cài đặt phần mềm diệt virus',
        'Tìm hiểu vấn đề, xác định rõ Đầu vào (Input) và Đầu ra (Output)',
        'Chọn màu sắc cho nút bấm giao diện',
        'Nén chương trình thành tệp ZIP',
        'B',
        'Trước khi thiết kế thuật toán hay viết mã, luôn phải xác định rõ dữ liệu đầu vào và kết quả đầu ra.'
      ),
      makeQuestion(
        57,
        QUIZ_IDS.TIN9_CK2,
        2,
        'Với bài toán "Tính chu vi và diện tích hình chữ nhật biết chiều dài a và chiều rộng b", Đầu vào (Input) và Đầu ra (Output) là gì?',
        'Input: chu vi, diện tích; Output: a, b',
        'Input: a, b; Output: chu vi, diện tích',
        'Input: diện tích; Output: a',
        'Input: không có; Output: a, b',
        'B',
        'Dữ liệu đã biết là a và b (Input); kết quả bài toán cần tính là chu vi và diện tích (Output).'
      ),
      makeQuestion(
        58,
        QUIZ_IDS.TIN9_CK2,
        3,
        'Vì sao phải kiểm thử (Test) chương trình với nhiều bộ dữ liệu khác nhau sau khi viết code xong?',
        'Để kiểm tra độ đúng đắn của chương trình trong cả trường hợp bình thường và trường hợp đặc biệt',
        'Để làm dung lượng tệp mã nguồn nặng hơn',
        'Vì máy tính chỉ chạy được đúng 1 lần',
        'Để xóa hết các biến đã khai báo',
        'A',
        'Kiểm thử đa dạng bộ dữ liệu giúp phát hiện các lỗi ẩn như chia cho 0 hoặc sai điều kiện biên.'
      ),
      makeQuestion(
        59,
        QUIZ_IDS.TIN9_CK2,
        4,
        'Nhóm công việc nào sau đây thuộc định hướng Khoa học máy tính (CS)?',
        'Nghiên cứu thuật toán, trí tuệ nhân tạo (AI) và phát triển phần mềm lõi',
        'Đánh máy văn bản hành chính đơn thuần',
        'Sửa chữa bàn ghế phòng tin học',
        'Bán giấy in văn phòng phẩm',
        'A',
        'Khoa học máy tính tập trung vào nền tảng lí thuyết tính toán, thuật toán, AI và kĩ thuật phần mềm.'
      ),
      makeQuestion(
        60,
        QUIZ_IDS.TIN9_CK2,
        5,
        'Nhóm nghề nào gắn với định hướng Tin học ứng dụng (ICT)?',
        'Thiết kế truyền thông đa phương tiện, quản trị hệ thống thông tin và phân tích nghiệp vụ số',
        'Chỉ làm nghề lắp ráp linh kiện điện tử thủ công',
        'Không sử dụng bất kì phần mềm nào',
        'Chỉ nghiên cứu toán học thuần túy',
        'A',
        'Tin học ứng dụng chú trọng khai thác công nghệ thông tin, đồ họa, dữ liệu và truyền thông vào thực tiễn.'
      ),
    ],
  },
];
