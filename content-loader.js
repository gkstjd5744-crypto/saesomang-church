/* ──────────────────────────────────────────────────────────────
   새소망교회 — 주보(bulletin.html) · 교회앨범(album.html) 자동 불러오기
   supabase-config.js 의 url·anonKey 가 채워져 있고, 저장소에 글이 있을 때만
   목록을 그립니다. 비어 있으면 기존 '준비 중' 안내를 그대로 둡니다.
   ────────────────────────────────────────────────────────────── */

const CFG = window.SAESOMANG_SUPABASE || {};
const SDK_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const CONFIGURED = Boolean((CFG.SUPABASE_URL || '').trim() && (CFG.SUPABASE_ANON_KEY || '').trim());

if (CONFIGURED) {
  boot().catch((err) => {
    console.warn('[새소망교회] 저장소에서 목록을 불러오지 못했습니다.', err);
  });
}

async function boot() {
  const { createClient } = await import(SDK_URL);
  const sb = createClient(CFG.SUPABASE_URL.trim(), CFG.SUPABASE_ANON_KEY.trim(), {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  const kind = document.body.dataset.feed;
  if (kind === 'bulletin') await loadBulletins(sb);
  else if (kind === 'album') await loadPhotos(sb);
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
