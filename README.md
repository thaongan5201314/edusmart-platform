# Learnix (EduSmart Platform) — Học & Kiểm tra Tin học THCS

Nền tảng học tập và luyện đề **Tin học THCS (Lớp 6 – 9, bộ Kết nối tri thức với cuộc sống)** cho trường học: học sinh vào lớp bằng **mã lớp**, học theo đúng khối, làm đề có chấm điểm tự động và hỏi đáp cùng gia sư AI. Admin và giáo viên quản lý lớp, tài khoản và kết quả.

**Công nghệ:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Supabase (PostgreSQL + Auth + RLS) · Google Gemini API · Recharts · Triển khai trên Vercel.

**Bản chạy thật:** https://edusmart-platform-nu.vercel.app

---

## 1. Tính năng chính

### Học sinh
- **Vào lớp bằng mã lớp** do giáo viên cung cấp (khi đăng ký hoặc đăng nhập Google lần đầu). Không tự chọn lớp từ danh sách.
- **Khóa nội dung theo khối**: chỉ thấy môn học, bài giảng, đề kiểm tra, thống kê và gia sư AI thuộc đúng khối của lớp mình (vd: lớp `6A` → `Khối 6`). Truy cập trực tiếp link khối khác sẽ bị chặn, API chấm bài cũng kiểm tra ở server.
- Lộ trình 3 chặng (*Học trước ở nhà → Thực hành trên lớp → Luyện tập*), video bài giảng, ghi chú cá nhân, đánh dấu hoàn thành.
- Làm đề có đồng hồ đếm ngược, chấm điểm phía server và giải thích đáp án từng câu.
- Thống kê tiến độ/điểm theo môn, huy hiệu thành tích, **Learnix AI** (Gemini) hỗ trợ theo bài đang học.

### Giáo viên
- Xem **các lớp được Admin phân công**, sao chép mã lớp gửi học sinh, **đóng/mở nhận học sinh** cho lớp mình phụ trách.
- Soạn môn học, bài giảng, đề kiểm tra và ngân hàng câu hỏi A/B/C/D.
- Xem kết quả làm bài theo lớp mình dạy và xuất bảng điểm **CSV**.

### Quản trị viên (Admin)
- **Tạo lớp học** chuẩn của trường, cấp mã lớp và **phân công giáo viên phụ trách** (tránh nhiều giáo viên tạo lớp trùng nhau).
- **Cấp tài khoản Email + mật khẩu tạm** cho học sinh hoặc giáo viên (kích hoạt sẵn, xếp sẵn lớp), có nút tạo mật khẩu ngẫu nhiên và sao chép thông tin để gửi.
- Phân quyền (Học sinh / Giáo viên / Admin), khóa/mở tài khoản, kiểm duyệt môn học và đề thi, đăng thông báo toàn trường.

---

## 2. Phân quyền tóm tắt

| Chức năng | Học sinh | Giáo viên | Admin |
|---|:---:|:---:|:---:|
| Xem học liệu / làm đề | Đúng khối của lớp | Tất cả | Tất cả |
| Tạo / xóa lớp, phân công giáo viên | ✗ | ✗ | ✓ |
| Đóng/mở nhận học sinh | ✗ | Lớp mình phụ trách | ✓ |
| Cấp tài khoản Email | ✗ | ✗ | ✓ |
| Soạn môn học, bài giảng, đề thi | ✗ | ✓ | ✓ |
| Phân quyền, khóa tài khoản | ✗ | ✗ | ✓ |

Quyền được ép ở cả giao diện, API và **Row-Level Security (RLS)** của Supabase.

---

## 3. Cài đặt & chạy trên máy

Yêu cầu: Node.js 18+ và một project Supabase.

```bash
npm install
cp .env.example .env.local   # rồi điền các biến bên dưới
npm run dev                   # http://localhost:3000
```

Các script khác: `npm run lint` (kiểm tra TypeScript), `npm run build`, `npm run start`.

### Biến môi trường (`.env.local`)

