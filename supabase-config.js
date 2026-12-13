/* ──────────────────────────────────────────────────────────────
   새소망교회 홈페이지 — 저장소(Supabase) 연결 설정
   ──────────────────────────────────────────────────────────────
   아래 두 칸이 채워져 있으면 관리자 페이지(admin.html)에서 주보·교회 소식·앨범
   사진을 올리고, bulletin.html · album.html 에 자동으로 표시됩니다.

   1) SUPABASE_URL       : Supabase 프로젝트의 'Project URL'
                           예) https://abcdefghijklmnop.supabase.co
   2) SUPABASE_ANON_KEY  : Supabase 프로젝트의 'Publishable key'
                           (sb_publishable_... 로 시작하는 공개 키. 예전 프로젝트는
                            'anon public' 키, eyJ... 로 시작하는 긴 문자열)

   * 이 키는 '공개되어도 되는' 키입니다. 권한은 Supabase 안의 RLS(행 수준
     보안) 정책이 정하므로, 이 파일에 적어 사이트에 올려도 안전합니다.
     절대 적으면 안 되는 것은 'secret key' / 'service_role' 키입니다.
   * 두 칸이 비어 있는 동안에는 사이트가 지금처럼 '준비 중' 안내를 그대로
     보여 주고, 관리자 페이지에는 연결 대기 안내가 뜹니다.
   ────────────────────────────────────────────────────────────── */
window.SAESOMANG_SUPABASE = {
  SUPABASE_URL: "https://uhifkuhwvlqilqupvbfl.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_MAIXzouZ4DFJ3UXKkh06Dw_56jODPPf"
};
