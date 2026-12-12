-- ============================================================
-- EduSmart Hub - PostgreSQL Schema & Row-Level Security (Supabase)
-- Chạy toàn bộ file này trong Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================

-- Extension cho UUID (thường đã bật sẵn trên Supabase)
create extension if not exists pgcrypto;

-- 1. BẢNG PROFILES (Hồ sơ người dùng gắn với auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default 'Học sinh',
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  class_name text not null default '',
  school text not null default 'THCS Thực Hành',
  avatar_url text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. BẢNG SUBJECTS (Môn học đa môn do giáo viên tạo)
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  code text not null default '',
  grade text not null default 'Khối 8',
  description text not null default '',
  color text not null default '#6538e9',
  teacher_id uuid references public.profiles(id) on delete set null,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. BẢNG LESSONS (Bài học thuộc từng môn học)
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  title text not null,
  description text not null default '',
  stage text not null default 'before' check (stage in ('before', 'class', 'practice')),
  content text not null default '',
  video_url text not null default '',
  duration text not null default '15 phút',
  order_index integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. BẢNG LESSON_PROGRESS (Tiến độ & ghi chú cá nhân của từng học sinh)
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  note text not null default '',
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

-- 5. BẢNG QUIZZES (Đề kiểm tra gắn với môn học và bài học tùy chọn)
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  title text not null,
  description text not null default '',
  time_limit_minutes integer not null default 15 check (time_limit_minutes > 0),
  pass_score integer not null default 70 check (pass_score between 0 and 100),
  is_published boolean not null default true,
  teacher_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. BẢNG QUIZ_QUESTIONS (Câu hỏi trắc nghiệm)
create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  question_text text not null,
  option_a text not null,
  option_b text not null,
  option_c text not null,
  option_d text not null,
  correct_option text not null check (correct_option in ('A', 'B', 'C', 'D')),
  explanation text not null default '',
  order_index integer not null default 1,
  created_at timestamptz not null default now()
);

-- 7. BẢNG QUIZ_ATTEMPTS (Lịch sử làm bài & điểm số)
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  score integer not null check (score between 0 and 100),
  correct_count integer not null default 0,
  total_questions integer not null default 0,
  time_spent_seconds integer not null default 0,
  answers_json jsonb not null default '{}'::jsonb,
  submitted_at timestamptz not null default now()
);

-- ============================================================
-- INDEXES TỐI ƯU HIỆU NĂNG TRUY VẤN
-- ============================================================
create index if not exists idx_subjects_teacher_id on public.subjects(teacher_id);
create index if not exists idx_lessons_subject_order on public.lessons(subject_id, order_index);
create index if not exists idx_lesson_progress_user_lesson on public.lesson_progress(user_id, lesson_id);
create index if not exists idx_lesson_progress_lesson_id on public.lesson_progress(lesson_id);
create index if not exists idx_quizzes_subject_id on public.quizzes(subject_id);
create index if not exists idx_quizzes_lesson_id on public.quizzes(lesson_id);
create index if not exists idx_quiz_questions_quiz_order on public.quiz_questions(quiz_id, order_index);
create index if not exists idx_quiz_attempts_user_submitted on public.quiz_attempts(user_id, submitted_at desc);
create index if not exists idx_quiz_attempts_quiz_id on public.quiz_attempts(quiz_id);

-- ============================================================
-- HÀM HỖ TRỢ & TRIGGER TẠO PROFILE KHI ĐĂNG KÝ
-- ============================================================
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'
      and p.is_active = true
  );
$$;

create or replace function private.is_teacher_or_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role in ('teacher', 'admin')
      and p.is_active = true
  );
$$;

revoke execute on function private.is_admin() from public, anon;
revoke execute on function private.is_teacher_or_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;
grant execute on function private.is_teacher_or_admin() to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta_code text;
  matched_class text;
