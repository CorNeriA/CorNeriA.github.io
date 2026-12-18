/* 최정우 게임 기획 포트폴리오 · 공통 스크립트
   - data/*.json 을 읽어 모든 페이지를 그립니다. 작업물을 추가 · 수정할 때는 data 폴더의 JSON만 고치면 됩니다.
   - 페이지 종류는 <body data-page="home | list | detail"> 로 구분합니다. */
(() => {
'use strict';

const FILES = {
  profile: 'data/profile.json',
  projects: 'data/projects.json',
  documents: 'data/documents.json',
  implementations: 'data/implementations.json',
  ai: 'data/ai-cases.json',
  activities: 'data/activities.json',
  resume: 'data/resume.json'
};

const CATS = {
  home: { label: '홈', href: 'index.html', icon: 'home' },
  projects: { label: '개발 프로젝트', desc: '직접 기획하고 구현한 개발 프로젝트입니다.', icon: 'pad' },
  documents: { label: '역기획서', desc: '기존 게임을 분석하고 규칙과 개선안을 정리한 기획서입니다.', icon: 'doc' },
  implementations: { label: '기술 구현', desc: '기획한 내용을 실제로 구현한 기능입니다.', icon: 'code' },
  ai: { label: 'AI 활용', desc: 'AI를 어떤 목적으로 쓰고, 결과를 어떻게 직접 검수했는지 정리했습니다.', icon: 'spark' },
  activities: { label: '활동 기록', desc: '기획서 작성, 프로젝트 진행, 학습 등 최근 활동입니다.', icon: 'cal' },
  resume: { label: '이력', desc: '학력 · 교육 · 활동 · 게임 플레이 경험입니다.', icon: 'user' }
};
const TYPE_OF = { project: 'projects', document: 'documents', implementation: 'implementations', ai: 'ai', activity: 'activities' };

const ICON = {
  home: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  pad: '<path d="M7 7h10a5 5 0 0 1 4.6 7l-1 2.4a2.6 2.6 0 0 1-4.2.8L14 15h-4l-2.4 2.2a2.6 2.6 0 0 1-4.2-.8l-1-2.4A5 5 0 0 1 7 7zm1 3v1.5H6.5v1.5H8v1.5h1.5V13H11v-1.5H9.5V10zm8 .5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
  doc: '<path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm7 1.5V9h4.5M8 13h8M8 16.5h8M8 9.5h3" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 5l-3 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  cal: '<path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm3 7h2m3 0h2m-7 4h2m3 0h2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  user: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  github: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
  mail: '<path d="M4 6h16v12H4zm0 0 8 7 8-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  folder: '<path d="M3.5 6.5a1 1 0 0 1 1-1h4.6l2 2h8.4a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
};
const svg = (k, fill = true) => `<svg viewBox="0 0 24 24" aria-hidden="true" ${fill ? 'fill="currentColor"' : ''}>${ICON[k]}</svg>`;

/* ---------- 공통 도구 ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');           // **굵게**만 허용
const ym = d => String(d || '').replace(/-/g, '.');                          // 2026-11 → 2026.11
const pub = arr => (arr || []).filter(x => x.public !== false);
const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99);
const has = v => Array.isArray(v) ? v.length > 0 : !!v;
const qs = new URLSearchParams(location.search);
const detailUrl = (t, id, hash) => `detail.html?t=${t}&id=${encodeURIComponent(id)}${hash ? '#' + hash : ''}`;
const listUrl = (c, extra) => `list.html?c=${c}${extra ? '&' + extra : ''}`;
const tags = arr => has(arr) ? `<div class="tags">${arr.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : '';
const ul = arr => `<ul>${arr.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
const sec = (title, body, id) => body ? `<section class="sec"${id ? ` id="${id}"` : ''}><h2>${esc(title)}</h2>${body}</section>` : '';
const secList = (title, arr) => has(arr) ? sec(title, ul(arr)) : '';
const thumb = (src, alt, opt = {}) => `<div class="thumb${opt.doc ? ' doc' : ''}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">${opt.play ? `<span class="play${opt.sm ? ' sm' : ''}"></span>` : ''}</div>`;

let D = {};

async function load() {
  const entries = await Promise.all(Object.entries(FILES).map(async ([k, f]) => {
    const r = await fetch(f, { cache: 'no-cache' });
    if (!r.ok) throw new Error(f + ' ' + r.status);
    return [k, await r.json()];
  }));
  D = Object.fromEntries(entries);
  D.projects = pub(D.projects).sort(byOrder);
  D.documents = pub(D.documents).sort(byOrder);
  D.implementations = pub(D.implementations).sort(byOrder);
  D.ai = pub(D.ai).sort(byOrder);
  D.activities = pub(D.activities).sort((a, b) => String(b.date).localeCompare(String(a.date)));   // 최신순 자동 정렬
}

const find = (t, id) => (D[TYPE_OF[t]] || []).find(x => x.id === id);
// 역기획서는 작업 단위(시리즈) 안에 문서가 여러 편 들어 있으므로 펼쳐서 씁니다.
const reverseDocs = () => D.documents.flatMap(w => (w.docs || []).map(d => ({ ...d, work: w })));
const projectDocs = () => D.projects.flatMap(p => (p.docs || []).map(d => ({ ...d, project: p })));
const notionOf = p => p.code_link || (D.profile.links.find(l => l.id === 'notion') || {}).url || '';

/* ---------- 껍데기: 내비게이션 · 좌측 · 우측 ---------- */
function shell(active) {
  document.querySelectorAll('.gnav a[data-c]').forEach(a => {
    const c = a.dataset.c;
    if (c === active) a.setAttribute('aria-current', 'page');
  });
  document.getElementById('lside').innerHTML = leftHTML();
  document.getElementById('lstack').innerHTML = stackHTML();
  // 모바일 접이식 메뉴
  const btn = document.querySelector('.menu-btn'), tree = document.getElementById('tree');
  if (btn && tree) {
    const mq = matchMedia('(max-width:760px)');
    const set = open => { btn.setAttribute('aria-expanded', open); tree.hidden = !open; };
    set(!mq.matches);
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    mq.addEventListener('change', e => set(!e.matches));
  }
  checkLinks();
}

function leftHTML() {
  const P = D.profile;
  const links = P.links.filter(l => l.url).map(l => {
    const ic = l.id === 'github' ? 'github' : (l.id === 'notion' ? 'link' : 'doc');
    return `<a href="${esc(l.url)}"${l.external === false ? '' : ' target="_blank" rel="noopener"'} data-check="${l.check ? 1 : 0}">${svg(ic, ic !== 'doc' && ic !== 'link')}${esc(l.label)}${l.external === false ? '' : '<span class="ext">↗</span>'}</a>`;
  }).join('');
  const cur = location.pathname.split('/').pop() === 'detail.html' ? `${qs.get('t')}:${qs.get('id')}` : '';
  const item = (t, id, label, hash) => `<li${hash ? ' class="file"' : ''}><a href="${detailUrl(t, id, hash)}"${cur === `${t}:${id}` && !hash ? ' aria-current="page"' : ''}>${esc(label)}</a></li>`;
  const types = [...new Set(D.activities.map(a => a.type))];
  const group = (c, open, items, n) => `<details${open ? ' open' : ''}><summary>${esc(CATS[c].label)}<span class="n">${n}</span></summary><ul>${items}<li><a class="all" href="${listUrl(c)}">전체보기</a></li></ul></details>`;
  return `
  <div class="profile">
   <div class="avatar">${P.photo ? `<img src="${esc(P.photo)}" alt="${esc(P.name)} 프로필 사진">` : esc(P.name.slice(0, 1))}</div>
   <h2>${esc(P.name)}</h2>
   <div class="en">${esc(P.name_en)}</div>
   <div class="role-pill">${esc(P.role)}</div>
   <p class="intro">${esc(P.intro)}</p>
  </div>
  <div class="qlinks">
   <div class="side-h">빠른 링크</div>
   ${links}
   ${P.email ? `<a href="mailto:${esc(P.email)}">${svg('mail', false)}${esc(P.email)}</a>` : ''}
  </div>
  <button class="menu-btn" type="button" aria-expanded="true" aria-controls="tree">작업물 바로가기</button>
  <div id="tree" class="tree-wrap"><nav class="tree" aria-label="작업물 바로가기">
   <div class="side-h">작업물 바로가기</div>
   ${group('projects', true, projectFolders(item), D.projects.length)}
   ${group('documents', true, gameFolders(item), reverseDocs().length)}
   ${group('implementations', true, D.implementations.map(i => item('implementation', i.id, i.title)).join(''), D.implementations.length)}
   ${group('ai', false, D.ai.map(i => item('ai', i.id, i.title)).join(''), D.ai.length)}
   ${group('activities', false, types.map(t => `<li><a href="${listUrl('activities', 'type=' + encodeURIComponent(t))}">${esc(t)}</a></li>`).join(''), D.activities.length)}
  </nav></div>`;
}
const docLabel = (w, d) => [w.doc_prefix, d.title].filter(Boolean).join(' ');
// 개발 프로젝트: 프로젝트별 폴더 → 개요 + 기획서
function projectFolders(item) {
  return D.projects.map(p => {
    const items = [item('project', p.id, '프로젝트 개요')].concat((p.docs || []).map(d => item('project', p.id, d.title, d.id)));
    return `<li><details class="folder" open><summary>${svg('folder', false)}${esc(p.short_title || p.title)}<span class="n">${(p.docs || []).length}</span></summary><ul>${items.join('')}</ul></details></li>`;
  }).join('');
}
// 역기획서: 게임별 폴더 → 그 안에 기획서. 같은 game 값끼리 한 폴더로 묶습니다.
function gameFolders(item) {
  const games = [];
  D.documents.forEach(w => {
    const g = w.game || w.target || '기타';
    let f = games.find(x => x.g === g);
    if (!f) games.push(f = { g, items: [] });
    (w.docs || []).forEach(d => f.items.push(item('document', w.id, d.title, d.id)));
  });
  return games.map(f => `<li><details class="folder" open><summary>${svg('folder', false)}${esc(f.g)}<span class="n">${f.items.length}</span></summary><ul>${f.items.join('')}</ul></details></li>`).join('');
}

function stackHTML() {
  const P = D.profile;
  return `<section class="panel stack" aria-labelledby="h-stack">
   <div class="ph"><h2 id="h-stack">${svg('layers', false)}기술 · 활용 도구</h2></div>
   <dl>${P.stack.map(g => `<dt>${esc(g.group)}</dt><dd>${g.items.map(i => `<span>${esc(i)}</span>`).join('')}</dd>`).join('')}</dl>
  </section>`;
}
const actItem = (a, big) => `<li><a href="${detailUrl('activity', a.id)}"><div class="ty">${esc(a.type)}</div><h3>${esc(a.title)}</h3>${a.summary ? `<p>${esc(a.summary)}</p>` : ''}<time datetime="${esc(a.date)}">${ym(a.date)}</time>${big && has(a.photos) ? `<img src="${esc(a.photos[0].src || a.photos[0])}" alt="${esc(a.photos[0].alt || a.title)}" loading="lazy">` : ''}</a></li>`;

/* 파일이 아직 없는 링크(예: 종합 포트폴리오 PDF)는 숨깁니다. */
function checkLinks() {
  document.querySelectorAll('a[data-check="1"]').forEach(async a => {
    try { const r = await fetch(a.getAttribute('href'), { method: 'HEAD' }); if (!r.ok) a.remove(); }
    catch { a.remove(); }
  });
}

/* ---------- 홈 ---------- */
function featured() {
  const items = [
    ...D.projects.filter(p => p.featured).map(p => ({ t: 'project', x: p })),
    ...D.documents.filter(d => d.featured).map(d => ({ t: 'document', x: d }))
  ].sort((a, b) => (a.x.featured_order ?? 99) - (b.x.featured_order ?? 99));
  return items.slice(0, 3);
}

function home() {
  const P = D.profile;
  const feat = featured();
  const rdocs = reverseDocs();
  document.getElementById('main').innerHTML = `
  <section class="panel about" id="about" aria-labelledby="h-about">
   <div class="ph"><h2 id="h-about">${svg('user', false)}자기소개</h2></div>
   ${P.about.map(p => `<p>${md(p)}</p>`).join('')}
  </section>

  <section class="panel" aria-labelledby="h-feat">
   <div class="ph"><h2 id="h-feat">${svg('star')}대표 작업물</h2><p>기획 역량과 구현 경험을 가장 잘 보여주는 핵심 작업물입니다.</p></div>
   <div class="feat">${feat.map(({ t, x }) => `
    <a class="fcard" href="${detailUrl(t, x.id)}">
     ${thumb(x.thumbnail, `${x.title} 대표 이미지`, { play: t === 'project' && x.video })}
     <div class="b">
      <div class="kicker">${esc(x.type)}</div>
      <h3>${esc(x.short_title || x.title)}</h3>
      <div class="role">${esc(x.role)}</div>
      <p class="sum">${esc(x.summary)}</p>
      ${tags(x.tags)}
     </div>
    </a>`).join('')}</div>
  </section>

  <div class="duo">
   <section class="panel" id="projects" aria-labelledby="h-proj">
    <div class="ph"><h2 id="h-proj">${svg('pad')}개발 프로젝트</h2><a class="more" href="${listUrl('projects')}">전체보기</a></div>
    <ul class="rows">${D.projects.slice(0, 5).map(p => `<li><a class="row" href="${detailUrl('project', p.id)}">
     ${thumb(p.thumbnail, `${p.title} 플레이 화면`, { play: !!p.video, sm: true })}
     <div><h3>${esc(p.short_title || p.title)}</h3><div class="m1">${esc(p.role)}</div><div class="m2">${esc(p.env)} · ${esc(p.team)} · ${esc(p.period)}</div>${has(p.docs) ? `<div class="m3">${svg('doc', false)}기획서 ${p.docs.length}편</div>` : ''}</div><span class="chev"></span></a></li>`).join('')}</ul>
   </section>
   <section class="panel" id="reverse" aria-labelledby="h-rev">
    <div class="ph"><h2 id="h-rev">${svg('doc', false)}역기획서</h2><a class="more" href="${listUrl('documents')}">전체보기</a></div>
    <ul class="rows">${rdocs.slice(0, 6).map(d => `<li><a class="row" href="${detailUrl('document', d.work.id, d.id)}">
     ${thumb(d.cover, `${d.title} 표지`, { doc: true })}
     <div><h3>${esc([d.work.doc_prefix, d.title].filter(Boolean).join(' '))}</h3><div class="m1">${esc(d.kind || d.work.type)} · ${esc(d.focus || d.work.target)}</div><div class="m2">${d.pages}쪽 · ${ym(d.work.period)}</div></div><span class="chev"></span></a></li>`).join('')}</ul>
   </section>
  </div>

  <section class="panel" id="evidence" aria-labelledby="h-impl">
   <div class="ph"><h2 id="h-impl">${svg('code', false)}기술 구현</h2><p>기획 의도를 실제로 구현해 검증한 기능입니다.</p><a class="more" href="${listUrl('implementations')}">전체보기</a></div>
   <div class="impl">${D.implementations.slice(0, 3).map(implCard).join('')}</div>
  </section>

  <section class="panel" id="ai" aria-labelledby="h-ai">
   <div class="ph"><h2 id="h-ai">${svg('spark')}AI 활용 사례</h2><p>AI를 쓴 목적과, 결과를 직접 검수한 방법입니다.</p><a class="more" href="${listUrl('ai')}">전체보기</a></div>
   <div class="ai">${D.ai.slice(0, 3).map(aiCard).join('')}</div>
  </section>`;
  // 예전 주소(index.html#projects 등)로 들어온 경우 해당 영역으로 이동
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
}

const projName = id => { const p = find('project', id); return p ? (p.short_title || p.title) : ''; };
const implCard = i => `<a class="icard" href="${detailUrl('implementation', i.id)}">
  ${thumb(i.image, i.image_alt)}
  <div class="b"><div class="kicker">${esc(projName(i.project))}</div><h3>${esc(i.title)}</h3><p>${esc(i.purpose)}</p>${tags(i.tech)}<div class="go">상세 보기 →</div></div></a>`;
const aiCard = a => `<a class="acard" href="${detailUrl('ai', a.id)}">
  <div class="kicker">${esc(a.category)}</div><h3>${esc(a.title)}</h3><p>${esc(a.purpose)}</p>
  ${has(a.review) ? `<div class="rv"><b>직접 검수</b><br>${esc(a.review[0])}</div>` : ''}
  ${tags(a.tags)}</a>`;

/* ---------- 목록 페이지 ---------- */
function list() {
  const c = CATS[qs.get('c')] ? qs.get('c') : 'projects';
  shell(c);
  document.title = `${CATS[c].label} · ${D.profile.name} 포트폴리오`;
  const head = `<div class="page-h"><div class="crumb"><a href="index.html">홈</a><span>${esc(CATS[c].label)}</span></div><h1>${esc(CATS[c].label)}</h1><p>${esc(CATS[c].desc)}</p></div>`;
  let body = '';
  if (c === 'projects') {
    body = `<section class="panel">${head}<div style="margin-top:14px">${D.projects.map(p => `
     <article class="lcard">
      <a href="${detailUrl('project', p.id)}">${thumb(p.thumbnail, `${p.title} 플레이 화면`, { play: !!p.video })}</a>
      <div>
       <div class="kicker">${esc(p.type)} · ${esc(p.period)}</div>
       <h3><a href="${detailUrl('project', p.id)}">${esc(p.title)}</a></h3>
       <div class="meta">${esc(p.genre)} · ${esc(p.team)} · ${esc(p.role)}</div>
       ${ul(p.highlights || [])}
       ${tags(p.tags)}
       <div class="btns"><a class="btn pri" href="${detailUrl('project', p.id)}">상세 보기</a>${has(p.docs) ? `<a class="btn" href="${detailUrl('project', p.id, 'docs')}">기획서 ${p.docs.length}편</a>` : ''}${p.video ? `<a class="btn" href="https://www.youtube.com/watch?v=${esc(p.video)}" target="_blank" rel="noopener">YouTube ↗</a>` : ''}</div>
      </div>
     </article>`).join('')}</div></section>`;
  } else if (c === 'documents') {
    body = `<section class="panel">${head}<div style="margin-top:14px">${D.documents.map(w => `
     <article class="lcard">
      <a href="${detailUrl('document', w.id)}">${thumb(w.thumbnail, `${w.title} 대표 이미지`)}</a>
      <div>
       <div class="kicker">${esc(w.type)} · ${ym(w.period)}</div>
       <h3><a href="${detailUrl('document', w.id)}">${esc(w.title)}</a></h3>
       <div class="meta">분석 대상: ${esc(w.target)} · ${esc(w.role)}</div>
       ${ul(w.highlights || [])}
       ${tags(w.tags)}
       <div class="btns"><a class="btn pri" href="${detailUrl('document', w.id)}">상세 보기</a>${w.docs.map(d => `<a class="btn" href="${esc(d.file)}" target="_blank" rel="noopener">${esc(d.kind || 'PDF')} PDF ↗</a>`).join('')}</div>
      </div>
     </article>`).join('')}</div></section>
     <section class="panel">
      <div class="ph"><h2>${svg('doc', false)}개발 프로젝트 기획서</h2><p>모작을 만들며 쓴 컨텐츠 · 시스템 기획서입니다.</p></div>
      <div class="docs">${projectDocs().map(d => docCard(d, d.project.short_title || d.project.title)).join('')}</div>
     </section>`;
  } else if (c === 'implementations') {
    body = `<section class="panel">${head}<div class="impl" style="margin-top:14px">${D.implementations.map(implCard).join('')}</div></section>`;
  } else if (c === 'ai') {
    body = `<section class="panel">${head}<div class="ai" style="margin-top:14px">${D.ai.map(aiCard).join('')}</div></section>`;
  } else if (c === 'activities') {
    const ty = qs.get('type');
    const types = [...new Set(D.activities.map(a => a.type))];
    const items = D.activities.filter(a => !ty || a.type === ty);
    body = `<section class="panel">${head}
     <div class="filters" style="margin-top:12px"><a href="${listUrl('activities')}"${!ty ? ' aria-current="true"' : ''}>전체 ${D.activities.length}</a>${types.map(t => `<a href="${listUrl('activities', 'type=' + encodeURIComponent(t))}"${t === ty ? ' aria-current="true"' : ''}>${esc(t)} ${D.activities.filter(a => a.type === t).length}</a>`).join('')}</div>
     ${items.length ? `<ol class="tl big">${items.map(a => actItem(a, true)).join('')}</ol>` : '<p class="empty">해당 유형의 활동이 없습니다.</p>'}</section>`;
  }
  else if (c === 'resume') body = resumeHTML(head);
  document.getElementById('main').innerHTML = body;
}

/* ---------- 이력 ---------- */
function resumeHTML(head) {
  const R = D.resume;
  const items = (title, arr) => has(arr) ? `<section class="panel"><div class="ph"><h2>${esc(title)}</h2></div>
    <ul class="cv">${arr.map(x => `<li><div class="cv-t">${esc(x.title)}</div>${x.period ? `<div class="cv-p">${esc(x.period)}</div>` : ''}${x.note ? `<div class="cv-n">${esc(x.note)}</div>` : ''}</li>`).join('')}</ul></section>` : '';
  return `<section class="panel">${head}
    <dl class="info" style="max-width:640px">${R.basic.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></section>
   ${items('학력', R.education)}
   ${items('교육 이수 · 부트캠프', R.training)}
   ${items('자격증 · 병역', [...(R.license || []), ...(R.military || [])])}
   ${items('대외 · 교내 활동', R.activities)}
   ${has(R.self_study) ? `<section class="panel"><div class="ph"><h2>독학 (인강 · 도서)</h2></div><ul class="plain">${R.self_study.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
   <section class="panel" id="games"><div class="ph"><h2>게임 플레이 경험</h2><p>플레이 기록과 기획 작업의 연결</p></div>
    <div class="tbl-wrap"><table class="gt"><thead><tr><th>게임</th><th>장르</th><th>플레이 기록</th><th>기획 작업과의 연결</th></tr></thead>
    <tbody>${R.games.map(g => `<tr><th scope="row">${esc(g.game)}</th><td>${esc(g.genre)}</td><td>${esc(g.record)}</td><td>${esc(g.link)}</td></tr>`).join('')}</tbody></table></div>
    <div class="tbl-wrap" style="margin-top:12px"><table class="gt"><thead><tr><th>장르</th><th>게임 및 플레이 기록</th></tr></thead>
    <tbody>${R.games_more.map(g => `<tr><th scope="row">${esc(g.genre)}</th><td>${esc(g.list)}</td></tr>`).join('')}</tbody></table></div>
   </section>`;
}

const docCard = (d, kicker) => `<article class="dcard" id="${esc(d.id)}">
  ${thumb(d.cover, `${d.title} 표지`, { doc: true })}
  <div class="b">${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ''}<h4>${esc(d.title)}</h4><div class="k">${d.kind ? esc(d.kind) + ' · ' : ''}${d.pages}쪽</div>${d.focus ? `<div class="k">${esc(d.focus)}</div>` : ''}
   <div class="acts"><a class="pri" href="${esc(d.file)}" target="_blank" rel="noopener">PDF 열기</a><a href="${esc(d.file)}" download="${esc(d.name || d.id)}.pdf">다운로드</a></div>
  </div></article>`;

/* ---------- 상세 페이지 ---------- */
function detail() {
  const t = qs.get('t'), id = qs.get('id');
  const c = TYPE_OF[t];
  shell(c || 'home');
  const x = c && find(t, id);
  const main = document.getElementById('main');
  if (!x) { main.innerHTML = `<section class="panel err"><p>작업물을 찾을 수 없습니다.</p><p style="margin-top:10px"><a class="btn pri" href="index.html">홈으로</a></p></section>`; return; }
  document.title = `${x.title} · ${D.profile.name} 포트폴리오`;
  const crumb = `<div class="crumb"><a href="index.html">홈</a><a href="${listUrl(c)}">${esc(CATS[c].label)}</a><span>${esc(x.short_title || x.title)}</span></div>`;
  const info = rows => `<dl class="info">${rows.filter(r => r[1]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
  let html = '';

  if (t === 'project') {
    const impls = D.implementations.filter(i => i.project === x.id);
    const acts = D.activities.filter(a => a.link && a.link.type === 'project' && a.link.id === x.id);
    const notion = notionOf(x);
    html = `
    <section class="panel">${crumb}
     <div class="dhead">
      <div>
       <div class="kicker">${esc(x.type)}</div>
       <h1>${esc(x.title)}</h1>
       <p class="sum">${esc(x.summary)}</p>
       ${info([['장르', x.genre], ['개발 기간', [x.period, x.duration].filter(Boolean).join(' · ')], ['참여 인원', x.team], ['담당 역할', x.role], ['개발 환경', x.env]])}
       ${tags(x.tags)}
       <div class="btns">${x.video ? `<a class="btn" href="https://www.youtube.com/watch?v=${esc(x.video)}" target="_blank" rel="noopener">YouTube에서 보기 ↗</a>` : ''}${notion ? `<a class="btn" href="${esc(notion)}" target="_blank" rel="noopener">코드 · 기술 스택 보기 ↗</a>` : ''}</div>
      </div>
      ${x.video ? `<div><button class="video" type="button" data-yt="${esc(x.video)}" aria-label="${esc(x.title)} 플레이 영상 재생"><img src="${esc(x.thumbnail)}" alt="${esc(x.title)} 플레이 화면"><span class="play"></span></button><p class="note" style="margin-top:6px">플레이 영상 · 화면을 누르면 재생됩니다.</p></div>` : `<img src="${esc(x.thumbnail)}" alt="${esc(x.title)} 화면">`}
     </div>
    </section>
    <section class="panel">
     ${secList('기획 의도', x.intent)}
     ${secList('주요 컨텐츠 · 구현 내용', x.highlights)}
     ${secList('실제 구현 결과', x.results)}
     ${secList('트러블슈팅', x.troubleshooting)}
     ${secList('프로젝트 회고', x.retrospective)}
    </section>
    ${has(x.docs) ? `<section class="panel" id="docs"><div class="ph"><h2>${svg('doc', false)}관련 기획서</h2><p>${x.docs.length}편</p></div><div class="docs">${x.docs.map(d => docCard(d)).join('')}</div></section>` : ''}
    ${has(impls) ? `<section class="panel"><div class="ph"><h2>${svg('code', false)}구현 사례</h2></div><div class="impl">${impls.map(implCard).join('')}</div></section>` : ''}
    ${has(acts) ? `<section class="panel"><div class="ph"><h2>${svg('cal', false)}관련 활동</h2></div><ol class="tl">${acts.map(a => actItem(a)).join('')}</ol></section>` : ''}`;
  } else if (t === 'document') {
    const others = D.documents.filter(d => d.id !== x.id);
    html = `
    <section class="panel">${crumb}
     <div class="dhead">
      <div>
       <div class="kicker">${esc(x.type)}</div>
       <h1>${esc(x.title)}</h1>
       <p class="sum">${esc(x.summary)}</p>
       ${info([['분석 대상', x.target], ['장르', x.genre], ['작성 시기', ym(x.period)], ['작성', x.team], ['담당 역할', x.role], ['구성', `${x.docs.length}편 · 총 ${x.docs.reduce((s, d) => s + (d.pages || 0), 0)}쪽`]])}
       ${tags(x.tags)}
      </div>
      <img src="${esc(x.thumbnail)}" alt="${esc(x.target)} 화면 (실제 게임 화면)" style="border-radius:4px">
     </div>
    </section>
    <section class="panel">
     ${secList('기획 목적', x.purpose)}
     ${secList('주요 분석 내용', x.highlights)}
     ${secList('핵심 설계 구조', x.structure)}
    </section>
    <section class="panel" id="docs"><div class="ph"><h2>${svg('doc', false)}기획서 미리보기 · PDF</h2><p>표지를 누르면 PDF가 열립니다.</p></div>
     <div class="docs">${x.docs.map(d => docCard(d)).join('')}</div></section>
    ${has(others) ? `<section class="panel"><div class="ph"><h2>관련 기획서</h2></div><div class="rel">${others.map(o => `<a href="${detailUrl('document', o.id)}">${thumb(o.thumbnail, o.title)}<div><b>${esc(o.title)}</b><small>${esc(o.type)}</small></div></a>`).join('')}</div></section>` : ''}`;
  } else if (t === 'implementation') {
    const p = find('project', x.project);
    html = `
    <section class="panel">${crumb}
     <div class="kicker">${esc(p ? p.title : '')}</div>
     <h1 style="font-size:24px;font-weight:800">${esc(x.title)}</h1>
     <p class="sum" style="font-size:14.5px;color:var(--sub);margin-top:6px">${esc(x.summary)}</p>
     <figure class="figure" style="margin-top:14px"><img src="${esc(x.image)}" alt="${esc(x.image_alt)}"><figcaption>${esc(x.caption)}</figcaption></figure>
    </section>
    <section class="panel">
     ${sec('구현 목적', `<p>${esc(x.purpose)}</p>`)}
     ${has(x.tech) ? sec('사용 기술', tags(x.tech)) : ''}
     ${secList('구현 구조', x.structure)}
     ${x.code ? sec('핵심 코드', `<pre><code>${esc(x.code)}</code></pre>`) : ''}
     ${secList('문제 해결 과정', x.problems)}
     ${secList('결과', x.results)}
     <div class="btns">${p ? `<a class="btn pri" href="${detailUrl('project', p.id)}">${esc(p.short_title || p.title)} 프로젝트 보기</a>` : ''}${(x.link || (p && notionOf(p))) ? `<a class="btn" href="${esc(x.link || notionOf(p))}" target="_blank" rel="noopener">코드 · 기술 스택 보기 ↗</a>` : ''}<a class="btn" href="${esc((D.profile.links.find(l => l.id === 'github') || {}).url || '#')}" target="_blank" rel="noopener">GitHub ↗</a></div>
    </section>`;
  } else if (t === 'ai') {
    const rel = (x.related || []).map(r => ({ r, o: find(r.type, r.id) })).filter(z => z.o);
    html = `
    <section class="panel">${crumb}
     <div class="kicker">${esc(x.category)}</div>
     <h1 style="font-size:24px;font-weight:800">${esc(x.title)}</h1>
     ${tags(x.tags)}
     ${x.thumbnail ? `<img src="${esc(x.thumbnail)}" alt="${esc(x.title)} 관련 화면" style="margin-top:12px;border-radius:4px;border:1px solid var(--line);max-height:360px;width:100%;object-fit:cover;object-position:top">` : ''}
    </section>
    <section class="panel">
     ${sec('활용 목적', `<p>${esc(x.purpose)}</p>`)}
     ${secList('AI를 쓴 방식', x.usage)}
     ${secList('직접 검수하고 개선한 것', x.review)}
     ${x.link ? `<div class="btns"><a class="btn pri" href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.link_label || '바로가기')} ↗</a></div>` : ''}
    </section>
    ${has(rel) ? `<section class="panel"><div class="ph"><h2>관련 작업물</h2></div><div class="rel">${rel.map(({ r, o }) => `<a href="${detailUrl(r.type, o.id)}">${thumb(o.thumbnail, o.title)}<div><b>${esc(o.title)}</b><small>${esc(o.type || '')}</small></div></a>`).join('')}</div></section>` : ''}`;
  } else if (t === 'activity') {
    const L = x.link && find(x.link.type, x.link.id);
    html = `
    <section class="panel">${crumb}
     <div class="kicker">${esc(x.type)}</div>
     <h1 style="font-size:24px;font-weight:800">${esc(x.title)}</h1>
     ${info([['활동 날짜', ym(x.date)], ['활동 유형', x.type]])}
     ${x.summary ? `<p class="sum" style="font-size:14.5px;color:var(--sub);margin-top:12px">${esc(x.summary)}</p>` : ''}
    </section>
    ${(x.purpose || has(x.photos) || has(x.content) || has(x.insight)) ? `<section class="panel">
     ${x.purpose ? sec('참석 목적', `<p>${esc(x.purpose)}</p>`) : ''}
     ${has(x.photos) ? sec('현장 사진', `<div class="photos">${x.photos.map(ph => `<img src="${esc(ph.src || ph)}" alt="${esc(ph.alt || x.title)}" loading="lazy">`).join('')}</div>`) : ''}
     ${secList('활동 내용', x.content)}
     ${secList('경험을 통해 얻은 인사이트', x.insight)}
    </section>` : ''}
    ${L ? `<section class="panel"><div class="ph"><h2>관련 작업물</h2></div><div class="rel"><a href="${detailUrl(x.link.type, L.id)}">${thumb(L.thumbnail || L.image, L.title)}<div><b>${esc(L.title)}</b><small>${esc(L.type || '')}</small></div></a></div></section>` : ''}`;
  }
  main.innerHTML = html;
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView(), 50); }
}

/* 상세 페이지의 플레이 영상: 눌렀을 때만 YouTube를 불러옵니다. */
document.addEventListener('click', e => {
  const b = e.target.closest('.video'); if (!b || b.querySelector('iframe')) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.title = b.getAttribute('aria-label');
  b.appendChild(f);
});

/* ---------- 시작 ---------- */
const page = document.body.dataset.page;
load().then(() => {
  if (page === 'home') { shell('home'); home(); }
  else if (page === 'list') list();
  else if (page === 'detail') detail();
}).catch(err => {
  console.error(err);
  document.getElementById('main').innerHTML = `<section class="panel err"><p>작업물 데이터를 불러오지 못했습니다.</p><p class="note" style="margin-top:6px">파일을 직접 열었다면 README의 ‘내 컴퓨터에서 확인하기’ 방법으로 열어 주세요.</p></section>`;
});
})();
