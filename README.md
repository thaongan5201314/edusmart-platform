# EduSmart Hub — Nền tảng Học tập & Kiểm tra Đa môn

Ứng dụng web học tập, luyện đề kiểm tra đa môn và Gia sư AI được xây dựng bằng **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Supabase (PostgreSQL) + Google Gemini API**.

---

## 1. Chạy nhanh trên máy (không cần XAMPP hay cài DB)

Mặc định khi chưa cấu hình `.env.local`, ứng dụng tự chạy ở **Demo Mode** (lưu dữ liệu mẫu đa môn trên `localStorage`, có nút chuyển nhanh giữa vai trò **Học sinh** và **Giáo viên** ở thanh trên cùng).

```bash
npm install
npm run dev
```

Mở trình duyệt tại: `http://localhost:3000`

---

## 2. Kết nối Cơ sở dữ liệu Supabase (Miễn phí)

1. Truy cập https://supabase.com → Tạo Project mới.
2. Vào **SQL Editor → New Query**, dán toàn bộ nội dung file `supabase/schema.sql` và bấm **Run** để tạo bảng + bảo mật Row-Level Security (RLS).
3. *(Tùy chọn)* Chạy tiếp file `supabase/seed.sql` trong **SQL Editor** để nạp sẵn 4 môn học, bài giảng và câu hỏi mẫu.
4. Vào **Project Settings → API**, lấy `Project URL` và `anon public key`, tạo file `.env.local` (sao chép từ `.env.example`):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

5. Đăng ký tài khoản trên `/register`. Để cấp quyền Giáo viên cho một tài khoản, chạy lệnh sau trong **Supabase SQL Editor**:

```sql
update public.profiles
set role = 'teacher'
where email = 'email_giao_vien@example.com';
```

### Bật đăng ký / đăng nhập bằng Google (OAuth)

1. Tạo OAuth Client ID trên [Google Cloud Console](https://console.cloud.google.com/apis/credentials) (loại **Web application**), thêm **Authorized redirect URI**:
   `https://usmmavckigpjxoiacfvm.supabase.co/auth/v1/callback`
2. Trong **Supabase Dashboard → Authentication → Providers → Google**, bật **Enable Sign in with Google** và dán `Client ID` + `Client Secret`.
3. Trong **Supabase Dashboard → Authentication → URL Configuration → Redirect URLs**, thêm:
   `http://localhost:3000/auth/callback` (và domain thật khi deploy).

---

## 3. Kích hoạt Trợ lý AI (Gemini API Free Tier)

1. Truy cập Google AI Studio: https://aistudio.google.com/apikey → Tạo API key miễn phí.
2. Thêm vào file `.env.local` (chỉ chạy phía server, không lộ ra trình duyệt):

```env
GEMINI_API_KEY=your_gemini_api_key
```

> Nếu chưa điền `GEMINI_API_KEY`, Trợ lý AI vẫn hoạt động bình thường ở **chế độ Gia sư nội bộ (fallback)** dựa trên nội dung bài học hiện tại.

---

## 4. Tính năng chính

- **Học sinh**:
  - Tổng quan tiến độ học tập theo chặng (*Học trước ở nhà → Thực hành trên lớp → Luyện tập*), huy hiệu thành tích.
  - Danh mục môn học đa môn, trang bài học kèm nhúng video (YouTube / Google Drive), ghi chú cá nhân và nút đánh dấu hoàn thành.
  - Làm đề kiểm tra có đồng hồ đếm ngược, chấm điểm phía server (`/api/quizzes/submit`) và giải thích đáp án từng câu.
  - Biểu đồ thống kê điểm theo từng môn (Recharts) và Trợ lý AI theo ngữ cảnh bài đang học (`/api/ai-tutor`).
- **Giáo viên**:
  - Tạo/sửa/xóa **Môn học** bất kỳ và quản lý **Bài giảng** bên trong từng môn (`/teacher/subjects`).
  - Tạo/sửa/xóa **Đề kiểm tra** và ngân hàng câu hỏi trắc nghiệm A/B/C/D (`/teacher/quizzes`).
  - Tổng quan kết quả lớp học và xuất bảng điểm ra file **CSV** (`/teacher`).
