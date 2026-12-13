/* ──────────────────────────────────────────────────────────────
   새소망교회 관리자 페이지 — Supabase 연동
   · supabase-config.js 의 url·anonKey 가 채워지면 바로 동작합니다.
   · 비어 있으면 화면만 보여 주고 '연결 대기' 상태로 둡니다.
   ────────────────────────────────────────────────────────────── */

const CFG = window.SAESOMANG_SUPABASE || {};
const CONFIGURED = Boolean((CFG.SUPABASE_URL || '').trim() && (CFG.SUPABASE_ANON_KEY || '').trim());
const SDK_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const MAX_BYTES = 20 * 1024 * 1024;

const $ = (id) => document.getElementById(id);

const els = {
  banner: $('storeBanner'),
  help: $('setupHelp'),
  loginCard: $('loginCard'),
  loginForm: $('loginForm'),
  loginEmail: $('loginEmail'),
  loginPassword: $('loginPassword'),
  loginSubmit: $('loginSubmit'),
  msgLogin: $('msgLogin'),
  app: $('adminApp'),
  barText: $('barText'),
  whoami: $('whoami'),
  btnLogout: $('btnLogout'),
  forms: {
    bulletin: $('formBulletin'),
    notice: $('formNotice'),
    album: $('formAlbum')
  }
};

let client = null;
let session = null;

/* ── 화면 상태 ─────────────────────────────── */
function setMsg(el, text, kind) {
  if (!el) return;
  el.textContent = text || '';
  el.className = 'admin-msg' + (kind ? ' is-' + kind : '');
}

function lockApp(locked, reason) {
  if (!els.app) return;
  els.app.classList.toggle('is-locked', locked);
  els.app.querySelectorAll('.admin-panel input, .admin-panel textarea, .admin-panel button[type="submit"]').forEach((el) => {
    el.disabled = locked;
  });
  if (els.btnLogout) els.btnLogout.hidden = locked;
  if (els.whoami) els.whoami.textContent = locked ? '—' : (session && session.user ? session.user.email : '—');
  if (els.barText) {
    els.barText.textContent = locked
      ? (reason || '로그인하면 등록할 수 있습니다.')
      : ('로그인됨 · ' + (session && session.user ? session.user.email : ''));
  }
}

function setBanner(on) {
  if (!els.banner) return;
  els.banner.classList.toggle('is-on', on);
  const strong = els.banner.querySelector('strong');
  const p = els.banner.querySelector('p');
  if (on) {
    if (strong) strong.textContent = '저장소 연결됨 (주보·소식·앨범을 바로 올릴 수 있습니다)';
    if (p) p.textContent = 'Supabase 저장소가 연결되어 있습니다. 관리자 계정으로 로그인해 주세요.';
  } else {
    if (strong) strong.textContent = '저장소 연결 대기 중 (Supabase 연결 후 바로 업로드 가능)';
    if (p) p.textContent = '글과 사진이 저장될 무료 저장소가 아직 연결되지 않았습니다. 연결이 끝나면 이 화면에서 바로 주보·소식·앨범을 올릴 수 있습니다. 아래 ‘저장소(Supabase) 연결 방법’을 펴면 순서를 볼 수 있습니다.';
  }
}

function formatDate(value) {
  if (!value) return '';
  const s = String(value).slice(0, 10);
  return s.replace(/-/g, '.');
}

function humanSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + 'KB';
  return (bytes / 1024 / 1024).toFixed(1) + 'MB';
}

