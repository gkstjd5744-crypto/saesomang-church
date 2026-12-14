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
  els.app.querySelectorAll('.admin-panel input, .admin-panel textarea, .admin-panel button').forEach((el) => {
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
    if (strong) strong.textContent = '저장소 연결됨';
    if (p) p.textContent = '';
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
  const { error } = await client.auth.getSession();
  if (error) throw error;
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
  if (!client || els.loginSubmit.disabled) return;
  const email = els.loginEmail.value.trim();
  const password = els.loginPassword.value;
  if (!email || !password) return setMsg(els.msgLogin, '이메일과 비밀번호를 모두 적어 주세요.', 'err');

  els.loginSubmit.disabled = true;
  setMsg(els.msgLogin, '로그인하는 중…', 'info');
  try {
    // 실제 로그인과 세션 복원 모두 아래의 관리자 명단 확인을 거칩니다.
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
  } catch (err) {
    setMsg(els.msgLogin, describeError(err), 'err');
    els.loginSubmit.disabled = false;
  } finally {
    els.loginPassword.value = '';
  }
}

async function doLogout() {
  const { error } = await client.auth.signOut({ scope: 'local' });
  if (error) {
    els.barText.textContent = '로그아웃하지 못했습니다. 다시 시도해 주세요.';
    return;
  }
  setMsg(els.msgLogin, '로그아웃했습니다.', 'ok');
}

// 다른 탭에서 로그인하거나 로그아웃하면 진행 중인 이전 권한 확인은 무시합니다.
let sessionVersion = 0;
async function syncSession(next) {
  const version = ++sessionVersion;
  if (session?.user && session.user.id === next?.user?.id && session.user.email === next.user.email) {
    session = next;
    return;
  }
  session = null;
  applySession();
  if (!next?.user) {
    els.loginSubmit.disabled = false;
    return;
  }

  els.loginSubmit.disabled = true;
  setMsg(els.msgLogin, '관리자 권한을 확인하는 중…', 'info');
  try {
    const { data, error } = await client.from('admins').select('email')
      .eq('email', next.user.email).maybeSingle();
    if (version !== sessionVersion) return;
    if (error) throw error;
    if (!data) {
      setMsg(els.msgLogin, '관리자 명단에 등록되지 않은 계정입니다.', 'err');
      await client.auth.signOut({ scope: 'local' });
      return;
    }
    session = next;
    setMsg(els.msgLogin, '', '');
    applySession();
    await Promise.all([loadAll(), loadCmsValues()]);
  } catch (err) {
    if (version === sessionVersion) setMsg(els.msgLogin, describeError(err), 'err');
  } finally {
    if (version === sessionVersion) els.loginSubmit.disabled = false;
  }
}

function applySession() {
  const loggedIn = Boolean(session && session.user);
  if (els.loginCard) els.loginCard.hidden = loggedIn;
  lockApp(!loggedIn, CONFIGURED ? '로그인하면 등록할 수 있습니다.' : '저장소 연결 후 사용할 수 있습니다.');
  if (!loggedIn && CMS_GROUPS.length) {
    showCmsAlert('info', '위에서 로그인하면 선택한 메뉴의 내용을 수정할 수 있습니다.');
  }
}

/* ── 탭 ────────────────────────────────────── */
let activateTab = function () {};

function setupTabs() {
  const tabs = Array.from(document.querySelectorAll('.admin-tab'));
  const panels = Array.from(document.querySelectorAll('.admin-panel'));
  const activate = (key) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === key;
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach((p) => {
      p.classList.toggle('is-on', p.id === 'panel-' + key);
    });
  };
  activateTab = activate;
  activate('bulletin');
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

/* ── 모든 메뉴 수정 (site_contents) ─────────── */
const CMS_GROUPS = (window.SAESOMANG_CMS && Array.isArray(window.SAESOMANG_CMS.groups)) ? window.SAESOMANG_CMS.groups : [];
const CMS_PATCH_FILE = 'docs/supabase-cms-patch.sql';
const cmsState = { saved: new Map(), inputs: new Map(), active: 'about', tableReady: false, loaded: false };
const cmsPhotos = new Map();

function cmsNorm(v) {
  return String(v == null ? '' : v).replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').trim();
}

function cmsTableMissing(err) {
  const m = (err && (err.message || err.error_description)) || String(err || '');
  return /does not exist|Could not find the table|schema cache|not find the table/i.test(m);
}

function cmsEl(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}

function showCmsAlert(kind, text, withLink) {
  const box = $('cmsAlert');
  if (!box) return;
  box.textContent = '';
  box.hidden = false;
  box.className = 'cms-alert' + (kind ? ' is-' + kind : '');
  box.appendChild(cmsEl('p', '', text));
  if (withLink) {
    const a = cmsEl('a', 'cms-link', 'docs/supabase-cms-patch.sql 열기');
    a.href = CMS_PATCH_FILE;
    a.target = '_blank';
    a.rel = 'noopener';
    box.appendChild(a);
  }
}

function buildCmsField(group, field) {
  if (field.type === 'photo') return buildCmsPhotoField(group, field);
  const wrap = cmsEl('label', 'cms-field');
  wrap.dataset.key = field.key;
  wrap.appendChild(cmsEl('span', 'cf-label', field.label));

  let input;
  if (field.type === 'text') {
    input = document.createElement('input');
    input.type = 'text';
  } else {
    input = document.createElement('textarea');
    const lines = String(field.def || '').split('\n').length;
    input.rows = field.type === 'list' ? 6 : Math.min(6, Math.max(3, lines + 1));
  }
  input.className = 'cms-input';
  input.value = field.def || '';
  input.dataset.cmsKey = field.key;
  input.setAttribute('aria-label', group.label + ' · ' + field.label);
  input.addEventListener('input', () => {
    wrap.classList.toggle('is-changed', cmsNorm(input.value) !== cmsNorm(field.def));
    syncGroupDirty(group.id);
  });
  wrap.appendChild(input);

  if (field.type === 'list') {
    wrap.appendChild(cmsEl('small', 'cf-hint', '한 줄에 하나씩 적으면 목록으로 나타납니다.'));
  }
  cmsState.inputs.set(field.key, input);
  return wrap;
}

/* 사진 항목 — 파일을 고르면 미리보기, 저장할 때 album 버킷에 올리고 주소를 저장합니다 */
function setPhotoPreview(key) {
  const st = cmsPhotos.get(key);
  if (!st) return;
  const savedUrl = cmsState.saved.get(key) || '';
  if (st.previewUrl) URL.revokeObjectURL(st.previewUrl);
  st.previewUrl = st.file ? URL.createObjectURL(st.file) : '';
  const fallback = 'assets/pastor.jpg';
  st.img.onerror = () => {
    st.img.onerror = null;
    st.img.src = fallback;
  };
  st.img.src = st.previewUrl || (!st.remove && savedUrl) || fallback;
  st.prev.hidden = false;
  st.removeBtn.hidden = !(st.file || (!st.remove && savedUrl));
  st.wrap.classList.toggle('is-changed', Boolean(st.file || st.remove));
}

function buildCmsPhotoField(group, field) {
  const wrap = cmsEl('div', 'cms-field cms-field-photo');
  wrap.dataset.key = field.key;
  wrap.appendChild(cmsEl('span', 'cf-label', field.label));

  const box = cmsEl('div', 'cms-photo');
  const prev = cmsEl('div', 'cms-photo-prev');
  prev.hidden = true;
  const img = document.createElement('img');
  img.alt = '담임목사 사진 미리보기';
  prev.appendChild(img);

  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.className = 'cms-file';
  input.setAttribute('aria-label', group.label + ' · ' + field.label);

  const actions = cmsEl('div', 'cms-photo-actions');
  actions.appendChild(cmsEl('span', 'cf-hint', 'JPG·PNG 사진 한 장, 20MB까지. 새 사진은 아치 안에 표시됩니다. 사진을 빼면 기본 프로필로 돌아갑니다.'));
  const removeBtn = cmsEl('button', 'btn btn-sm', '사진 빼기');
  removeBtn.type = 'button';
  removeBtn.hidden = true;
  actions.appendChild(removeBtn);

  box.append(prev, input, actions);
  wrap.appendChild(box);

  cmsPhotos.set(field.key, { input, prev, img, removeBtn, file: null, remove: false, wrap });

  setPhotoPreview(field.key);
  input.addEventListener('change', () => {
    const st = cmsPhotos.get(field.key);
    st.file = input.files && input.files[0] ? input.files[0] : null;
    if (st.file) st.remove = false;
    setPhotoPreview(field.key);
    syncGroupDirty(group.id);
  });
  removeBtn.addEventListener('click', () => {
    const st = cmsPhotos.get(field.key);
    st.file = null;
    st.remove = true;
    input.value = '';
    setPhotoPreview(field.key);
    syncGroupDirty(group.id);
  });
  return wrap;
}

function buildCmsGroup(group) {
  const box = cmsEl('section', 'cms-group');
  box.dataset.group = group.id;

  const head = cmsEl('div', 'cms-group-head');
  head.appendChild(cmsEl('h4', '', group.label));
  if (group.page) {
    const a = cmsEl('a', 'cms-view', '페이지 보기');
    a.href = group.page;
    a.target = '_blank';
    a.rel = 'noopener';
    head.appendChild(a);
  }
  box.appendChild(head);
  if (group.note) box.appendChild(cmsEl('p', 'cms-group-note', group.note));

  const order = [];
  const bySection = new Map();
  group.fields.forEach((f) => {
    if (!bySection.has(f.section)) {
      bySection.set(f.section, []);
      order.push(f.section);
    }
    bySection.get(f.section).push(f);
  });
  order.forEach((name, i) => {
    const details = document.createElement('details');
    details.className = 'cms-sec';
    if (i === 0) details.open = true;
    details.appendChild(cmsEl('summary', '', name));
    const fields = cmsEl('div', 'cms-fields');
    bySection.get(name).forEach((f) => fields.appendChild(buildCmsField(group, f)));
    details.appendChild(fields);
    box.appendChild(details);
  });

  const acts = cmsEl('div', 'cms-actions');
  const save = cmsEl('button', 'btn btn-navy btn-sm', '저장');
  save.type = 'button';
  save.addEventListener('click', () => saveCmsGroup(group.id));
  const reset = cmsEl('button', 'btn btn-sm', '기본값으로 되돌리기');
  reset.type = 'button';
  reset.addEventListener('click', () => resetCmsGroup(group.id));
  const msg = cmsEl('p', 'admin-msg', '');
  msg.dataset.cmsMsg = group.id;
  msg.setAttribute('role', 'status');
  msg.setAttribute('aria-live', 'polite');
  acts.append(save, reset, msg);
  box.appendChild(acts);
  return box;
}

function renderCms() {
  const filters = $('cmsFilters');
  const host = $('cmsGroups');
  if (!filters || !host || !CMS_GROUPS.length) return;
  filters.textContent = '';
  host.textContent = '';

  filters.add(new Option('전체', 'all'));
  CMS_GROUPS.forEach((group) => filters.add(new Option(group.label, group.id)));
  filters.addEventListener('change', () => setCmsFilter(filters.value));
  CMS_GROUPS.forEach((g) => host.appendChild(buildCmsGroup(g)));
  setCmsFilter(cmsState.active);
}

function setCmsFilter(id) {
  cmsState.active = id;
  $('cmsFilters').value = id;
  document.querySelectorAll('.cms-group').forEach((g) => {
    g.hidden = !(id === 'all' || g.dataset.group === id);
  });
}

function groupChangedCount(gid) {
  const g = CMS_GROUPS.find((x) => x.id === gid);
  if (!g) return 0;
  let n = 0;
  g.fields.forEach((f) => {
    if (f.type === 'photo') {
      const st = cmsPhotos.get(f.key);
      if (st && (st.file || st.remove)) n += 1;
      return;
    }
    const input = cmsState.inputs.get(f.key);
    if (input && cmsNorm(input.value) !== cmsNorm(f.def)) n += 1;
  });
  return n;
}

function syncGroupDirty(gid) {
  const n = groupChangedCount(gid);
  const option = Array.from($('cmsFilters').options).find((item) => item.value === gid);
  const group = CMS_GROUPS.find((item) => item.id === gid);
  if (option && group) option.text = group.label + (n ? ' (' + n + ')' : '');
}

function applySavedToInputs() {
  CMS_GROUPS.forEach((g) => {
    g.fields.forEach((f) => {
      if (f.type === 'photo') {
        const st = cmsPhotos.get(f.key);
        if (st) {
          st.file = null;
          st.remove = false;
          st.input.value = '';
          setPhotoPreview(f.key);
        }
        return;
      }
      const input = cmsState.inputs.get(f.key);
      if (!input) return;
      input.value = cmsState.saved.has(f.key) ? cmsState.saved.get(f.key) : (f.def || '');
      input.closest('.cms-field').classList.toggle('is-changed', cmsState.saved.has(f.key));
    });
    syncGroupDirty(g.id);
  });
}

async function uploadCmsPhoto(file) {
  const m = String(file.name || '').match(/\.(jpe?g|png|webp|gif)$/i);
  const fallback = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : file.type === 'image/gif' ? 'gif' : 'jpg';
  const ext = (m ? m[1] : fallback).toLowerCase();
  const path = 'site/pastor-' + Date.now() + '.' + ext;
  const { error } = await client.storage.from('album').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type || undefined
  });
  if (error) throw error;
  const res = client.storage.from('album').getPublicUrl(path);
  const url = (res && res.data && res.data.publicUrl) || '';
  if (!url) throw new Error('사진 주소를 만들지 못했습니다.');
  return url;
}

