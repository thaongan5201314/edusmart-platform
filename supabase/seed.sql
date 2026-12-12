-- ============================================================
-- EduSmart Hub - Dữ liệu mẫu khởi tạo cho Supabase
-- Chạy sau khi đã chạy schema.sql
-- ============================================================

with inserted_subjects as (
  insert into public.subjects (id, title, code, grade, description, color, is_published)
  values
    ('11111111-1111-4111-8111-111111111101', 'Tin học 8', 'TIN8', 'Khối 8', 'Sắp xếp, lọc dữ liệu bảng tính, trực quan hóa biểu đồ và an toàn số.', '#6538e9', true),
    ('11111111-1111-4111-8111-111111111102', 'AI Học Đường', 'AI-EDU', 'Liên môn', 'Hiểu đúng bản chất Trí tuệ nhân tạo, kỹ năng viết prompt và đạo đức số.', '#1db97b', true),
    ('11111111-1111-4111-8111-111111111103', 'Toán học 8', 'TOAN8', 'Khối 8', 'Hằng đẳng thức đáng nhớ, phân thức đại số và định lý Thalès trong hình học.', '#2563eb', true),
    ('11111111-1111-4111-8111-111111111104', 'Tiếng Anh 8', 'ENG8', 'Khối 8', 'Ngữ pháp trọng tâm, từ vựng học thuật và kỹ năng đọc hiểu theo chủ đề.', '#f59e0b', true)
  on conflict (id) do nothing
  returning id
)
select count(*) from inserted_subjects;

insert into public.lessons (id, subject_id, title, description, stage, content, video_url, duration, order_index, is_published)
values
  (
    '22222222-2222-4222-8222-222222222201',
    '11111111-1111-4111-8111-111111111101',
    'Bài 6: Sắp xếp và lọc dữ liệu trong bảng tính',
    'Nắm vững thao tác Sort A-Z/Z-A, AutoFilter nhiều điều kiện để xử lý bảng dữ liệu lớn.',
    'before',
    E'## Mục tiêu bài học\n- Hiểu được ý nghĩa của việc sắp xếp và lọc dữ liệu khi phân tích bảng tính.\n- Thực hiện được thao tác sắp xếp tăng dần/giảm dần theo một hoặc nhiều cột.\n- Biết dùng bộ lọc (Filter) để trích xuất nhanh các bản ghi thỏa mãn điều kiện.\n\n## Lưu ý quan trọng\n1. Luôn chọn đúng vùng dữ liệu có tiêu đề cột trước khi bấm Sort & Filter.\n2. Khi lọc theo nhiều điều kiện trên nhiều cột khác nhau, kết quả sẽ thỏa mãn đồng thời các điều kiện đó (phép VÀ).',
    'https://drive.google.com/file/d/1JiQU6koXuFSukk5pj7t5MPYQshZxvaVT/view',
    '15 phút',
    1,
    true
  ),
  (
    '22222222-2222-4222-8222-222222222202',
    '11111111-1111-4111-8111-111111111101',
    'Bài 7: Trực quan hóa dữ liệu bằng biểu đồ',
    'Chọn đúng loại biểu đồ (cột, đường, tròn) phù hợp với từng kiểu dữ liệu.',
    'class',
    E'## Chọn biểu đồ phù hợp\n- **Biểu đồ cột (Column/Bar):** So sánh giá trị giữa các nhóm hoặc hạng mục.\n- **Biểu đồ đường (Line):** Thể hiện xu hướng thay đổi theo thời gian.\n- **Biểu đồ tròn (Pie):** Thể hiện tỷ lệ phần trăm cấu thành của một tổng thể (tổng bằng 100%).',
    'https://drive.google.com/file/d/1tLRZrufs1DbPA4YReY62n1NBRwp5B3mq/view',
    '20 phút',
    2,
    true
  ),
  (
    '22222222-2222-4222-8222-222222222203',
    '11111111-1111-4111-8111-111111111102',
    'AI là gì? Nguyên lý hoạt động & Ứng dụng học tập',
    'Khám phá khái niệm Trí tuệ nhân tạo, mô hình ngôn ngữ lớn và cách AI hỗ trợ tự học.',
    'before',
    E'## Trí tuệ nhân tạo (AI) là gì?\nAI là lĩnh vực khoa học máy tính giúp máy tính thực hiện các nhiệm vụ đòi hỏi trí tuệ như hiểu ngôn ngữ, nhận diện hình ảnh và suy luận.\n\n## Cách dùng AI thông minh trong học tập\n- Dùng AI để giải thích khái niệm khó bằng ví dụ gần gũi.\n- Yêu cầu AI đặt câu hỏi kiểm tra lại mức độ hiểu bài của bạn.\n- Không sao chép nguyên văn bài làm của AI để nộp.',
    '',
    '12 phút',
    1,
    true
  ),
  (
    '22222222-2222-4222-8222-222222222204',
    '11111111-1111-4111-8111-111111111103',
    'Hằng đẳng thức đáng nhớ & Ứng dụng tính nhanh',
    'Hệ thống 7 hằng đẳng thức quan trọng và kỹ thuật biến đổi biểu thức đại số.',
    'before',
    E'## 3 Hằng đẳng thức nền tảng\n1. $(a + b)^2 = a^2 + 2ab + b^2$\n2. $(a - b)^2 = a^2 - 2ab + b^2$\n3. $a^2 - b^2 = (a - b)(a + b)$\n\n## Mẹo ghi nhớ\nLuôn chú ý dấu ở hạng tử $2ab$ và kiểm tra lại bằng cách thay một cặp số nhỏ.',
    '',
    '18 phút',
    1,
    true
  )