function describeError(err) {
  const m = (err && (err.message || err.error_description)) || String(err || '');
  if (/relation .* does not exist|Could not find the table|schema cache/i.test(m)) {
    return '저장소 표(테이블)가 아직 없습니다. docs/supabase-setup.sql 을 Supabase SQL Editor에서 먼저 실행해 주세요.';
  }
  if (/row-level security|permission denied|JWT|invalid claim/i.test(m)) {
    return '권한이 없습니다. 관리자 계정으로 로그인했는지, SQL 안의 관리자 이메일(admins)이 지금 계정과 같은지 확인해 주세요.';
  }
  if (/Bucket not found/i.test(m)) {
    return '사진 저장 공간(bucket)이 없습니다. docs/supabase-setup.sql 을 실행해 주세요.';
  }
  if (/Invalid login credentials/i.test(m)) return '이메일 또는 비밀번호가 맞지 않습니다.';
  if (/Email not confirmed/i.test(m)) return '이메일 확인이 끝나지 않은 계정입니다. Supabase Authentication → Users 에서 확인 처리해 주세요.';
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return '저장소에 연결하지 못했습니다. 인터넷 연결과 supabase-config.js 의 Project URL 을 확인해 주세요.';
  if (/already exists/i.test(m)) return '이미 있는 항목입니다.';
  return m || '알 수 없는 오류가 생겼습니다.';
}

/* ── Supabase 연결 ─────────────────────────── */
async function connect() {
  const mod = await import(SDK_URL);
  client = mod.createClient(CFG.SUPABASE_URL.trim(), CFG.SUPABASE_ANON_KEY.trim(), {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });
  const { data } = await client.auth.getSession();
  session = data ? data.session : null;
}

/* ── 목록 렌더 ─────────────────────────────── */
function emptyItem(text) {
  const li = document.createElement('li');
  li.className = 'is-empty';
  li.textContent = text;
  return li;
}

function iconFile() {
  const span = document.createElement('span');
  span.className = 'ai-thumb';
  span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3.5h6.8L19 9v11.5H7z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M13.6 3.5V9H19M9.9 11.8h6.2M9.9 14.8h6.2M9.9 17.8h3.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  return span;
}

function thumbImage(url) {
  const span = document.createElement('span');
  span.className = 'ai-thumb';
  const img = document.createElement('img');
  img.src = url;
  img.alt = '';
  img.loading = 'lazy';
  span.appendChild(img);
  return span;
}

function actionLink(url, label) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = label;
  return a;
}

function actionDelete(onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = '삭제';
  b.addEventListener('click', onClick);
  return b;
}

function renderBulletins(rows) {
  const list = $('listBulletin');
  const count = $('countBulletin');
  if (!list) return;
  list.textContent = '';
  if (count) count.textContent = rows.length ? rows.length + '건' : '0건';
  if (!rows.length) {
    list.appendChild(emptyItem('아직 등록된 주보가 없습니다. 첫 주보를 올려 보세요.'));
    return;
  }
  rows.forEach((row) => {
    const li = document.createElement('li');
    li.className = 'admin-item';
    const url = publicUrl('bulletins', row.file_path);
    if (row.file_type === 'pdf') li.appendChild(iconFile());
    else if (url) li.appendChild(thumbImage(url));

    const main = document.createElement('div');
    main.className = 'ai-main';
    const b = document.createElement('b');
    b.textContent = row.title || '주일 주보';
    const span = document.createElement('span');
    span.textContent = [formatDate(row.service_date), row.file_type === 'pdf' ? 'PDF' : '이미지'].filter(Boolean).join(' · ');
    main.append(b, span);

    const acts = document.createElement('div');
    acts.className = 'ai-actions';
    if (url) acts.appendChild(actionLink(url, '보기'));
    acts.appendChild(actionDelete(() => removeBulletin(row)));

    li.append(main, acts);
    list.appendChild(li);
  });
}

function renderNotices(rows) {
  const list = $('listNotice');
  const count = $('countNotice');
  if (!list) return;
  list.textContent = '';
  if (count) count.textContent = rows.length ? rows.length + '건' : '0건';
  if (!rows.length) {
    list.appendChild(emptyItem('아직 등록된 소식이 없습니다.'));
    return;
  }
  rows.forEach((row) => {
    const li = document.createElement('li');
    li.className = 'admin-item';
    li.appendChild(iconFile());
    const main = document.createElement('div');
    main.className = 'ai-main';
    const b = document.createElement('b');
    b.textContent = row.title || '(제목 없음)';
    const span = document.createElement('span');
    const preview = (row.body || '').replace(/\s+/g, ' ').trim();
    span.textContent = [formatDate(row.notice_date), preview.length > 46 ? preview.slice(0, 46) + '…' : preview].filter(Boolean).join(' · ');
    main.append(b, span);
    const acts = document.createElement('div');
    acts.className = 'ai-actions';
    acts.appendChild(actionDelete(() => removeNotice(row)));
    li.append(main, acts);
    list.appendChild(li);
  });
}

