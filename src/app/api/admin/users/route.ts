import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import type { UserProfile } from '@/types/edu';

interface CreateUserBody {
  fullName?: string;
  email?: string;
  password?: string;
  role?: 'student' | 'teacher';
  className?: string;
  school?: string;
}

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  const adminClient = createAdminSupabaseClient();

  if (!supabase || !adminClient) {
    return NextResponse.json(
      { error: 'Máy chủ chưa được cấu hình SUPABASE_SERVICE_ROLE_KEY để tạo tài khoản.' },
      { status: 503 }
    );
  }

  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return NextResponse.json({ error: 'Bạn cần đăng nhập để thực hiện thao tác này.' }, { status: 401 });
  }

  const { data: callerProfile } = await supabase
    .from('profiles')
    .select('role, is_active, school')
    .eq('id', authData.user.id)
    .single();

  if (!callerProfile || callerProfile.role !== 'admin' || callerProfile.is_active === false) {
    return NextResponse.json(
      { error: 'Chỉ Quản trị viên (Admin) mới có quyền cấp tài khoản mới.' },
      { status: 403 }
    );
  }

  let body: CreateUserBody;
  try {
    body = (await request.json()) as CreateUserBody;
  } catch {
    return NextResponse.json({ error: 'Dữ liệu gửi lên không hợp lệ.' }, { status: 400 });
  }

  const fullName = body.fullName?.trim() ?? '';
  const email = body.email?.trim().toLowerCase() ?? '';
  const password = body.password ?? '';
  const role: 'student' | 'teacher' = body.role === 'teacher' ? 'teacher' : 'student';
  const className = body.className?.trim() ?? '';
  const school = body.school?.trim() || String(callerProfile.school ?? 'THCS Thực Hành');

  if (!fullName) {
    return NextResponse.json({ error: 'Vui lòng nhập họ và tên.' }, { status: 400 });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Email không hợp lệ.' }, { status: 400 });
  }
  if (password.length < 6) {
    return NextResponse.json({ error: 'Mật khẩu phải có ít nhất 6 ký tự.' }, { status: 400 });
  }
  if (role === 'student' && !className) {
    return NextResponse.json({ error: 'Vui lòng chọn lớp học cho học sinh.' }, { status: 400 });
  }

  const resolvedClassName = role === 'teacher' ? (className || 'Tổ Tin học THCS') : className;

  const { data: createdData, error: createError } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      class_name: resolvedClassName,
      school,
    },
  });

  if (createError || !createdData.user) {
    const msg = createError?.message ?? 'Không thể tạo tài khoản mới.';
    const isDuplicate =
      msg.toLowerCase().includes('already') || msg.toLowerCase().includes('registered');
    return NextResponse.json(
      { error: isDuplicate ? 'Email này đã tồn tại trong hệ thống.' : msg },
      { status: isDuplicate ? 409 : 400 }
    );
  }

  const createdUserId = createdData.user.id;
  const nowIso = new Date().toISOString();

  const { error: upsertError } = await adminClient.from('profiles').upsert(
    {
      id: createdUserId,
      email,
      full_name: fullName,
      role,
      class_name: resolvedClassName,
      school,
      is_active: true,
    },
    { onConflict: 'id' }
  );

  if (upsertError) {
    return NextResponse.json(
      { error: `Đã tạo tài khoản đăng nhập nhưng lỗi lưu hồ sơ: ${upsertError.message}` },
      { status: 500 }
    );
  }

  const userProfile: UserProfile = {
    id: createdUserId,
    email,
    fullName,
    role,
    className: resolvedClassName,
    school,
    isActive: true,
    createdAt: createdData.user.created_at ?? nowIso,
  };

  return NextResponse.json({ user: userProfile }, { status: 201 });
}