| Biến | Bắt buộc | Ghi chú |
|---|:---:|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✓ | Project URL trong Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✓ | Publishable key (an toàn dùng ở trình duyệt khi đã bật RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | ✓ (để Admin cấp tài khoản) | Secret key `sb_secret_...`. **Chỉ dùng phía server**, tuyệt đối không đặt tiền tố `NEXT_PUBLIC_` và không commit |
| `GEMINI_API_KEY` | Tùy chọn | Lấy tại https://aistudio.google.com/apikey. Nếu thiếu, gia sư AI chạy ở chế độ nội bộ (fallback) |

> `.env.local` đã nằm trong `.gitignore`. Không đưa khóa bí mật vào repo.

---

## 4. Thiết lập Supabase

1. Tạo project tại https://supabase.com.
2. Vào **SQL Editor** và chạy toàn bộ [`supabase/schema.sql`](supabase/schema.sql) (bảng, trigger tạo hồ sơ khi đăng ký, RLS cho `profiles`, `classes`, `subjects`, `lessons`, `quizzes`, …).
3. *(Tùy chọn)* Chạy [`supabase/seed.sql`](supabase/seed.sql) để nạp môn học, bài giảng và đề mẫu Tin học 6–9.
4. Tạo các lớp mẫu (hoặc để Admin tạo trong giao diện `/admin` → tab **Lớp học**).
5. **Tạo tài khoản Admin đầu tiên**: đăng ký/đăng nhập một tài khoản rồi chạy trong SQL Editor:

```sql
update public.profiles
set role = 'admin'
where email = 'email_admin@example.com';
```

Từ đó Admin có thể cấp quyền Giáo viên và tạo tài khoản cho người khác ngay trên giao diện.

### Đăng nhập bằng Google (tùy chọn)
1. Tạo OAuth Client ID (Web application) trên [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
   - **Authorized redirect URI**: `https://<project-ref>.supabase.co/auth/v1/callback`
   - **Authorized JavaScript origins**: `http://localhost:3000` và domain Vercel của bạn.
2. Supabase → **Authentication → Providers → Google**: bật và dán `Client ID` + `Client Secret`.
3. Supabase → **Authentication → URL Configuration**: đặt **Site URL** là domain chính thức và thêm `https://<domain>/auth/callback` (cùng `http://localhost:3000/auth/callback`) vào **Redirect URLs**.

---

## 5. Triển khai lên Vercel

1. Import repo vào Vercel (framework tự nhận **Next.js**).
2. Thêm các biến môi trường ở mục 3 (`SUPABASE_SERVICE_ROLE_KEY` và `GEMINI_API_KEY` nên đặt kiểu *Sensitive/Encrypted*).
3. Deploy. Nếu học sinh bị hỏi đăng nhập Vercel, vào **Settings → Deployment Protection** và tắt bảo vệ cho bản production.
4. Cập nhật URL Supabase/Google như mục đăng nhập Google ở trên.

> Lưu ý: tác giả commit Git phải khớp tài khoản GitHub được phép trong team Vercel (gói Hobby), nếu không auto-deploy sẽ bị chặn.

---

## 6. Cấu trúc thư mục

```text
src/
  app/
    page.tsx                  Trang chủ học sinh
    login, register/          Đăng nhập / đăng ký bằng mã lớp
    subjects, lessons/        Môn học & bài giảng (khóa theo khối)
    quizzes/                  Danh sách đề & làm bài
    analytics, ai-tutor/      Thống kê & gia sư AI
    teacher/                  Tổng quan, lớp phụ trách, môn/bài, đề thi
    admin/                    Tài khoản, lớp học, kiểm duyệt, thông báo
    api/
      quizzes/submit/         Chấm bài phía server + kiểm tra khối
      ai-tutor/               Gọi Gemini
      admin/users/            Admin cấp tài khoản (service role)
    auth/callback/            OAuth callback
  components/                 Layout, modal nhập mã lớp, UI dùng chung
  lib/
    store.tsx                 State toàn cục & thao tác Supabase
    gradeUtils.ts             Xác định khối & quyền truy cập theo khối
    supabase/                 Client trình duyệt, server, admin
supabase/
  schema.sql                  Schema, trigger, RLS
  seed.sql                    Dữ liệu mẫu
```

---

## 7. Giấy phép & ghi chú

Dự án phục vụ học tập và giảng dạy Tin học THCS. Nội dung bám chương trình GDPT 2018 (Kết nối tri thức với cuộc sống).