function renderPhotos(rows) {
  const list = $('listAlbum');
  const count = $('countAlbum');
  if (!list) return;
  list.textContent = '';
  if (count) count.textContent = rows.length ? rows.length + '건' : '0건';
  if (!rows.length) {
    list.appendChild(emptyItem('아직 등록된 사진이 없습니다.'));
    return;
  }
  rows.forEach((row) => {
    const li = document.createElement('li');
    li.className = 'admin-item';
    const url = publicUrl('album', row.file_path);
    li.appendChild(url ? thumbImage(url) : iconFile());
    const main = document.createElement('div');
    main.className = 'ai-main';
    const b = document.createElement('b');
    b.textContent = row.title || '교회 사진';
    const span = document.createElement('span');
    span.textContent = formatDate(row.photo_date);
    main.append(b, span);
    const acts = document.createElement('div');
    acts.className = 'ai-actions';
    if (url) acts.appendChild(actionLink(url, '보기'));
    acts.appendChild(actionDelete(() => removePhoto(row)));
    li.append(main, acts);
    list.appendChild(li);
  });
}

function publicUrl(bucket, path) {
  if (!client || !path) return '';
  const res = client.storage.from(bucket).getPublicUrl(path);
  return (res && res.data && res.data.publicUrl) || '';
}

/* ── 불러오기 ──────────────────────────────── */
async function loadBulletins() {
  const { data, error } = await client.from('bulletins').select('*').order('service_date', { ascending: false }).limit(50);
  if (error) throw error;
  renderBulletins(data || []);
}

async function loadNotices() {
  const { data, error } = await client.from('notices').select('*').order('notice_date', { ascending: false }).limit(50);
  if (error) throw error;
  renderNotices(data || []);
}

async function loadPhotos() {
  const { data, error } = await client.from('album_photos').select('*').order('photo_date', { ascending: false }).limit(50);
  if (error) throw error;
  renderPhotos(data || []);
}

async function loadAll() {
  try {
    await Promise.all([loadBulletins(), loadNotices(), loadPhotos()]);
  } catch (err) {
    const text = describeError(err);
    setMsg($('msgBulletin'), text, 'err');
  }
}

/* ── 파일 올리기 ───────────────────────────── */
function safeName(name) {
  return String(name || 'file')
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}._-]+/gu, '_')
    .replace(/^_+|_+$/g, '')
    .slice(-70) || 'file';
}

function checkFile(file, allowPdf) {
  if (!file) return '올릴 파일을 선택해 주세요.';
  if (file.size > MAX_BYTES) return '파일이 너무 큽니다. 20MB까지 올릴 수 있습니다.';
  const isPdf = file.type === 'application/pdf';
  if (isPdf && !allowPdf) return '사진 파일(JPG·PNG·WEBP)만 올릴 수 있습니다.';
  if (!isPdf && !/^image\//.test(file.type)) return '이미지 또는 PDF 파일만 올릴 수 있습니다.';
  return '';
}

async function upload(bucket, dateStr, file) {
  const path = dateStr + '/' + Date.now() + '-' + safeName(file.name);
  const { error } = await client.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type || undefined
  });
  if (error) throw error;
  return path;
}

/* ── 삭제 ──────────────────────────────────── */
async function removeBulletin(row) {
  if (!window.confirm('이 주보를 삭제할까요? 되돌릴 수 없습니다.')) return;
  try {
    if (row.file_path) await client.storage.from('bulletins').remove([row.file_path]);
    const { error } = await client.from('bulletins').delete().eq('id', row.id);
    if (error) throw error;
    setMsg($('msgBulletin'), '삭제했습니다.', 'ok');
    await loadBulletins();
  } catch (err) {
    setMsg($('msgBulletin'), describeError(err), 'err');
  }
}

