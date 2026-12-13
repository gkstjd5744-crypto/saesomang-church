/* ──────────────────────────────────────────────────────────────
   새소망교회 — 저장소(Supabase)에서 글 불러오기
   · data-cms="page.field" 가 붙은 요소에 site_contents 의 저장값을 넣습니다.
   · 주보(bulletin.html) · 교회앨범(album.html) 목록도 함께 불러옵니다.
   · 저장소가 연결되지 않았거나 표가 없거나 값이 비면 HTML에 적힌 기본 글이
     그대로 보입니다. (오류가 나도 화면은 절대 비우지 않습니다)
   ────────────────────────────────────────────────────────────── */

const CFG = window.SAESOMANG_SUPABASE || {};
const SDK_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const CONFIGURED = Boolean((CFG.SUPABASE_URL || '').trim() && (CFG.SUPABASE_ANON_KEY || '').trim());

if (CONFIGURED) {
  boot().catch((err) => {
    console.warn('[새소망교회] 저장소에서 내용을 불러오지 못했습니다.', err);
  });
}

async function boot() {
  const { createClient } = await import(SDK_URL);
  const sb = createClient(CFG.SUPABASE_URL.trim(), CFG.SUPABASE_ANON_KEY.trim(), {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  await applyContents(sb);
  const kind = document.body.dataset.feed;
  if (kind === 'bulletin') await loadBulletins(sb);
  else if (kind === 'album') await loadPhotos(sb);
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
    if (el.hasAttribute('data-cms-list')) renderList(el, value);
    else renderRich(el, value);
  });
  photoBoxes.forEach((box) => applyPhoto(box, saved.get(box.getAttribute('data-cms-photo'))));
}

/* 사진 칸 — 값이 있으면 사진을 채우고, 없으면 원래 디자인(교단 마크·이름)을 그대로 둡니다 */
function applyPhoto(box, url) {
  const img = box.querySelector('img');
  if (!img) return;
  if (url && String(url).trim()) {
    img.src = String(url).trim();
    img.hidden = false;
    box.classList.add('has-photo');
  } else {
    img.removeAttribute('src');
    img.hidden = true;
    box.classList.remove('has-photo');
  }
}

function publicUrl(sb, bucket, path) {
  if (!path) return '';
  const res = sb.storage.from(bucket).getPublicUrl(path);
  return (res && res.data && res.data.publicUrl) || '';
}

function formatDate(value) {
  if (!value) return '';
  return String(value).slice(0, 10).replace(/-/g, '.');
}

function arrowIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'bf-arrow');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M6 3.5 10.5 8 6 12.5');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.6');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  return svg;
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
    const li = document.createElement('li');
    li.className = 'bf-item';

    const a = document.createElement('a');
    a.className = 'bf-link';
    a.href = url || '#';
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
    kind.textContent = row.file_type === 'pdf' ? 'PDF' : '이미지';

    a.append(date, title, kind, arrowIcon());
    li.appendChild(a);
    feed.appendChild(li);
  });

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
    const fig = document.createElement('figure');
    fig.className = 'album-item';

    const a = document.createElement('a');
    a.href = url || '#';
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

  feed.hidden = false;
  const empty = document.querySelector('.album-empty');
  if (empty) empty.hidden = true;
}