async function loadCmsValues() {
  if (!client || !CMS_GROUPS.length) return;
  try {
    const { data, error } = await client.from('site_contents').select('key,value');
    if (error) throw error;
    cmsState.tableReady = true;
    cmsState.saved = new Map((data || []).filter((r) => r && r.key).map((r) => [r.key, String(r.value == null ? '' : r.value)]));
    cmsState.loaded = true;
    applySavedToInputs();
    const n = cmsState.saved.size;
    showCmsAlert('ok', n
      ? '저장된 수정 내용 ' + n + '곳을 불러왔습니다. 고칠 메뉴를 고른 뒤 글을 고치고 [저장]을 눌러 주세요.'
      : '아직 저장해 둔 수정 내용이 없습니다. 홈페이지에 적힌 기본 글이 그대로 보입니다.');
  } catch (err) {
    cmsState.tableReady = false;
    if (cmsTableMissing(err)) {
      showCmsAlert('warn', '아직 ‘페이지 수정’ 표(site_contents)가 없습니다. Supabase SQL Editor에서 아래 파일을 한 번 실행하면 이 화면에서 저장할 수 있습니다. 그전에는 홈페이지에 기본 글이 그대로 보입니다.', true);
    } else {
      showCmsAlert('err', '저장된 수정 내용을 불러오지 못했습니다. ' + describeError(err));
    }
  }
}