begin
  meta_code := nullif(trim(new.raw_user_meta_data ->> 'class_code'), '');
  if meta_code is not null then
    select c.name into matched_class
    from public.classes c
    where upper(c.join_code) = upper(meta_code)
      and c.is_active = true
    limit 1;
  end if;

  insert into public.profiles (id, email, full_name, role, class_name, school, avatar_url)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
      split_part(coalesce(new.email, 'Học sinh'), '@', 1)
    ),
    'student',
    coalesce(
      matched_class,
      nullif(trim(new.raw_user_meta_data ->> 'class_name'), ''),
      ''
    ),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'school'), ''), 'THCS Thực Hành'),
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'avatar_url'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'picture'), ''),
      ''
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Ngăn người dùng tự nâng quyền role qua UPDATE trực tiếp
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if (new.role is distinct from old.role) or (new.is_active is distinct from old.is_active) then
    if current_user not in ('postgres', 'supabase_admin', 'service_role') then
      if not (private.is_admin() and old.id is distinct from (select auth.uid())) then
        raise exception 'Chỉ quản trị viên mới được phép thay đổi vai trò hoặc khóa tài khoản khác.';
      end if;
    end if;
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_prevent_role_change on public.profiles;
create trigger trg_profiles_prevent_role_change
  before update on public.profiles
  for each row execute function public.prevent_role_self_escalation();

-- ============================================================
-- BẬT ROW LEVEL SECURITY (RLS) & CẤP QUYỀN DATA API
-- ============================================================
alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;

-- BẢNG ANNOUNCEMENTS (Thông báo toàn hệ thống)
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  level text not null default 'info' check (level in ('info', 'success', 'warning')),
  is_active boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_announcements_active_created on public.announcements(is_active, created_at desc);
create index if not exists idx_announcements_created_by on public.announcements(created_by);
alter table public.announcements enable row level security;

grant usage on schema public to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.subjects to authenticated;
grant select, insert, update, delete on public.lessons to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant select, insert, update, delete on public.quizzes to authenticated;
grant select, insert, update, delete on public.quiz_questions to authenticated;
grant select, insert on public.quiz_attempts to authenticated;
grant select, insert, update, delete on public.announcements to authenticated;

-- PROFILES POLICIES
drop policy if exists "profiles_select_own_or_teacher" on public.profiles;
create policy "profiles_select_own_or_teacher"
  on public.profiles for select
  to authenticated
  using (
    (select auth.uid()) = id
    or private.is_teacher_or_admin()
  );

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (
    (select auth.uid()) = id
    and role = 'student'
    and is_active = true
  );

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin"
  on public.profiles for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- SUBJECTS POLICIES
drop policy if exists "subjects_select_published_or_teacher" on public.subjects;
create policy "subjects_select_published_or_teacher"
  on public.subjects for select
  to authenticated
  using (is_published = true or private.is_teacher_or_admin());

drop policy if exists "subjects_insert_teacher" on public.subjects;
create policy "subjects_insert_teacher"
  on public.subjects for insert
  to authenticated
  with check (private.is_teacher_or_admin());

drop policy if exists "subjects_update_teacher" on public.subjects;
create policy "subjects_update_teacher"
  on public.subjects for update
  to authenticated
  using (private.is_admin() or (private.is_teacher_or_admin() and teacher_id = (select auth.uid())))
  with check (private.is_admin() or (private.is_teacher_or_admin() and teacher_id = (select auth.uid())));

drop policy if exists "subjects_delete_teacher" on public.subjects;
create policy "subjects_delete_teacher"
  on public.subjects for delete
  to authenticated
  using (private.is_admin() or (private.is_teacher_or_admin() and teacher_id = (select auth.uid())));

-- LESSONS POLICIES
drop policy if exists "lessons_select_published_or_teacher" on public.lessons;
create policy "lessons_select_published_or_teacher"
  on public.lessons for select
  to authenticated
  using (is_published = true or private.is_teacher_or_admin());

