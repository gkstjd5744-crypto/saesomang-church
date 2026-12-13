-- ─────────────────────────────────────────────────────────────
--  새소망교회 홈페이지 — Supabase 저장소 설정 스크립트
--  Supabase 대시보드 → 왼쪽 SQL Editor → New query 에 이 파일 전체를
--  붙여 넣고 오른쪽 아래 Run 을 누르면 한 번에 만들어집니다.
--  (여러 번 실행해도 안전하도록 작성했습니다.)
-- ─────────────────────────────────────────────────────────────

-- 0) 관리자 명단 ────────────────────────────────────────────────
--  ▼▼ 아래 이메일을 '실제로 로그인할 관리자 이메일'로 바꿔 주세요. ▼▼
--     (예: 담임목사님 또는 황수정 님 계정. 여러 명이면 한 줄씩 추가)
create table if not exists public.admins (
  email      text primary key,
  created_at timestamptz not null default now()
);

insert into public.admins (email) values ('admin@saesomang.kr')
  on conflict (email) do nothing;
--  ▲▲ 이 한 줄의 주소를 바꾸세요. ▲▲

alter table public.admins enable row level security;

drop policy if exists "관리자 본인 이메일만 보기" on public.admins;
create policy "관리자 본인 이메일만 보기"
  on public.admins for select
  to authenticated
  using (email = auth.jwt() ->> 'email');

-- 관리자인지 판단하는 함수 (정책에서 사용)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where email = auth.jwt() ->> 'email'
  );
$$;

-- 1) 주보 ──────────────────────────────────────────────────────
create table if not exists public.bulletins (
  id           uuid primary key default gen_random_uuid(),
  service_date date not null,
  title        text not null default '주일 주보',
  file_path    text not null,
  file_type    text check (file_type in ('image', 'pdf')),
  created_at   timestamptz not null default now()
);

create index if not exists bulletins_service_date_idx
  on public.bulletins (service_date desc);

alter table public.bulletins enable row level security;

drop policy if exists "주보는 누구나 보기" on public.bulletins;
create policy "주보는 누구나 보기"
  on public.bulletins for select
  to anon, authenticated
  using (true);

drop policy if exists "관리자만 주보 등록" on public.bulletins;
create policy "관리자만 주보 등록"
  on public.bulletins for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "관리자만 주보 수정" on public.bulletins;
create policy "관리자만 주보 수정"
  on public.bulletins for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "관리자만 주보 삭제" on public.bulletins;
create policy "관리자만 주보 삭제"
  on public.bulletins for delete
  to authenticated
  using (public.is_admin());

-- 2) 교회 소식(공지) ───────────────────────────────────────────
create table if not exists public.notices (
  id          uuid primary key default gen_random_uuid(),
  notice_date date not null default current_date,
  title       text not null,
  body        text not null default '',
  created_at  timestamptz not null default now()
);

create index if not exists notices_notice_date_idx
  on public.notices (notice_date desc);

alter table public.notices enable row level security;

drop policy if exists "소식은 누구나 보기" on public.notices;
create policy "소식은 누구나 보기"
  on public.notices for select
  to anon, authenticated
  using (true);

drop policy if exists "관리자만 소식 등록" on public.notices;
create policy "관리자만 소식 등록"
  on public.notices for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "관리자만 소식 수정" on public.notices;
create policy "관리자만 소식 수정"
  on public.notices for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "관리자만 소식 삭제" on public.notices;
create policy "관리자만 소식 삭제"
  on public.notices for delete
  to authenticated
  using (public.is_admin());

-- 3) 교회 앨범 ─────────────────────────────────────────────────
create table if not exists public.album_photos (
  id         uuid primary key default gen_random_uuid(),
  photo_date date not null default current_date,
  title      text not null default '교회 사진',
  file_path  text not null,
  created_at timestamptz not null default now()
);

create index if not exists album_photos_photo_date_idx
  on public.album_photos (photo_date desc);

alter table public.album_photos enable row level security;

drop policy if exists "앨범 사진은 누구나 보기" on public.album_photos;
create policy "앨범 사진은 누구나 보기"
  on public.album_photos for select
  to anon, authenticated
  using (true);

