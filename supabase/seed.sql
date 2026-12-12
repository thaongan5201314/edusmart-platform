-- ============================================================
-- Learnix - Dữ liệu mẫu chuyên Tin học THCS (Lớp 6 đến Lớp 9)
-- Chạy sau khi đã chạy schema.sql
-- ============================================================

with inserted_subjects as (
  insert into public.subjects (id, title, code, grade, description, color, is_published)
  values
    ('11111111-1111-4111-8111-111111111101', 'Tin học 8', 'TIN8', 'Khối 8', 'Sắp xếp, lọc dữ liệu bảng tính, trực quan hóa biểu đồ, đạo đức & an toàn số và lập trình trực quan.', '#49BBBD', true),
    ('11111111-1111-4111-8111-111111111102', 'Tin học 6', 'TIN6', 'Khối 6', 'Thông tin và dữ liệu số, mạng máy tính – Internet, soạn thảo văn bản, sơ đồ tư duy và thuật toán cơ bản.', '#2B788B', true),
    ('11111111-1111-4111-8111-111111111103', 'Tin học 7', 'TIN7', 'Khối 7', 'Thiết bị vào – ra & hệ điều hành, ứng xử an toàn trên mạng xã hội, bảng tính điện tử và thuật toán tìm kiếm – sắp xếp.', '#639B6D', true),
    ('11111111-1111-4111-8111-111111111104', 'Tin học 9', 'TIN9', 'Khối 9', 'Thế giới kỹ thuật số, đánh giá chất lượng thông tin, phần mềm mô phỏng, bảng tính nâng cao và định hướng nghề nghiệp Tin học.', '#C44D34', true)
  on conflict (id) do update set
    title = excluded.title,
    code = excluded.code,
    grade = excluded.grade,
    description = excluded.description,
    color = excluded.color,
    is_published = excluded.is_published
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
    'Bài 1: Thông tin và dữ liệu',
    'Phân biệt thông tin với vật mang tin, hiểu quá trình thu nhận – xử lý – lưu trữ và truyền thông tin.',
    'before',
    E'## Phân biệt thông tin và dữ liệu\n- **Thông tin** là những gì đem lại hiểu biết cho con người về thế giới xung quanh.\n- **Dữ liệu** là thông tin đã được đưa vào máy tính để lưu trữ và xử lý.\n- **Vật mang tin** là phương tiện dùng để lưu trữ và truyền tải thông tin (giấy, ổ cứng, thẻ nhớ...).\n\n## Hoạt động xử lý thông tin gồm 4 bước\n1. Thu nhận thông tin.\n2. Lưu trữ thông tin.\n3. Xử lý thông tin.\n4. Truyền thông tin.',
    '',
    '15 phút',
    1,
    true
  ),
  (
    '22222222-2222-4222-8222-222222222204',
    '11111111-1111-4111-8111-111111111103',
    'Bài 1: Thiết bị vào – ra và Hệ điều hành',
    'Nhận diện đúng thiết bị vào, thiết bị ra và vai trò trung tâm của hệ điều hành trên máy tính.',
    'before',
    E'## Thiết bị vào và thiết bị ra\n- **Thiết bị vào (Input):** Bàn phím, chuột, micro, máy quét.\n- **Thiết bị ra (Output):** Màn hình, loa, máy in, máy chiếu.\n- **Thiết bị vừa vào vừa ra:** Màn hình cảm ứng.\n\n## Vai trò của Hệ điều hành\n- Quản lý phần cứng, bộ nhớ và thiết bị ngoại vi.\n- Tổ chức tệp và thư mục gọn gàng, cung cấp giao diện làm việc cho người dùng.',
    '',
    '15 phút',
    1,
    true
  ),
  (
    '22222222-2222-4222-8222-222222222205',
    '11111111-1111-4111-8111-111111111104',
    'Bài 1: Thế giới kỹ thuật số & Đánh giá thông tin',
    'Nhận biết vai trò của công nghệ số trong đời sống và tiêu chí đánh giá độ tin cậy của thông tin trên mạng.',
    'before',
    E'## Đánh giá chất lượng thông tin trực tuyến\nKhi tìm kiếm tài liệu học tập trên Internet, học sinh cần kiểm tra theo 4 tiêu chí:\n1. **Tính chính xác:** Số liệu có dẫn chứng, cơ sở khoa học hay không.\n2. **Tính cập nhật:** Thời điểm đăng tải hoặc chỉnh sửa gần nhất.\n3. **Tính khách quan:** Mục đích bài viết là cung cấp kiến thức hay quảng cáo.\n4. **Tính tin cậy của nguồn:** Tác giả hoặc cơ quan uy tín phát hành.',
    '',
    '16 phút',
    1,
    true
  )
on conflict (id) do update set
  subject_id = excluded.subject_id,
  title = excluded.title,
  description = excluded.description,
  stage = excluded.stage,
  content = excluded.content,
  video_url = excluded.video_url,
  duration = excluded.duration,
  order_index = excluded.order_index,
  is_published = excluded.is_published;