async function saveCmsGroup(gid) {
  const group = CMS_GROUPS.find((x) => x.id === gid);
  const msg = document.querySelector('[data-cms-msg="' + gid + '"]');
  if (!group) return;
  if (!client) return setMsg(msg, '저장소 연결을 확인해 주세요.', 'err');
  if (!session || !session.user) return setMsg(msg, '로그인해야 저장할 수 있습니다.', 'err');

  const upserts = [];
  const deletes = [];
  const photoJobs = [];
  group.fields.forEach((f) => {
    if (f.type === 'photo') {
      const st = cmsPhotos.get(f.key);
      if (!st) return;
      if (st.file) photoJobs.push({ field: f, state: st });
      else if (st.remove && cmsState.saved.has(f.key)) deletes.push(f.key);
      return;
    }
    const input = cmsState.inputs.get(f.key);
    if (!input) return;
    const value = input.value.replace(/\r\n?/g, '\n');
    if (cmsNorm(value) === cmsNorm(f.def)) {
      if (cmsState.saved.has(f.key)) deletes.push(f.key);
    } else {
      upserts.push({ key: f.key, page: group.id, label: f.label, value: value, updated_at: new Date().toISOString() });
    }
  });

  if (!upserts.length && !deletes.length && !photoJobs.length) return setMsg(msg, '바뀐 내용이 없습니다.', 'info');

  setMsg(msg, photoJobs.length ? '사진을 올리는 중…' : '저장하는 중…', 'info');
  try {
    for (const job of photoJobs) {
      const fileErr = checkFile(job.state.file, false);
      if (fileErr) throw new Error(fileErr);
      const url = await uploadCmsPhoto(job.state.file);
      job.url = url;
      upserts.push({ key: job.field.key, page: group.id, label: job.field.label, value: url, updated_at: new Date().toISOString() });
    }
    if (deletes.length) {
      const { error } = await client.from('site_contents').delete().in('key', deletes);
      if (error) throw error;
    }
    if (upserts.length) {
      const { error } = await client.from('site_contents').upsert(upserts, { onConflict: 'key' });
      if (error) throw error;
    }
    upserts.forEach((r) => cmsState.saved.set(r.key, r.value));
    deletes.forEach((k) => cmsState.saved.delete(k));
    group.fields.forEach((f) => {
      if (f.type === 'photo') {
        const st = cmsPhotos.get(f.key);
        if (st) {
          st.file = null;
          st.remove = false;
          st.input.value = '';
          setPhotoPreview(f.key);
        }
        return;
      }
      const input = cmsState.inputs.get(f.key);
      if (input) input.closest('.cms-field').classList.toggle('is-changed', cmsNorm(input.value) !== cmsNorm(f.def));
    });
    cmsState.tableReady = true;
    syncGroupDirty(gid);
    showCmsAlert('ok', '저장했습니다. 홈페이지 ‘' + group.label + '’ 메뉴에 바로 보입니다.');
    setMsg(msg, '저장했습니다. 홈페이지에 바로 보입니다.', 'ok');
  } catch (err) {
    if (cmsTableMissing(err)) {
      showCmsAlert('warn', '‘페이지 수정’ 표(site_contents)가 없어 저장하지 못했습니다. Supabase SQL Editor에서 docs/supabase-cms-patch.sql 을 먼저 실행해 주세요.', true);
      setMsg(msg, '표가 없어 저장하지 못했습니다. docs/supabase-cms-patch.sql 을 먼저 실행해 주세요.', 'err');
    } else {
      setMsg(msg, describeError(err), 'err');
    }
  }
}

