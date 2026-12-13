# 새소망교회 홈페이지

인천광역시 미추홀구 용현동 **새소망교회**(대한예수교장로회 합동 · 용천노회) 공식 홈페이지입니다.

- 주소: 인천광역시 미추홀구 매소홀로53번길 14 (용현동 627-418 · 22190)
- 전화: 032-888-8726
- 담임목사: 윤재식

## 예배 시간

| 예배 | 시간 |
| --- | --- |
| 주일오전예배 1부 | 주일 오전 9:00 |
| 주일오전예배 2부 | 주일 오전 11:00 |
| 주일오후예배 | 주일 오후 3:00 |
| 수요저녁예배 | 수요일 저녁 7:30 |
| 금요철야기도회 | 금요일 밤 9:00 |
| 새벽기도회 | 주일~금 새벽 5:00 |

## 사이트

- 공개 주소: https://gkstjd5744-crypto.github.io/saesomang-church/
- GitHub Pages (`main` 브랜치 루트)로 배포됩니다.

## 파일

- `index.html` — 메인(홈). 히어로와 교회소개·예배 시간·오시는 길 요약
- `about.html` — 교회소개(담임목사 인사, 교회가 지향하는 세 가지)
- `worship.html` — 예배안내(예배 시간, 부서별 모임, 버스 안내)
- `bulletin.html` — 주보(주간 주보 안내, 매주 주일 주보를 올리는 자리)
- `ministry.html` — 교회사역(국내·해외·구제사역과 선교·구제 파트너)
- `welcome.html` — 새가족(처음 오신 분을 위한 세 걸음)
- `album.html` — 교회앨범(예배와 일상 사진)
- `visit.html` — 오시는 길(약도, 주소·전화·팩스, 수양관, 대중교통)
- `admin.html` — 관리자 페이지(주보·교회 소식·앨범 등록). 상단 메뉴에는 넣지 않고 푸터 맨 아래 작은 '관리자' 링크와 `/admin.html` 주소로만 들어간다.
- `admin.css`, `admin.js` — 관리자 페이지 전용 스타일·스크립트
- `supabase-config.js` — 저장소(Supabase) Project URL·anon key를 적는 파일(비어 있으면 '준비 중' 상태 유지)
- `content-loader.js`, `content.css` — 주보·앨범 페이지가 저장소의 글·사진을 불러와 그리는 코드
- `docs/supabase-setup.sql` — Supabase SQL Editor에 붙여 넣을 표·버킷·권한 설정 스크립트
- `styles.css`, `script.js` — 모든 페이지가 함께 쓰는 공통 스타일·스크립트
- `robots.txt`, `sitemap.xml` — 네이버 서치어드바이저·구글 서치콘솔 등록용(관리자 페이지는 수집 제외)
- `og-image.png` — 카카오톡·네이버 공유 미리보기 이미지(1200×630)
- `.nojekyll` — GitHub Pages가 파일을 그대로 제공하도록 함

## 관리자 페이지 (주보·소식·앨범 등록)

`/admin.html` 에서 관리자 이메일·비밀번호로 로그인한 뒤 세 가지를 등록합니다.

1. **주보 등록** — 주일 날짜, 제목, 주보 이미지/PDF → `bulletin.html` 에 최신순으로 표시
2. **교회 소식(공지)** — 제목, 날짜, 내용 → 저장소에 보관(공개 페이지는 추후 연결)
3. **교회 앨범** — 사진 제목, 날짜, 사진 → `album.html` 에 최신순으로 표시

글이 저장되는 곳은 무료 저장소 **Supabase**입니다. 연결 전에는 관리자 페이지에
'저장소 연결 대기 중 (Supabase 연결 후 바로 업로드 가능)' 안내가 뜨고,
`bulletin.html`·`album.html` 은 기존 '준비 중' 안내를 그대로 보여 줍니다.

연결 순서는 `docs/supabase-setup.sql` 머리말 주석과 관리자 페이지의
'저장소(Supabase) 연결 방법'에 적혀 있습니다. 요약하면,
① Supabase 프로젝트 생성 → ② SQL Editor에서 `docs/supabase-setup.sql` 실행(맨 위 관리자 이메일 수정)
→ ③ Project Settings → API 의 `Project URL`·`anon public` 키를 `supabase-config.js` 두 칸에 붙여 넣기
→ ④ Authentication → Users 에 관리자 계정 추가 → ⑤ `/admin.html` 로그인.

내용 수정은 해당 페이지의 html 파일을 고쳐서 커밋하면 몇 분 안에 사이트에 반영됩니다.
상단 메뉴·푸터는 페이지마다 같은 마크업을 쓰므로, 메뉴를 바꿀 때는 여덟 개 공개 html과 `admin.html`의 머리말을 함께 고친다.

## 새 페이지를 만들 때
- 본문 섹션에는 `class="section is-tint"`를 붙인다. 옅은 하늘색 배경이 모든 메뉴 페이지에 동일하게 깔린다.
- 상단 메뉴는 8개 html 모두 같은 내용으로 맞춘다.
- `예배안내`는 클릭하면 하위 메뉴(`예배 시간` → worship.html, `주보` → bulletin.html)가 열리는 버튼이다. 하위 메뉴 제목·링크는 페이지마다 `.nav-item.has-sub` 안에서 함께 고친다.
