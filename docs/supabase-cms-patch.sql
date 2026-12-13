-- ─────────────────────────────────────────────────────────────
--  새소망교회 홈페이지 — '모든 메뉴 수정' 표(site_contents) 추가 스크립트
--
--  · 이미 docs/supabase-setup.sql 을 실행해 둔 프로젝트에서 한 번만 실행하면 됩니다.
--    (관리자 명단 표(admins)와 관리자 판별 함수(is_admin)가 먼저 있어야 합니다.)
--  · Supabase 대시보드 → 왼쪽 SQL Editor → New query →
--    이 파일 전체를 붙여 넣고 오른쪽 아래 Run 을 누르면 됩니다.
--  · 여러 번 실행해도 안전하도록 작성했습니다.
--
--  실행하면 관리자 페이지(admin.html)의 '모든 메뉴 수정'에서 고친 글이
--  이 표에 쌓이고, 각 메뉴 페이지가 그 값을 읽어 화면에 보여 줍니다.
--  실행하기 전에는 사이트가 지금처럼 HTML에 적힌 기본 글을 그대로 보여 줍니다.
-- ─────────────────────────────────────────────────────────────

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

-- ─────────────────────────────────────────────────────────────
--  끝났습니다. 관리자 페이지(admin.html)를 새로 고쳐 로그인한 뒤
--  '모든 메뉴 수정'에서 글을 고치고 [저장]을 누르면 됩니다.
-- ─────────────────────────────────────────────────────────────