drop policy if exists "lessons_insert_teacher" on public.lessons;
create policy "lessons_insert_teacher"
  on public.lessons for insert
  to authenticated
  with check (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.subjects s
        where s.id = subject_id and s.teacher_id = (select auth.uid())
      )
    )
  );

drop policy if exists "lessons_update_teacher" on public.lessons;
create policy "lessons_update_teacher"
  on public.lessons for update
  to authenticated
  using (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.subjects s
        where s.id = subject_id and s.teacher_id = (select auth.uid())
      )
    )
  )
  with check (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.subjects s
        where s.id = subject_id and s.teacher_id = (select auth.uid())
      )
    )
  );

drop policy if exists "lessons_delete_teacher" on public.lessons;
create policy "lessons_delete_teacher"
  on public.lessons for delete
  to authenticated
  using (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.subjects s
        where s.id = subject_id and s.teacher_id = (select auth.uid())
      )
    )
  );

-- LESSON_PROGRESS POLICIES
drop policy if exists "lesson_progress_select_own_or_teacher" on public.lesson_progress;
create policy "lesson_progress_select_own_or_teacher"
  on public.lesson_progress for select
  to authenticated
  using ((select auth.uid()) = user_id or private.is_teacher_or_admin());

drop policy if exists "lesson_progress_insert_own" on public.lesson_progress;
create policy "lesson_progress_insert_own"
  on public.lesson_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "lesson_progress_update_own" on public.lesson_progress;
create policy "lesson_progress_update_own"
  on public.lesson_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- QUIZZES POLICIES
drop policy if exists "quizzes_select_published_or_teacher" on public.quizzes;
create policy "quizzes_select_published_or_teacher"
  on public.quizzes for select
  to authenticated
  using (is_published = true or private.is_teacher_or_admin());

drop policy if exists "quizzes_insert_teacher" on public.quizzes;
create policy "quizzes_insert_teacher"
  on public.quizzes for insert
  to authenticated
  with check (private.is_teacher_or_admin());

drop policy if exists "quizzes_update_teacher" on public.quizzes;
create policy "quizzes_update_teacher"
  on public.quizzes for update
  to authenticated
  using (private.is_admin() or (private.is_teacher_or_admin() and teacher_id = (select auth.uid())))
  with check (private.is_admin() or (private.is_teacher_or_admin() and teacher_id = (select auth.uid())));

drop policy if exists "quizzes_delete_teacher" on public.quizzes;
create policy "quizzes_delete_teacher"
  on public.quizzes for delete
  to authenticated
  using (private.is_admin() or (private.is_teacher_or_admin() and teacher_id = (select auth.uid())));

-- QUIZ_QUESTIONS POLICIES
drop policy if exists "quiz_questions_select_authenticated" on public.quiz_questions;
create policy "quiz_questions_select_authenticated"
  on public.quiz_questions for select
  to authenticated
  using (
    exists (
      select 1 from public.quizzes q
      where q.id = quiz_id
        and (q.is_published = true or private.is_teacher_or_admin())
    )
  );

drop policy if exists "quiz_questions_insert_teacher" on public.quiz_questions;
create policy "quiz_questions_insert_teacher"
  on public.quiz_questions for insert
  to authenticated
  with check (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.quizzes q
        where q.id = quiz_id and q.teacher_id = (select auth.uid())
      )
    )
  );

drop policy if exists "quiz_questions_update_teacher" on public.quiz_questions;
create policy "quiz_questions_update_teacher"
  on public.quiz_questions for update
  to authenticated
  using (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.quizzes q
        where q.id = quiz_id and q.teacher_id = (select auth.uid())
      )
    )
  )
  with check (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.quizzes q
        where q.id = quiz_id and q.teacher_id = (select auth.uid())
      )
    )
  );

drop policy if exists "quiz_questions_delete_teacher" on public.quiz_questions;
create policy "quiz_questions_delete_teacher"
  on public.quiz_questions for delete
  to authenticated
  using (
    private.is_admin()
    or (
      private.is_teacher_or_admin()
      and exists (
        select 1 from public.quizzes q
        where q.id = quiz_id and q.teacher_id = (select auth.uid())
      )
    )
  );