drop policy if exists "관리자만 사진 등록" on public.album_photos;
create policy "관리자만 사진 등록"
  on public.album_photos for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "관리자만 사진 수정" on public.album_photos;
create policy "관리자만 사진 수정"
  on public.album_photos for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "관리자만 사진 삭제" on public.album_photos;
create policy "관리자만 사진 삭제"
  on public.album_photos for delete
  to authenticated
  using (public.is_admin());

-- 4) 파일 저장 공간(버킷) ──────────────────────────────────────
--   bulletins : 주보 이미지·PDF
--   album     : 교회앨범 사진
insert into storage.buckets (id, name, public)
  values ('bulletins', 'bulletins', true)
  on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
  values ('album', 'album', true)
  on conflict (id) do nothing;

-- 5) 파일 접근 규칙 ────────────────────────────────────────────
drop policy if exists "주보·앨범 파일 누구나 보기" on storage.objects;
create policy "주보·앨범 파일 누구나 보기"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('bulletins', 'album'));

drop policy if exists "관리자만 파일 올리기" on storage.objects;
create policy "관리자만 파일 올리기"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id in ('bulletins', 'album') and public.is_admin()
  );

drop policy if exists "관리자만 파일 고치기" on storage.objects;
create policy "관리자만 파일 고치기"
  on storage.objects for update
  to authenticated
  using (bucket_id in ('bulletins', 'album') and public.is_admin());

drop policy if exists "관리자만 파일 지우기" on storage.objects;
create policy "관리자만 파일 지우기"
  on storage.objects for delete
  to authenticated
  using (bucket_id in ('bulletins', 'album') and public.is_admin());

-- 6) 메뉴 수정(모든 메뉴 글 고치기) ─────────────────────────────
--   관리자 페이지의 '모든 메뉴 수정'에서 저장한 글을 담아 두는 표입니다.
--   (이 부분만 따로 실행하려면 docs/supabase-cms-patch.sql 을 쓰세요)
create table if not exists public.site_contents (
  key        text primary key,
  page       text not null,
  label      text not null,
  value      text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_contents enable row level security;

drop policy if exists "사이트 내용은 누구나 보기" on public.site_contents;
create policy "사이트 내용은 누구나 보기" on public.site_contents for select to anon, authenticated using (true);

drop policy if exists "관리자만 사이트 내용 수정" on public.site_contents;
create policy "관리자만 사이트 내용 수정" on public.site_contents for insert to authenticated with check (public.is_admin());

drop policy if exists "관리자만 사이트 내용 갱신" on public.site_contents;
create policy "관리자만 사이트 내용 갱신" on public.site_contents for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "관리자만 사이트 내용 삭제" on public.site_contents;
create policy "관리자만 사이트 내용 삭제" on public.site_contents for delete to authenticated using (public.is_admin());

grant select on public.site_contents to anon, authenticated;
grant insert, update, delete on public.site_contents to authenticated;

-- 7) 스키마·테이블 기본 접근 권한 ───────────────────────────────
grant usage on schema public to anon, authenticated;
grant select on public.bulletins, public.notices, public.album_photos, public.site_contents to anon, authenticated;
grant select on public.admins to authenticated;
grant insert, update, delete on public.bulletins, public.notices, public.album_photos to authenticated;

-- ─────────────────────────────────────────────────────────────
--  끝났습니다. 이제
--   ① Project Settings → API 에서 Project URL · anon public 키 복사
--   ② Authentication → Users → Add user 에서 관리자 이메일·비밀번호 계정 생성
--      (위 0)번에 적은 이메일과 같아야 합니다)
--   ③ 홈페이지 저장소의 supabase-config.js 두 칸에 ①의 값 붙여 넣기
--  순서로 마무리하면 관리자 페이지에서 바로 등록할 수 있습니다.
--
--  * 보안을 위해 Authentication → Sign In / Providers 에서
--    'Allow new users to sign up'(새 사용자 가입 허용)은 꺼 두는 것을 권합니다.
-- ─────────────────────────────────────────────────────────────