async function removeNotice(row) {
  if (!window.confirm('이 소식을 삭제할까요? 되돌릴 수 없습니다.')) return;
  try {
    const { error } = await client.from('notices').delete().eq('id', row.id);
    if (error) throw error;
    setMsg($('msgNotice'), '삭제했습니다.', 'ok');
    await loadNotices();
  } catch (err) {
    setMsg($('msgNotice'), describeError(err), 'err');
  }
}

async function removePhoto(row) {
  if (!window.confirm('이 사진을 삭제할까요? 되돌릴 수 없습니다.')) return;
  try {
    if (row.file_path) await client.storage.from('album').remove([row.file_path]);
    const { error } = await client.from('album_photos').delete().eq('id', row.id);
    if (error) throw error;
    setMsg($('msgAlbum'), '삭제했습니다.', 'ok');
    await loadPhotos();
  } catch (err) {
    setMsg($('msgAlbum'), describeError(err), 'err');
  }
}

/* ── 등록 ──────────────────────────────────── */
async function submitBulletin(e) {
  e.preventDefault();
  const msg = $('msgBulletin');
  const btn = $('bulletinSubmit');
  const date = $('bulletinDate').value;
  const title = $('bulletinTitle').value.trim();
  const file = $('bulletinFile').files[0];

  if (!date) return setMsg(msg, '주일 날짜를 골라 주세요.', 'err');
  const fileErr = checkFile(file, true);
  if (fileErr) return setMsg(msg, fileErr, 'err');

  btn.classList.add('is-busy');
  setMsg(msg, '올리는 중…', 'info');
  try {
    const path = await upload('bulletins', date, file);
    const kind = file.type === 'application/pdf' ? 'pdf' : 'image';
    const { error } = await client.from('bulletins').insert({
      service_date: date,
      title: title || '주일 주보',
      file_path: path,
      file_type: kind
    });
    if (error) throw error;
    els.forms.bulletin.reset();
    $('bulletinDate').value = date;
    setMsg(msg, '등록했습니다. 주보 페이지에 바로 보입니다.', 'ok');
    await loadBulletins();
  } catch (err) {
    setMsg(msg, describeError(err), 'err');
  } finally {
    btn.classList.remove('is-busy');
  }
}

async function submitNotice(e) {
  e.preventDefault();
  const msg = $('msgNotice');
  const btn = $('noticeSubmit');
  const title = $('noticeTitle').value.trim();
  const body = $('noticeBody').value.trim();
  const date = $('noticeDate').value;

  if (!title) return setMsg(msg, '제목을 적어 주세요.', 'err');
  if (!date) return setMsg(msg, '날짜를 골라 주세요.', 'err');
  if (!body) return setMsg(msg, '내용을 적어 주세요.', 'err');

  btn.classList.add('is-busy');
  setMsg(msg, '등록하는 중…', 'info');
  try {
    const { error } = await client.from('notices').insert({ notice_date: date, title: title, body: body });
    if (error) throw error;
    els.forms.notice.reset();
    $('noticeDate').value = date;
    setMsg(msg, '등록했습니다.', 'ok');
    await loadNotices();
  } catch (err) {
    setMsg(msg, describeError(err), 'err');
  } finally {
    btn.classList.remove('is-busy');
  }
}

async function submitAlbum(e) {
  e.preventDefault();
  const msg = $('msgAlbum');
  const btn = $('albumSubmit');
  const title = $('albumTitle').value.trim();
  const date = $('albumDate').value;
  const file = $('albumFile').files[0];

  if (!date) return setMsg(msg, '날짜를 골라 주세요.', 'err');
  const fileErr = checkFile(file, false);
  if (fileErr) return setMsg(msg, fileErr, 'err');

  btn.classList.add('is-busy');
  setMsg(msg, '올리는 중…', 'info');
  try {
    const path = await upload('album', date, file);
    const { error } = await client.from('album_photos').insert({
      photo_date: date,
      title: title || '교회 사진',
      file_path: path
    });
    if (error) throw error;
    els.forms.album.reset();
    $('albumDate').value = date;
    setMsg(msg, '등록했습니다. 교회앨범 페이지에 바로 보입니다.', 'ok');
    await loadPhotos();
  } catch (err) {
    setMsg(msg, describeError(err), 'err');
  } finally {
    btn.classList.remove('is-busy');
  }
}