on conflict (id) do nothing;

insert into public.quizzes (id, subject_id, lesson_id, title, description, time_limit_minutes, pass_score, is_published)
values
  (
    '33333333-3333-4333-8333-333333333301',
    '11111111-1111-4111-8111-111111111101',
    '22222222-2222-4222-8222-222222222201',
    'Kiểm tra Bài 6: Sắp xếp & Lọc dữ liệu',
    'Đánh giá khả năng áp dụng Sort, Filter và phân tích bảng dữ liệu thực tế.',
    15,
    70,
    true
  ),
  (
    '33333333-3333-4333-8333-333333333302',
    '11111111-1111-4111-8111-111111111102',
    '22222222-2222-4222-8222-222222222203',
    'Kiểm tra Kiến thức & Đạo đức AI',
    'Kiểm tra nhận thức đúng đắn khi sử dụng công cụ AI trong học đường.',
    10,
    70,
    true
  )
on conflict (id) do nothing;

insert into public.quiz_questions (id, quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option, explanation, order_index)
values
  (
    '44444444-4444-4444-8444-444444444401',
    '33333333-3333-4333-8333-333333333301',
    'Để sắp xếp cột Điểm trung bình theo thứ tự từ cao xuống thấp, em chọn thao tác nào?',
    'Sort A to Z / Tăng dần',
    'Sort Largest to Smallest (Z to A) / Giảm dần',
    'AutoFilter theo màu sắc',
    'Xóa các dòng có điểm thấp',
    'B',
    'Sắp xếp từ cao xuống thấp là sắp xếp giảm dần (Largest to Smallest / Z to A).',
    1
  ),
  (
    '44444444-4444-4444-8444-444444444402',
    '33333333-3333-4333-8333-333333333301',
    'Khi bật chế độ Lọc (Filter) trong bảng tính, điều gì xảy ra với các hàng không thỏa mãn điều kiện?',
    'Bị xóa vĩnh viễn khỏi tệp',
    'Bị đổi sang màu đỏ',
    'Chỉ tạm thời bị ẩn đi để dễ quan sát dữ liệu cần tìm',
    'Được chuyển sang trang tính mới',
    'C',
    'Lọc dữ liệu chỉ tạm thời ẩn các hàng không thỏa điều kiện, dữ liệu gốc vẫn còn nguyên.',
    2
  ),
  (
    '44444444-4444-4444-8444-444444444403',
    '33333333-3333-4333-8333-333333333302',
    'Hành vi nào sau đây thể hiện việc sử dụng AI đúng đắn trong học tập?',
    'Nhờ AI làm toàn bộ bài tập về nhà rồi nộp luôn',
    'Tin tưởng tuyệt đối mọi số liệu AI đưa ra không cần kiểm chứng',
    'Dùng AI gợi ý dàn ý, giải thích chỗ chưa hiểu rồi tự hoàn thành bài',
    'Chia sẻ mật khẩu tài khoản lớp học cho chatbot công cộng',
    'C',
    'AI là công cụ hỗ trợ tư duy và gợi ý; người học cần tự kiểm chứng và tự thực hiện bài làm.',
    1
  ),
  (
    '44444444-4444-4444-8444-444444444404',
    '33333333-3333-4333-8333-333333333302',
    'Hiện tượng AI trả lời rất tự tin nhưng thông tin bịa đặt hoặc sai sự thật gọi là gì?',
    'Ảo giác AI (Hallucination)',
    'Đóng băng dữ liệu',
    'Nén tệp tin',
    'Tối ưu hóa bộ nhớ',
    'A',
    'AI có thể tạo ra thông tin nghe hợp lý nhưng không có thật (Hallucination), nên cần đối chiếu nguồn.',
    2
  )
on conflict (id) do nothing;