-- QUIZ_ATTEMPTS POLICIES
drop policy if exists "quiz_attempts_select_own_or_teacher" on public.quiz_attempts;
create policy "quiz_attempts_select_own_or_teacher"
  on public.quiz_attempts for select
  to authenticated
  using ((select auth.uid()) = user_id or private.is_teacher_or_admin());

drop policy if exists "quiz_attempts_insert_own" on public.quiz_attempts;
create policy "quiz_attempts_insert_own"
  on public.quiz_attempts for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- ANNOUNCEMENTS POLICIES
drop policy if exists "announcements_select_authenticated" on public.announcements;
create policy "announcements_select_authenticated"
  on public.announcements for select
  to authenticated
  using (is_active = true or private.is_admin());

drop policy if exists "announcements_insert_admin" on public.announcements;
create policy "announcements_insert_admin"
  on public.announcements for insert
  to authenticated
  with check (private.is_admin());

drop policy if exists "announcements_update_admin" on public.announcements;
create policy "announcements_update_admin"
  on public.announcements for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "announcements_delete_admin" on public.announcements;
create policy "announcements_delete_admin"
  on public.announcements for delete
  to authenticated
  using (private.is_admin());

-- BẢNG CLASSES (Danh sách lớp học & mã tham gia do giáo viên/admin tạo)
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  grade text not null default 'Khối 6',
  join_code text not null,
  school text not null default 'THCS Thực Hành',
  teacher_id uuid references public.profiles(id) on delete set null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint classes_name_unique unique (name),
  constraint classes_join_code_unique unique (join_code)
);

create index if not exists idx_classes_teacher_id on public.classes(teacher_id);
create index if not exists idx_classes_active_grade on public.classes(is_active, grade, name);
alter table public.classes enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.classes to anon, authenticated;
grant insert, update, delete on public.classes to authenticated;

drop policy if exists "classes_select_active_public" on public.classes;
create policy "classes_select_active_public"
  on public.classes for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "classes_select_teacher_admin" on public.classes;
create policy "classes_select_teacher_admin"
  on public.classes for select
  to authenticated
  using (private.is_teacher_or_admin());

drop policy if exists "classes_insert_teacher" on public.classes;
drop policy if exists "classes_insert_admin" on public.classes;
create policy "classes_insert_admin"
  on public.classes for insert
  to authenticated
  with check (private.is_admin());

drop policy if exists "classes_update_teacher" on public.classes;
drop policy if exists "classes_update_admin_or_assigned_teacher" on public.classes;
create policy "classes_update_admin_or_assigned_teacher"
  on public.classes for update
  to authenticated
  using (
    private.is_admin()
    or (private.is_teacher_or_admin() and teacher_id = (select auth.uid()))
  )
  with check (
    private.is_admin()
    or (private.is_teacher_or_admin() and teacher_id = (select auth.uid()))
  );

drop policy if exists "classes_delete_teacher" on public.classes;
drop policy if exists "classes_delete_admin" on public.classes;
create policy "classes_delete_admin"
  on public.classes for delete
  to authenticated
  using (private.is_admin());

create or replace function public.prevent_teacher_class_edit()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user not in ('postgres', 'supabase_admin', 'service_role') then
    if not private.is_admin() then
      if (new.name is distinct from old.name)
         or (new.grade is distinct from old.grade)
         or (new.join_code is distinct from old.join_code)
         or (new.school is distinct from old.school)
         or (new.teacher_id is distinct from old.teacher_id) then
        raise exception 'Chỉ quản trị viên mới được phép sửa thông tin lớp học hoặc phân công giáo viên.';
      end if;
    end if;
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_classes_prevent_teacher_edit on public.classes;
create trigger trg_classes_prevent_teacher_edit
  before update on public.classes
  for each row execute function public.prevent_teacher_class_edit();