/* ── 로그인 / 로그아웃 ─────────────────────── */
async function doLogin(e) {
  e.preventDefault();
  if (!client) return;
  const email = $('loginEmail').value.trim();
  const pw = $('loginPassword').value;
  if (!email || !pw) return setMsg(els.msgLogin, '이메일과 비밀번호를 모두 적어 주세요.', 'err');

  els.loginSubmit.classList.add('is-busy');
  setMsg(els.msgLogin, '로그인하는 중…', 'info');
  const { data, error } = await client.auth.signInWithPassword({ email: email, password: pw });
  els.loginSubmit.classList.remove('is-busy');

  if (error) return setMsg(els.msgLogin, describeError(error), 'err');

  session = data.session;
  setMsg(els.msgLogin, '', '');
  els.loginPassword.value = '';
  applySession();
  await loadAll();
}

async function doLogout() {
  if (!client) return;
  await client.auth.signOut();
  session = null;
  applySession();
  setMsg(els.msgLogin, '로그아웃했습니다.', 'ok');
}

function applySession() {
  const loggedIn = Boolean(session && session.user);
  if (els.loginCard) els.loginCard.hidden = loggedIn;
  lockApp(!loggedIn, CONFIGURED ? '로그인하면 등록할 수 있습니다.' : '저장소 연결 후 사용할 수 있습니다.');
}

/* ── 탭 ────────────────────────────────────── */
function setupTabs() {
  const tabs = Array.from(document.querySelectorAll('.admin-tab'));
  const panels = Array.from(document.querySelectorAll('.admin-panel'));
  const activate = (key) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === key;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach((p) => {
      p.classList.toggle('is-on', p.id === 'panel-' + key);
    });
  };
  tabs.forEach((t) => t.addEventListener('click', () => activate(t.dataset.tab)));
  tabs.forEach((t, i) => {
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      activate(next.dataset.tab);
    });
  });
}

/* ── 시작 ──────────────────────────────────── */
function todayValue() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

function initDates() {
  const today = todayValue();
  ['bulletinDate', 'noticeDate', 'albumDate'].forEach((id) => {
    const el = $(id);
    if (el && !el.value) el.value = today;
  });
}

async function init() {
  setupTabs();
  initDates();

  /* 암호화되지 않은 http 주소에서는 비밀번호 입력 전에 알려 준다 */
  const httpWarn = $('httpWarn');
  if (httpWarn && window.location.protocol === 'http:') httpWarn.hidden = false;

  els.forms.bulletin.addEventListener('submit', submitBulletin);
  els.forms.notice.addEventListener('submit', submitNotice);
  els.forms.album.addEventListener('submit', submitAlbum);
  els.loginForm.addEventListener('submit', doLogin);

  if (!CONFIGURED) {
    setBanner(false);
    lockApp(true, '저장소 연결 후 사용할 수 있습니다.');
    [els.loginEmail, els.loginPassword, els.loginSubmit].forEach((el) => { if (el) el.disabled = true; });
    setMsg(els.msgLogin, '아직 저장소가 연결되지 않았습니다. Supabase 연결 후 이메일·비밀번호로 로그인할 수 있습니다.', 'info');
    if (els.help) els.help.open = true;
    return;
  }

  setBanner(true);
  if (els.help) els.help.hidden = true;
  [els.loginEmail, els.loginPassword, els.loginSubmit].forEach((el) => { if (el) el.disabled = false; });
  lockApp(true, '로그인 중…');
  setMsg(els.msgLogin, '저장소에 연결하는 중…', 'info');

  try {
    await connect();
  } catch (err) {
    setMsg(els.msgLogin, '저장소에 연결하지 못했습니다. supabase-config.js 의 Project URL·anon key 를 확인해 주세요.', 'err');
    lockApp(true, '저장소 연결을 확인해 주세요.');
    return;
  }

  setMsg(els.msgLogin, '', '');
  applySession();

  els.btnLogout.addEventListener('click', doLogout);

  if (session && session.user) {
    await loadAll();
  }

  client.auth.onAuthStateChange((event, s) => {
    session = s;
    setTimeout(() => { applySession(); }, 0);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