insert into public.quizzes (id, subject_id, lesson_id, title, description, time_limit_minutes, pass_score, is_published)
values
  (
    '33333333-3333-4333-8333-333333333301',
    '11111111-1111-4111-8111-111111111101',
    '22222222-2222-4222-8222-222222222201',
    'Kiểm tra Bài 6: Sắp xếp & Lọc dữ liệu',
    'Đánh giá khả năng áp dụng Sort, Filter và phân tích bảng dữ liệu lớp 8.',
    15,
    70,
    true
  ),
  (
    '33333333-3333-4333-8333-333333333302',
    '11111111-1111-4111-8111-111111111102',
    '22222222-2222-4222-8222-222222222203',
    'Kiểm tra Tin học 6: Thông tin, Dữ liệu & Internet',
    'Đánh giá kiến thức nền tảng về xử lý thông tin và mạng máy tính lớp 6.',
    10,
    70,
    true
  ),
  (
    '33333333-3333-4333-8333-333333333303',
    '11111111-1111-4111-8111-111111111103',
    '22222222-2222-4222-8222-222222222204',
    'Kiểm tra Tin học 7: Thiết bị & Bảng tính cơ bản',
    'Ôn tập phân loại thiết bị vào – ra và công thức bảng tính lớp 7.',
    12,
    70,
    true
  ),
  (
    '33333333-3333-4333-8333-333333333304',
    '11111111-1111-4111-8111-111111111104',
    '22222222-2222-4222-8222-222222222205',
    'Kiểm tra Tin học 9: Hàm điều kiện & Đánh giá thông tin',
    'Kiểm tra kỹ năng sử dụng hàm IF, COUNTIF và thẩm định thông tin số lớp 9.',
    15,
    70,
    true
  )
on conflict (id) do update set
  subject_id = excluded.subject_id,
  lesson_id = excluded.lesson_id,
  title = excluded.title,
  description = excluded.description,
  time_limit_minutes = excluded.time_limit_minutes,
  pass_score = excluded.pass_score,
  is_published = excluded.is_published;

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
    'Trong quá trình xử lý thông tin, việc ghi chép kiến thức thầy cô giảng vào vở thuộc hoạt động nào?',
    'Lưu trữ thông tin',
    'Xóa thông tin',
    'Mã hóa mạng',
    'Nén phần mềm',
    'A',
    'Ghi chép vào vở (vật mang tin) chính là hoạt động lưu trữ thông tin để sử dụng lại sau này.',
    1
  ),
  (
    '44444444-4444-4444-8444-444444444404',
    '33333333-3333-4333-8333-333333333302',
    'Đơn vị nhỏ nhất dùng để biểu diễn dữ liệu trong máy tính là gì?',
    'Byte',
    'Bit',
    'Kilobyte',
    'Megabyte',
    'B',
    'Bit (Binary Digit) chỉ nhận giá trị 0 hoặc 1, là đơn vị nhỏ nhất biểu diễn dữ liệu.',
    2
  ),
  (
    '44444444-4444-4444-8444-444444444405',
    '33333333-3333-4333-8333-333333333303',
    'Thiết bị nào sau đây vừa là thiết bị vào, vừa là thiết bị ra?',
    'Chuột máy tính',
    'Loa',
    'Màn hình cảm ứng',
    'Máy quét (Scanner)',
    'C',
    'Màn hình cảm ứng vừa hiển thị thông tin ra (Output) vừa nhận thao tác chạm (Input).',
    1
  ),
  (
    '44444444-4444-4444-8444-444444444406',
    '33333333-3333-4333-8333-333333333303',
    'Để tính trung bình cộng các ô từ C2 đến C10 trong bảng tính, công thức nào đúng?',
    '=SUM(C2:C10)',
    '=AVERAGE(C2:C10)',
    'AVERAGE(C2:C10)',
    '=MAX(C2:C10)',
    'B',
    'Hàm tính trung bình cộng là AVERAGE và mọi công thức luôn bắt đầu bằng dấu =.',
    2
  ),
  (
    '44444444-4444-4444-8444-444444444407',
    '33333333-3333-4333-8333-333333333304',
    'Để đếm số học sinh có điểm Tin học từ 8 trở lên trong vùng D2:D40, ta dùng hàm nào?',
    '=SUMIF(D2:D40, ">=8")',
    '=COUNTIF(D2:D40, ">=8")',
    '=IF(D2:D40 >= 8)',
    '=AVERAGE(D2:D40)',
    'B',
    'Hàm COUNTIF(vùng, điều_kiện) dùng để đếm số ô thỏa mãn điều kiện cho trước.',
    1
  ),
  (
    '44444444-4444-4444-8444-444444444408',
    '33333333-3333-4333-8333-333333333304',
    'Tiêu chí nào KHÔNG dùng để đánh giá độ tin cậy của một bài viết khoa học trên Internet?',
    'Nguồn đăng tải uy tín hay không',
    'Thời gian cập nhật thông tin',
    'Bài viết có nhiều màu sắc bắt mắt và quảng cáo nhấp nháy',
    'Thông tin có số liệu đối chiếu từ cơ quan chuyên môn',
    'C',
    'Giao diện nhiều quảng cáo nhấp nháy không phản ánh chất lượng hay độ chính xác của thông tin.',
    2
  )
on conflict (id) do update set
  quiz_id = excluded.quiz_id,
  question_text = excluded.question_text,
  option_a = excluded.option_a,
  option_b = excluded.option_b,
  option_c = excluded.option_c,
  option_d = excluded.option_d,
  correct_option = excluded.correct_option,
  explanation = excluded.explanation,
  order_index = excluded.order_index;