async function resetCmsGroup(gid) {
  const group = CMS_GROUPS.find((x) => x.id === gid);
  const msg = document.querySelector('[data-cms-msg="' + gid + '"]');
  if (!group) return;
  if (!session || !session.user) return setMsg(msg, '로그인해야 되돌릴 수 있습니다.', 'err');
  if (!window.confirm('‘' + group.label + '’ 메뉴를 처음 만들었을 때의 글로 되돌릴까요?\n저장해 둔 수정 내용이 지워집니다.')) return;

  setMsg(msg, '되돌리는 중…', 'info');
  try {
    if (cmsState.saved.size) {
      const { error } = await client.from('site_contents').delete().in('key', group.fields.map((f) => f.key));
      if (error) throw error;
    }
    group.fields.forEach((f) => {
      cmsState.saved.delete(f.key);
      if (f.type === 'photo') {
        const st = cmsPhotos.get(f.key);
        if (st) {
          st.file = null;
          st.remove = false;
          st.input.value = '';
          setPhotoPreview(f.key);
        }
        return;
      }
      const input = cmsState.inputs.get(f.key);
      if (!input) return;
      input.value = f.def || '';
      input.closest('.cms-field').classList.remove('is-changed');
    });
    syncGroupDirty(gid);
    setMsg(msg, '기본값으로 되돌렸습니다. 홈페이지에도 처음 글이 보입니다.', 'ok');
  } catch (err) {
    setMsg(msg, describeError(err), 'err');
  }
}

