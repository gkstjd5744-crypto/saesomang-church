/* ──────────────────────────────────────────────────────────────
   새소망교회 — 저장소(Supabase)에서 글 불러오기
   · data-cms="page.field" 가 붙은 요소에 site_contents 의 저장값을 넣습니다.
   · 주보, 교회앨범, 교회 소식 목록은 날짜순으로 표시합니다.
   · 저장소가 연결되지 않았거나 표가 없거나 값이 비면 HTML에 적힌 기본 글이
     그대로 보입니다. (오류가 나도 화면은 절대 비우지 않습니다)
   ────────────────────────────────────────────────────────────── */

const CFG = window.SAESOMANG_SUPABASE || {};
const SDK_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const CONFIGURED = Boolean((CFG.SUPABASE_URL || '').trim() && (CFG.SUPABASE_ANON_KEY || '').trim());

if (CONFIGURED) {
  boot().catch((err) => {
    const errorBox = document.querySelector('.feed-error');
    if (errorBox) {
      errorBox.hidden = false;
      document.querySelector('.empty').hidden = true;
    }
    console.warn('[새소망교회] 저장소에서 내용을 불러오지 못했습니다.', err);
  });
}

async function boot() {
  const { createClient } = await import(SDK_URL);
  const sb = createClient(CFG.SUPABASE_URL.trim(), CFG.SUPABASE_ANON_KEY.trim(), {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  const feeds = { bulletin: loadBulletins, album: loadPhotos, news: loadNotices };
  const loadFeed = feeds[document.body.dataset.feed];
  await Promise.all([applyContents(sb), loadFeed?.(sb)]);
}

/* ── 페이지 글 갈아 끼우기 ─────────────────── */

/* **강조**, 줄바꿈만 지원하는 안전한 글자 처리 (HTML 을 그대로 넣지 않습니다) */
function renderRich(el, value) {
  const lines = String(value).replace(/\r\n?/g, '\n').split('\n');
  const frag = document.createDocumentFragment();
  lines.forEach((line, i) => {
    if (i) frag.appendChild(document.createElement('br'));
    line.split(/\*\*(.+?)\*\*/g).forEach((part, idx) => {
      if (!part) return;
      if (idx % 2 === 1) {
        const em = document.createElement('em');
        em.textContent = part;
        frag.appendChild(em);
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    });
  });
  el.textContent = '';
  el.appendChild(frag);
}

/* 한 줄에 하나씩 → 목록(<li>)으로 */
function renderList(el, value) {
  const frag = document.createDocumentFragment();
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      frag.appendChild(li);
    });
  el.textContent = '';
  el.appendChild(frag);
}

async function applyContents(sb) {
  const nodes = Array.from(document.querySelectorAll('[data-cms]'));
  const photoBoxes = Array.from(document.querySelectorAll('[data-cms-photo]'));
  if (!nodes.length && !photoBoxes.length) return;
  let rows;
  try {
    const { data, error } = await sb.from('site_contents').select('key,value');
    if (error) throw error;
    rows = data || [];
  } catch (err) {
    /* 표가 아직 없거나 권한이 없어도 기본 글을 그대로 둡니다 */
    console.warn('[새소망교회] 페이지 글은 기본 내용으로 보입니다.', err && err.message ? err.message : err);
    return;
  }
  const saved = new Map();
  rows.forEach((row) => {
    if (row && typeof row.key === 'string' && typeof row.value === 'string') saved.set(row.key, row.value);
  });
  nodes.forEach((el) => {
    const value = saved.get(el.getAttribute('data-cms'));
    if (value === undefined || !String(value).trim()) return;
    if (el.hasAttribute('data-optional')) el.hidden = false;
    if (el.hasAttribute('data-cms-list')) renderList(el, value);
    else renderRich(el, value);
  });
  photoBoxes.forEach((box) => applyPhoto(box, saved.get(box.getAttribute('data-cms-photo'))));
}

// 저장된 사진이 없거나 주소가 만료되면 기본 프로필을 유지합니다.
function applyPhoto(box, url) {
  const img = box.querySelector('img');
  if (!img || !url || !url.trim()) return;
  const fallback = img.src;
  img.addEventListener('error', () => { img.src = fallback; }, { once: true });
  img.src = url.trim();
}

function publicUrl(sb, bucket, path) {
  if (!path) return '';
  const res = sb.storage.from(bucket).getPublicUrl(path);
  return (res && res.data && res.data.publicUrl) || '';
}

function formatDate(value) {
  if (!value) return '';
  return String(value).slice(0, 10).replace(/-/g, '. ') + '.';
}

async function loadBulletins(sb) {
  const feed = document.getElementById('bulletinFeed');
  if (!feed) return;
  const { data, error } = await sb
    .from('bulletins')
    .select('service_date,title,file_path,file_type')
    .order('service_date', { ascending: false })
    .limit(12);
  if (error) throw error;
  if (!data || !data.length) return;

  feed.textContent = '';
  data.forEach((row) => {
    const url = publicUrl(sb, 'bulletins', row.file_path);
    if (!url) return;
    const li = document.createElement('li');
    li.className = 'bf-item';

    const a = document.createElement('a');
    a.className = 'bf-link';
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';

    const date = document.createElement('span');
    date.className = 'bf-date';
    date.textContent = formatDate(row.service_date);

    const title = document.createElement('span');
    title.className = 'bf-title';
    title.textContent = row.title || '주일 주보';

    const kind = document.createElement('span');
    kind.className = 'bf-kind';
    const extension = row.file_path.match(/\.(jpe?g|png|webp|gif|pdf)$/i);
    kind.textContent = row.file_type === 'pdf' ? 'PDF' : (extension?.[1].toUpperCase() || '이미지');

    a.append(date, title, kind);
    li.appendChild(a);
    feed.appendChild(li);
  });

  if (!feed.childElementCount) return;
  feed.hidden = false;
  const empty = document.querySelector('.bulletin-empty');
  if (empty) empty.hidden = true;
}

async function loadPhotos(sb) {
  const feed = document.getElementById('albumFeed');
  if (!feed) return;
  const { data, error } = await sb
    .from('album_photos')
    .select('photo_date,title,file_path')
    .order('photo_date', { ascending: false })
    .limit(24);
  if (error) throw error;
  if (!data || !data.length) return;

  feed.textContent = '';
  data.forEach((row) => {
    const url = publicUrl(sb, 'album', row.file_path);
    if (!url) return;
    const fig = document.createElement('figure');
    fig.className = 'album-item';

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';

    const img = document.createElement('img');
    img.src = url;
    img.alt = row.title || '새소망교회 사진';
    img.loading = 'lazy';
    img.decoding = 'async';
    a.appendChild(img);

    const cap = document.createElement('figcaption');
    const b = document.createElement('b');
    b.textContent = row.title || '교회 사진';
    const span = document.createElement('span');
    span.textContent = formatDate(row.photo_date);
    cap.append(b, span);

    fig.append(a, cap);
    feed.appendChild(fig);
  });

  if (!feed.childElementCount) return;
  feed.hidden = false;
  const empty = document.querySelector('.album-empty');
  if (empty) empty.hidden = true;
}

// 공지 본문은 HTML로 해석하지 않고 줄바꿈만 유지합니다.
async function loadNotices(sb) {
  const feed = document.getElementById('newsFeed');
  if (!feed) return;
  const { data, error } = await sb.from('notices')
    .select('notice_date,title,body')
    .order('notice_date', { ascending: false })
    .limit(50);
  if (error) throw error;
  if (!data?.length) return;

  const articles = data.map((row, index) => {
    const item = document.createElement('details');
    const summary = document.createElement('summary');
    const date = document.createElement('time');
    const title = document.createElement('span');
    const body = document.createElement('p');
    item.open = index === 0;
    date.dateTime = row.notice_date;
    date.textContent = formatDate(row.notice_date);
    title.textContent = row.title;
    body.textContent = row.body;
    summary.append(date, title);
    item.append(summary, body);
    return item;
  });
  feed.replaceChildren(...articles);
  feed.hidden = false;
  document.querySelector('.news-empty').hidden = true;
}