function setupCmsNav() {
  const page = new URLSearchParams(window.location.search).get('page');
  if (page && CMS_GROUPS.some((g) => g.id === page)) {
    setCmsFilter(page);
    activateTab('pages');
  }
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
  renderCms();
  setupCmsNav();
  initDates();
  lockApp(true, '로그인한 뒤 등록할 수 있습니다.');

  /* 암호화되지 않은 http 주소에서는 비밀번호 입력 전에 알려 준다 */
  const httpWarn = $('httpWarn');
  if (httpWarn && !window.isSecureContext) httpWarn.hidden = false;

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

  els.banner.hidden = true;
  if (els.help) els.help.hidden = true;
  lockApp(true, '로그인 중…');
  setMsg(els.msgLogin, '저장소에 연결하는 중…', 'info');

  try {
    await connect();
    setBanner(true);
    els.banner.hidden = false;
  } catch (err) {
    setMsg(els.msgLogin, '저장소에 연결하지 못했습니다. supabase-config.js 의 Project URL·anon key 를 확인해 주세요.', 'err');
    lockApp(true, '저장소 연결을 확인해 주세요.');
    return;
  }

  setMsg(els.msgLogin, '', '');
  els.loginEmail.disabled = false;
  els.loginPassword.disabled = false;
  els.btnLogout.addEventListener('click', doLogout);

  // Supabase는 구독 직후 INITIAL_SESSION으로 기존 로그인 상태를 알립니다.
  client.auth.onAuthStateChange((_event, next) => {
    setTimeout(() => syncSession(next), 0);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
