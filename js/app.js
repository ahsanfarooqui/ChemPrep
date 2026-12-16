/* ChemPrep – app shell: routing, pages, quizzes, question bank, flashcards, periodic table. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const app = $('#app');
  const PP_BASE = 'https://bestexamhelp.com/exam/cambridge-igcse/chemistry-0620';
  const SESSION = { s: 'May/June', w: 'Oct/Nov', m: 'Feb/March' };
  const PAPER_NAME = { 2: 'Paper 2 · Multiple Choice (Extended)', 4: 'Paper 4 · Theory (Extended)', 6: 'Paper 6 · Alternative to Practical' };
  const CREDIT = `Question © UCLES / Cambridge University Press &amp; Assessment · PDF via <a href="https://bestexamhelp.com/" target="_blank" rel="noopener">bestexamhelp.com</a>`;

  /* ---------- storage (fails gracefully) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('cp:' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('cp:' + k, JSON.stringify(v)); } catch { /* ignore */ } }
  };
  window.CPStore = store;

  /* ---------- theme ---------- */
  const savedTheme = store.get('theme', null);
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $('#themeBtn').onclick = () => {
    const dark = document.documentElement.dataset.theme === 'dark' ||
      (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'light' : 'dark';
    store.set('theme', document.documentElement.dataset.theme);
  };
  $('#menuBtn').onclick = () => $('#nav').classList.toggle('open');

  /* ---------- helpers ---------- */
  const topicById = id => window.TOPICS.find(t => t.id === +id);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // id format: <s|w|m><yy>-<paper><variant>-<question>
  function parseId(id) {
    const [sv, pv, n] = id.split('-');
    return { s: sv[0], yy: sv.slice(1), year: 2000 + +sv.slice(1), pv, paper: +pv[0], n: +n };
  }
  function srcInfo(q) {
    if (q.type === 'cp') return { label: 'ChemPrep exam-style question (not from a past paper)', qp: null };
    const { s, yy, year, pv, n } = parseId(q.id);
    const file = t => `${PP_BASE}/${year}/0620_${s}${yy}_${t}_${pv}.pdf`;
    return { label: `0620/${pv} · ${SESSION[s]} ${year} · Q${n}${q.adapted ? ' (adapted)' : ''}`, qp: file('qp'), ms: file('ms'), year, s };
  }
  const srcLinks = q => { const s = srcInfo(q); return s.qp ? `<a href="${s.qp}" target="_blank" rel="noopener">${s.label}</a> · <a href="${s.ms}" target="_blank" rel="noopener">mark scheme</a>` : s.label; };
  function sectionsDone(t) { const d = store.get('done', {}); return t.sections.filter(s => d[s.n]).length; }

  /* ---------- question bank ---------- */
  const CURATED = Object.fromEntries(window.MCQ.map(q => [q.id, q]));
  const ALL_MCQ = [];
  (window.BANK_P2 || []).forEach(([id, t, a, img]) => {
    const c = CURATED[id];
    ALL_MCQ.push(c ? Object.assign({}, c, { img }) : { id, t, a, img, type: 'img' });
  });
  const inBank = new Set(ALL_MCQ.map(q => q.id));
  window.MCQ.forEach(q => { if (!inBank.has(q.id)) ALL_MCQ.push(q); });
  const imgPath = (q, k) => {
    const { s, yy, pv, paper, n } = parseId(q.id);
    return `img/p${paper}/${s}${yy}-${pv}/${k}${String(n).padStart(2, '0')}`;
  };
  const P46 = window.BANK_P46 || [];
  const mcqFor = id => ALL_MCQ.filter(q => q.t === +id);
  const strFor = (id, p) => P46.filter(q => parseId(q.id).paper === p && q.t.includes(+id));
  const YEARS = [...new Set([...ALL_MCQ, ...P46].filter(q => q.type !== 'cp').map(q => parseId(q.id).year))].sort((a, b) => b - a);
  function quizStats(list) {
    const a = store.get('answers', {});
    let done = 0, right = 0;
    list.forEach(q => { if (q.id in a) { done++; if (a[q.id] === q.a) right++; } });
    return { done, right, total: list.length };
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    $('#nav').classList.remove('open');
    $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === (parts[0] || 'home') || (parts[0] === 'topic' && a.dataset.nav === 'home')));
    document.body.style.removeProperty('--topic');
    document.onkeydown = null;
    if (parts[0] === 'topic' && topicById(parts[1])) renderTopic(topicById(parts[1]), parts[2] || 'theory', parts[3]);
    else if (parts[0] === 'practice') renderPractice();
    else if (parts[0] === 'bank') renderBank(parts[1]);
    else if (parts[0] === 'flashcards') renderFlashPage(parts[1]);
    else if (parts[0] === 'papers') renderPapers();
    else if (parts[0] === 'checklist') renderChecklist();
    else renderHome();
    if (!parts[3]) window.scrollTo(0, 0);
    app.classList.remove('fade-in'); void app.offsetWidth; app.classList.add('fade-in');
  }
  window.addEventListener('hashchange', route);
  // a link to the page already in the address bar fires no hashchange: re-render anyway
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash && !a.hasAttribute('data-s')) { e.preventDefault(); route(); }
  });

  /* ---------- home ---------- */
  function renderHome() {
    document.title = 'ChemPrep – IGCSE Chemistry 0620';
    const pp = ALL_MCQ.filter(q => q.type !== 'cp').length;
    const n4 = P46.filter(q => parseId(q.id).paper === 4).length, n6 = P46.filter(q => parseId(q.id).paper === 6).length;
    const st = quizStats(ALL_MCQ);
    app.innerHTML = `
<section class="hero">
  <div>
    <h1>Revise IGCSE Chemistry 0620, one topic at a time.</h1>
    <p>Every topic in the 2026–2028 Cambridge syllabus. Read the theory, try the simulations, then practise with real past-paper questions from Papers 2, 4 and 6, with mark schemes.</p>
    <div class="row"><a class="btn" href="#/topic/1">Start with Topic 1</a><a class="btn ghost" href="#/practice">Take a mixed quiz</a><a class="btn ghost" href="#/bank">Question bank</a></div>
  </div>
  <div class="stats">
    <div class="stat"><b>${pp}</b><span>Paper 2 MCQs</span></div>
    <div class="stat"><b>${n4}</b><span>Paper 4 questions</span></div>
    <div class="stat"><b>${n6}</b><span>Paper 6 questions</span></div>
    <div class="stat"><b>12</b><span>syllabus topics</span></div>
    <div class="stat"><b>${YEARS.length ? YEARS[YEARS.length - 1] + '–' + YEARS[0] : '–'}</b><span>exam years</span></div>
    <div class="stat"><b>${st.done ? Math.round(100 * st.right / st.done) + '%' : '–'}</b><span>your MCQ accuracy</span></div>
  </div>
</section>
<p class="muted" style="margin-top:-8px">Content marked <span class="tag-s">Extended</span> is Supplement content for Extended candidates (Papers 2, 4 and 6). Everything else is Core.</p>
<div class="topic-grid">${window.TOPICS.map(t => {
      const q = mcqFor(t.id), s = quizStats(q), d = sectionsDone(t);
      const pct = Math.round(100 * (d / t.sections.length * 0.5 + (q.length ? s.right / q.length : 0) * 0.5));
      return `<a class="topic-card" href="#/topic/${t.id}" style="--c:${t.color}">
  <span class="ico">${t.icon}</span><span class="num">TOPIC ${t.id}</span><h3>${t.title}</h3><p>${t.intro}</p>
  <div class="progress"><i style="width:${pct}%"></i></div>
  <div class="meta"><span>${d}/${t.sections.length} sections read</span><span>${s.right}/${q.length} MCQs correct</span></div>
  <div class="meta"><span>P4: ${strFor(t.id, 4).length} · P6: ${strFor(t.id, 6).length} questions</span></div></a>`;
    }).join('')}</div>`;
  }

  /* ---------- topic page ---------- */
  function renderTopic(t, tab, anchor) {
    document.title = `${t.id}. ${t.title} – ChemPrep`;
    document.body.style.setProperty('--topic', t.color);
    const tabs = [['theory', '📘 Theory'], ['flashcards', '🃏 Flashcards'], ['mcq', `✅ Paper 2 MCQs (${mcqFor(t.id).length})`], ['p4', `📝 Paper 4 (${strFor(t.id, 4).length})`], ['p6', `🔬 Paper 6 (${strFor(t.id, 6).length})`], ['written', '✍️ Quick written']];
    const prev = topicById(t.id - 1), next = topicById(t.id + 1);
    app.innerHTML = `
<div class="crumbs"><a href="#/">Topics</a> › Topic ${t.id}</div>
<div class="topic-head"><div class="ico">${t.icon}</div><div><span class="pill">Topic ${t.id}</span><h1>${t.title}</h1></div></div>
<div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" class="${k === tab ? 'active' : ''}" onclick="location.hash='#/topic/${t.id}/${k}'">${l}</button>`).join('')}</div>
<div id="tabBody"></div>
<div class="row" style="justify-content:space-between;margin-top:24px">
  ${prev ? `<a class="btn ghost" href="#/topic/${prev.id}">← ${prev.id}. ${prev.title}</a>` : '<span></span>'}
  ${next ? `<a class="btn ghost" href="#/topic/${next.id}">${next.id}. ${next.title} →</a>` : ''}
</div>`;
    const body = $('#tabBody');
    if (tab === 'theory') renderTheory(t, body, anchor);
    else if (tab === 'flashcards') renderFlashcards(body, t.cards.map(c => [...c, t]));
    else if (tab === 'mcq') renderQuiz(body, mcqFor(t.id), { topic: t, filters: true });
    else if (tab === 'p4' || tab === 'p6') renderStructured(body, strFor(t.id, +tab[1]), { paper: +tab[1], topic: t });
    else if (tab === 'written') renderWritten(body, t);
  }

  function renderTheory(t, body, anchor) {
    const done = store.get('done', {});
    body.innerHTML = `<div class="layout">
<nav class="toc">${t.sections.map(s => `<a href="#/topic/${t.id}/theory/${s.n}" data-s="${s.n}"><b>${s.n}</b> ${s.title}<span class="done">${done[s.n] ? '✓' : ''}</span></a>`).join('')}
  <div class="toc-actions"><a class="btn small" href="#/topic/${t.id}/mcq">Paper 2 MCQs →</a><a class="btn small ghost" href="#/topic/${t.id}/p4">Paper 4 →</a><a class="btn small ghost" href="#/topic/${t.id}/p6">Paper 6 →</a><a class="btn small ghost" href="#/topic/${t.id}/flashcards">Flashcards</a></div></nav>
<div>${t.sections.map(s => `<section class="section" id="sec-${s.n}"><h2><span class="sn">${s.n}</span>${s.title}</h2>${s.html}
<div class="section-foot"><label class="check"><input type="checkbox" data-done="${s.n}" ${done[s.n] ? 'checked' : ''}> I understand this section</label></div></section>`).join('')}
<div class="card"><h3 style="margin-top:0">Ready to practise?</h3><p class="muted">Start with the multiple-choice questions (instant answers), then try the structured Paper 4 and Paper 6 questions and check them against the official mark schemes.</p>
<div class="row"><a class="btn" href="#/topic/${t.id}/mcq">Paper 2 MCQs</a><a class="btn ghost" href="#/topic/${t.id}/p4">Paper 4</a><a class="btn ghost" href="#/topic/${t.id}/p6">Paper 6</a></div></div></div></div>`;
    $$('[data-done]', body).forEach(cb => cb.onchange = () => {
      const d = store.get('done', {}); d[cb.dataset.done] = cb.checked; store.set('done', d);
      $(`.toc a[data-s="${cb.dataset.done}"] .done`, body).textContent = cb.checked ? '✓' : '';
    });
    $$('.toc a[data-s]', body).forEach(a => a.onclick = e => { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); $('#sec-' + CSS.escape(a.dataset.s)).scrollIntoView(); });
    window.initWidgets(body);
    if (anchor) setTimeout(() => { const el = document.getElementById('sec-' + anchor); if (el) el.scrollIntoView(); }, 50);
  }

  /* ---------- filters + paging ---------- */
  function filterBar(opts) {
    return `<div class="w-controls filters">
<label>Year <select data-f="year"><option value="">All years</option>${YEARS.map(y => `<option>${y}</option>`).join('')}</select></label>
<label>Session <select data-f="s"><option value="">All sessions</option><option value="m">Feb/March</option><option value="s">May/June</option><option value="w">Oct/Nov</option></select></label>
${opts.topicSel ? `<label>Topic <select data-f="t"><option value="">All topics</option>${window.TOPICS.map(t => `<option value="${t.id}">${t.id}. ${t.title}</option>`).join('')}</select></label>` : ''}
${opts.status ? `<label>Show <select data-f="st"><option value="">All</option><option value="new">Not attempted</option><option value="wrong">Got wrong</option></select></label>` : ''}
${opts.src ? `<label>Source <select data-f="src"><option value="">Past papers + ChemPrep</option><option value="pp">Past papers only</option><option value="cp">ChemPrep only</option></select></label>` : ''}
</div>`;
  }
  function applyFilters(list, root, isMcq) {
    const f = Object.fromEntries($$('[data-f]', root).map(s => [s.dataset.f, s.value]));
    const ans = store.get(isMcq ? 'answers' : 'marks', {});
    return list.filter(q => {
      if (q.type === 'cp') { if (f.year || f.s || f.src === 'pp') return false; }
      else {
        const p = parseId(q.id);
        if (f.year && p.year !== +f.year) return false;
        if (f.s && p.s !== f.s) return false;
        if (f.src === 'cp') return false;
      }
      if (f.t && !(Array.isArray(q.t) ? q.t.includes(+f.t) : q.t === +f.t)) return false;
      if (f.st === 'new' && q.id in ans) return false;
      if (f.st === 'wrong' && !(q.id in ans && (isMcq ? ans[q.id] !== q.a : ans[q.id] < q.m))) return false;
      return true;
    });
  }
  function pager(listEl, items, render, size = 15) {
    let shown = 0;
    listEl.innerHTML = '';
    const more = document.createElement('div'); more.className = 'row'; more.style.justifyContent = 'center';
    function next() {
      const chunk = items.slice(shown, shown + size);
      listEl.insertAdjacentHTML('beforeend', chunk.map((q, i) => render(q, shown + i)).join(''));
      shown += chunk.length;
      more.innerHTML = shown < items.length ? `<button class="btn ghost">Show more (${items.length - shown} left)</button>` : '';
      if (shown < items.length) more.firstChild.onclick = next;
      listEl.dispatchEvent(new CustomEvent('paged'));
    }
    listEl.after(more);
    if (!items.length) listEl.innerHTML = '<p class="muted">No questions match these filters.</p>';
    else next();
    return () => more.remove();
  }

  /* ---------- MCQ quiz ---------- */
  function qHTML(q, i, opts) {
    const t = topicById(q.t);
    const tbl = q.tbl ? `<table class="data"><thead><tr>${q.tbl.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${q.tbl.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    const textual = q.type !== 'img';
    const body = textual
      ? `<div class="q-text">${q.q}</div>${tbl}${q.st ? `<ol class="st">${q.st.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
<div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}"><b>${'ABCD'[k]}</b><span>${o}</span></button>`).join('')}</div>`
      : `<div class="qimg">${q.img.map((wh, k) => `<img loading="lazy" src="${imgPath(q, 'q')}${q.img.length > 1 ? '-' + (k + 1) : ''}.webp" width="${wh[0]}" height="${wh[1]}" alt="${srcInfo(q).label} (image of the original question)">`).join('')}</div>
<div class="opts opts-row">${[0, 1, 2, 3].map(k => `<button class="opt" data-k="${k}"><b>${'ABCD'[k]}</b></button>`).join('')}</div>`;
    return `<div class="q" data-id="${q.id}">
<div class="q-head"><span><b>Q${i + 1}</b>${opts.showTopic && t ? ` · Topic ${t.id}: ${t.title}` : ''}</span><span>${srcLinks(q)}</span></div>
${body}<div class="fb"></div>${q.type !== 'cp' ? `<div class="credit">${CREDIT}</div>` : ''}</div>`;
  }
  function renderQuiz(body, list, opts = {}) {
    const test = opts.mode === 'test';
    const state = {};
    body.innerHTML = `${opts.topic ? `<p class="muted">Past-paper multiple-choice questions (Paper 2, Extended) from ${YEARS[YEARS.length - 1]}–${YEARS[0]}, newest first, with answers from the published Cambridge mark schemes. Questions with diagrams are shown as images of the original paper. Click a source to open the full paper or its mark scheme.</p>` : ''}
${opts.filters ? filterBar(opts.filters === true ? { status: true, src: true } : opts.filters) : ''}
<div class="quiz-bar"><span class="score" id="scoreLbl"></span>
<div class="row">${test ? '' : '<button class="btn small ghost" id="shuf">Shuffle</button><button class="btn small ghost" id="reset">Reset answers</button>'}</div></div>
<div id="qs"></div>${test ? '<div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="submitTest">Submit test</button></div>' : ''}`;
    const qs = $('#qs', body);
    let current = list, cleanup = null;
    const markAll = () => { if (test) return; const a = store.get('answers', {}); $$('.q', qs).forEach(el => { const id = el.dataset.id; if (id in a && !el.dataset.done) mark(current.find(x => x.id === id), a[id]); }); };
    qs.addEventListener('paged', markAll);
    function draw(items) { if (cleanup) cleanup(); current = items; cleanup = pager(qs, items, (q, i) => qHTML(q, i, opts), test ? 1000 : 15); score(); }
    function mark(q, k) {
      const el = qs.querySelector(`.q[data-id="${q.id}"]`); if (!el) return;
      el.dataset.done = 1;
      $$('.opt', el).forEach(b => { b.disabled = true; b.style.outline = ''; const kk = +b.dataset.k; if (kk === q.a) b.classList.add('correct'); else if (kk === k) b.classList.add('wrong'); });
      $('.fb', el).innerHTML = `<div class="why">${k === q.a ? '<span class="ok">Correct!</span>' : `<span class="no">${k < 0 ? 'Not answered.' : 'Not quite.'}</span> The answer is <b>${'ABCD'[q.a]}</b>.`} ${q.why || (q.type === 'img' ? '<span class="muted">Answer from the official mark scheme.</span>' : '')}</div>`;
    }
    function score() {
      const a = test ? state : store.get('answers', {});
      const done = current.filter(q => q.id in a).length, right = current.filter(q => a[q.id] === q.a).length;
      $('#scoreLbl', body).textContent = test ? `Answered ${done} of ${current.length}` : `Score: ${right} / ${done} answered · ${current.length} questions`;
    }
    qs.addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return;
      const id = b.closest('.q').dataset.id, q = current.find(x => x.id === id), k = +b.dataset.k;
      if (test) { state[id] = k; $$('.opt', b.closest('.q')).forEach(x => x.style.outline = x === b ? '3px solid var(--accent)' : ''); score(); return; }
      const a = store.get('answers', {}); a[id] = k; store.set('answers', a); mark(q, k); score();
    });
    if (opts.filters) $$('[data-f]', body).forEach(s => s.onchange = () => draw(applyFilters(list, body, true)));
    if (!test) {
      $('#shuf', body).onclick = () => draw(shuffle(current));
      $('#reset', body).onclick = () => { if (!confirm('Clear your saved answers for these questions?')) return; const a = store.get('answers', {}); current.forEach(q => delete a[q.id]); store.set('answers', a); draw(current); };
    } else {
      $('#submitTest', body).onclick = () => {
        const right = current.filter(q => state[q.id] === q.a).length;
        const a = store.get('answers', {}); Object.assign(a, state); store.set('answers', a);
        current.forEach(q => mark(q, q.id in state ? state[q.id] : -1));
        $('#scoreLbl', body).innerHTML = `Test score: <span class="${right / current.length >= .6 ? 'ok' : 'no'}">${right} / ${current.length} (${Math.round(100 * right / current.length)}%)</span>`;
        $('#submitTest', body).remove(); window.scrollTo({ top: body.offsetTop - 80, behavior: 'smooth' });
      };
    }
    draw(opts.filters ? applyFilters(list, body, true) : list);
  }

  /* ---------- structured questions (Paper 4 / 6) ---------- */
  function sHTML(q, i, opts) {
    const marks = store.get('marks', {});
    const tags = q.t.map(t => { const tp = topicById(t); return `<a class="pill" href="#/topic/${t}/p${parseId(q.id).paper}" title="${tp.title}">${tp.icon} ${t}. ${tp.title}</a>`; }).join(' ');
    const img = (k, arr) => arr.map((wh, j) => `<img loading="lazy" src="${imgPath(q, k)}${k === 'm' || arr.length > 1 ? '-' + (j + 1) : ''}.webp" width="${wh[0]}" height="${wh[1]}" alt="${srcInfo(q).label} ${k === 'q' ? 'question' : 'mark scheme'} part ${j + 1}">`).join('');
    return `<div class="q sq" data-id="${q.id}">
<div class="q-head"><span><b>${i + 1}.</b> ${srcLinks(q)}</span><span>${q.m ? `<b>${q.m} marks</b>` : ''}</span></div>
<div class="row" style="gap:6px;margin-bottom:8px">${tags}</div>
${q.old ? `<div class="oldnote">⚠️ This ${parseId(q.id).year} paper was set on the previous syllabus. Some parts may mention content that is no longer in the 2026–2028 syllabus (${q.old.join(', ')}). Skip those parts.</div>` : parseId(q.id).year <= 2022 ? `<div class="credit" style="margin:0 0 6px">Set on the previous syllabus (before 2023). Almost all of it is still relevant, but a few parts may go beyond the current syllabus.</div>` : ''}
<details class="qwrap" ${opts.open ? 'open' : ''}><summary>Show question (${q.q.length} page section${q.q.length > 1 ? 's' : ''})</summary><div class="qimg">${img('q', q.q)}</div></details>
<details class="mswrap"><summary>Show mark scheme</summary><div class="qimg ms">${q.ms.length ? img('m', q.ms) : '<p class="muted">Open the mark scheme PDF using the link above.</p>'}</div></details>
<div class="row selfmark"><label>My mark <input type="number" min="0" max="${q.m || 99}" value="${q.id in marks ? marks[q.id] : ''}" data-mk="${q.id}" style="width:70px"> / ${q.m || '?'}</label><span class="muted" data-pct="${q.id}"></span></div>
<div class="credit">${CREDIT}</div></div>`;
  }
  function renderStructured(body, list, opts = {}) {
    const p = opts.paper;
    body.innerHTML = `<p class="muted">${p === 4 ? 'Paper 4 (Theory, Extended)' : 'Paper 6 (Alternative to Practical)'} questions from Cambridge past papers, newest first${opts.topic ? `, that test <b>${opts.topic.title}</b> (a question can belong to more than one topic)` : ''}. Attempt the question on paper, then open the official mark scheme and record your mark.</p>
${filterBar({ topicSel: !opts.topic, status: true })}
<div class="quiz-bar"><span class="score" id="sLbl"></span></div><div id="sqs"></div>`;
    const el = $('#sqs', body);
    let cleanup = null;
    function stats(items) {
      const m = store.get('marks', {}); let got = 0, tot = 0, n = 0;
      items.forEach(q => { if (q.id in m && q.m) { got += +m[q.id]; tot += q.m; n++; } });
      $('#sLbl', body).textContent = `${items.length} questions · ${n} self-marked${tot ? ` · ${got}/${tot} marks (${Math.round(100 * got / tot)}%)` : ''}`;
    }
    function draw(items) { if (cleanup) cleanup(); cleanup = pager(el, items, (q, i) => sHTML(q, i, opts), 8); stats(items); }
    el.addEventListener('change', e => {
      const inp = e.target.closest('[data-mk]'); if (!inp) return;
      const m = store.get('marks', {});
      if (inp.value === '') delete m[inp.dataset.mk]; else m[inp.dataset.mk] = Math.max(0, +inp.value);
      store.set('marks', m); stats(applyFilters(list, body, false));
    });
    $$('[data-f]', body).forEach(s => s.onchange = () => draw(applyFilters(list, body, false)));
    draw(list);
  }

  /* ---------- question bank page ---------- */
  function renderBank(p) {
    p = ['2', '4', '6'].includes(p) ? +p : 2;
    document.title = 'Question bank – ChemPrep';
    app.innerHTML = `<h1>Past-paper question bank</h1>
<p class="muted">Every usable question from Cambridge IGCSE Chemistry 0620 Papers 2, 4 and 6, ${YEARS[YEARS.length - 1]}–${YEARS[0]}, sorted by syllabus topic. Question papers and mark schemes © UCLES / Cambridge University Press &amp; Assessment, sourced from <a href="https://bestexamhelp.com/exam/cambridge-igcse/chemistry-0620/index.php" target="_blank" rel="noopener">bestexamhelp.com</a>.</p>
<div class="tabs">${[2, 4, 6].map(k => `<button class="${k === p ? 'active' : ''}" onclick="location.hash='#/bank/${k}'">${PAPER_NAME[k]}</button>`).join('')}</div><div id="bankBody"></div>`;
    const b = $('#bankBody');
    if (p === 2) renderQuiz(b, ALL_MCQ.filter(q => q.type !== 'cp'), { showTopic: true, filters: { topicSel: true, status: true } });
    else renderStructured(b, P46.filter(q => parseId(q.id).paper === p), { paper: p });
  }

  function renderWritten(body, t) {
    const list = window.WRITTEN.filter(w => w.t === t.id);
    body.innerHTML = `<p class="muted">Short exam-style questions written by ChemPrep (not from past papers). Write your answer, then compare it with the model answer. For real structured questions, use the <a href="#/topic/${t.id}/p4">Paper 4</a> and <a href="#/topic/${t.id}/p6">Paper 6</a> tabs.</p>` +
      list.map((w, i) => `<div class="written"><b>Q${i + 1}.</b> ${w.q}<textarea placeholder="Type your answer here…"></textarea>
<details><summary>Show model answer</summary><div class="model">${w.a}</div></details></div>`).join('');
  }

  /* ---------- flashcards ---------- */
  function renderFlashcards(body, cards) {
    let deck = cards.slice(), i = 0;
    body.innerHTML = `<div class="fc-wrap"><div class="row" style="justify-content:space-between"><span class="pill" id="fcPos"></span>
<div class="row"><button class="btn small ghost" id="fcShuf">Shuffle</button></div></div>
<div class="flash" id="fc"><div class="flash-inner"><div class="flash-face front"><small id="fcT"></small><span id="fcQ"></span></div><div class="flash-face back"><small>Answer</small><span id="fcA"></span></div></div></div>
<div class="row" style="justify-content:center"><button class="btn ghost" id="fcPrev">← Prev</button><button class="btn" id="fcFlip">Flip (space)</button><button class="btn ghost" id="fcNext">Next →</button></div>
<p class="muted" style="text-align:center;font-size:.85rem">Tap the card to flip it. Use the ← → arrow keys to move between cards.</p></div>`;
    const fc = $('#fc', body);
    function show() {
      const [q, a, t] = deck[i];
      fc.classList.remove('flipped');
      setTimeout(() => { $('#fcQ', body).textContent = q; $('#fcA', body).textContent = a; }, 150);
      $('#fcT', body).textContent = t ? `Topic ${t.id}: ${t.title}` : '';
      $('#fcPos', body).textContent = `Card ${i + 1} of ${deck.length}`;
    }
    fc.onclick = $('#fcFlip', body).onclick = () => fc.classList.toggle('flipped');
    $('#fcNext', body).onclick = () => { i = (i + 1) % deck.length; show(); };
    $('#fcPrev', body).onclick = () => { i = (i - 1 + deck.length) % deck.length; show(); };
    $('#fcShuf', body).onclick = () => { deck = shuffle(deck); i = 0; show(); };
    document.onkeydown = e => {
      if (!document.body.contains(fc) || $('#ptModal').classList.contains('open') || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') $('#fcNext', body).click(); else if (e.key === 'ArrowLeft') $('#fcPrev', body).click(); else if (e.key === ' ') { e.preventDefault(); fc.classList.toggle('flipped'); }
    };
    show();
  }
  function renderFlashPage(tid) {
    document.title = 'Flashcards – ChemPrep';
    app.innerHTML = `<h1>Flashcards</h1><p class="muted">Quick recall of key definitions, conditions and tests from every topic.</p>
<div class="row" id="fcTopics"><button class="chip ${!tid ? 'on' : ''}" data-t="">All topics</button>${window.TOPICS.map(t => `<button class="chip ${+tid === t.id ? 'on' : ''}" data-t="${t.id}">${t.id}. ${t.title}</button>`).join('')}</div><div id="fcBody" style="margin-top:16px"></div>`;
    $$('#fcTopics .chip').forEach(c => c.onclick = () => location.hash = '#/flashcards' + (c.dataset.t ? '/' + c.dataset.t : ''));
    const ts = tid ? [topicById(tid)] : window.TOPICS;
    renderFlashcards($('#fcBody'), ts.flatMap(t => t.cards.map(c => [...c, t])));
  }

  /* ---------- practice (mixed quiz / test) ---------- */
  function renderPractice() {
    document.title = 'Practice – ChemPrep';
    const sel = new Set(store.get('practiceTopics', window.TOPICS.map(t => t.id)));
    app.innerHTML = `<h1>Practice & mock tests</h1>
<div class="card"><h3 style="margin-top:0">Build a multiple-choice quiz</h3>
<p class="muted">Choose topics, years, how many questions, and the mode. <b>Practice</b> shows the answer after each question. <b>Test</b> hides answers until you submit, like the real Paper 2 (40 questions, 45 minutes).</p>
<div class="row" id="pTopics">${window.TOPICS.map(t => `<button class="chip ${sel.has(t.id) ? 'on' : ''}" data-t="${t.id}">${t.icon} ${t.id}. ${t.title}</button>`).join('')}</div>
<div class="w-controls" style="margin-top:12px">
<label>Questions <select id="pN"><option>10</option><option selected>20</option><option>40</option><option value="9999">All</option></select></label>
<label>Years <select id="pY"><option value="">All years</option>${YEARS.map(y => `<option>${y}</option>`).join('')}<option value="recent">${YEARS[0] - 2}–${YEARS[0]}</option></select></label>
<label>Source <select id="pSrc"><option value="pp">Past papers only</option><option value="all">Past papers + ChemPrep</option></select></label>
<label>Mode <select id="pMode"><option value="practice">Practice (instant feedback)</option><option value="test">Test (score at end)</option></select></label>
<button class="btn small ghost" id="pAll">Select all</button><button class="btn small ghost" id="pNone">Clear</button>
<button class="btn" id="pGo">Start</button></div></div>
<div class="card" style="margin-top:14px"><h3 style="margin-top:0">Full papers</h3><p class="muted">For timed practice on a complete paper, use the <a href="#/papers">past papers index</a>. For structured questions by topic, see the <a href="#/bank/4">Paper 4</a> and <a href="#/bank/6">Paper 6</a> question banks.</p></div>
<div id="pQuiz" style="margin-top:18px"></div>`;
    $$('#pTopics .chip').forEach(c => c.onclick = () => { c.classList.toggle('on'); });
    $('#pAll').onclick = () => $$('#pTopics .chip').forEach(c => c.classList.add('on'));
    $('#pNone').onclick = () => $$('#pTopics .chip').forEach(c => c.classList.remove('on'));
    $('#pGo').onclick = () => {
      const ts = $$('#pTopics .chip.on').map(c => +c.dataset.t);
      if (!ts.length) { alert('Pick at least one topic.'); return; }
      store.set('practiceTopics', ts);
      const y = $('#pY').value;
      let pool = ALL_MCQ.filter(q => ts.includes(q.t) && ($('#pSrc').value === 'all' || q.type !== 'cp'));
      if (y) pool = pool.filter(q => q.type !== 'cp' && (y === 'recent' ? parseId(q.id).year >= YEARS[0] - 2 : parseId(q.id).year === +y));
      pool = shuffle(pool).slice(0, +$('#pN').value);
      const mode = $('#pMode').value;
      if (mode === 'practice') { const a = store.get('answers', {}); pool.forEach(q => delete a[q.id]); store.set('answers', a); }
      renderQuiz($('#pQuiz'), pool, { showTopic: true, mode });
      $('#pQuiz').scrollIntoView({ behavior: 'smooth' });
    };
  }

  /* ---------- past papers ---------- */
  function renderPapers() {
    document.title = 'Past papers – ChemPrep';
    const rows = [];
    for (let y = 2026; y >= 2016; y--) for (const s of ['w', 's', 'm']) {
      if (y === 2026 && s === 'w') continue;
      rows.push({ y, s });
    }
    const papers = [['1', 'Paper 1 · MCQ (Core)'], ['2', 'Paper 2 · MCQ (Extended)'], ['3', 'Paper 3 · Theory (Core)'], ['4', 'Paper 4 · Theory (Extended)'], ['5', 'Paper 5 · Practical'], ['6', 'Paper 6 · Alternative to Practical']];
    app.innerHTML = `<h1>Past papers</h1>
<p class="muted">Complete Cambridge IGCSE Chemistry 0620 question papers (QP) and mark schemes (MS). Papers © UCLES / Cambridge University Press &amp; Assessment. PDFs are hosted by <a href="https://bestexamhelp.com/exam/cambridge-igcse/chemistry-0620/index.php" target="_blank" rel="noopener">bestexamhelp.com</a>; thank you to them for making these available. Feb/March papers have one variant (x2). Papers from 2022 and earlier were set on the previous syllabus. The <a href="#/bank">question bank</a> has the same questions sorted by topic.</p>
<div class="w-controls"><label>Paper <select id="ppSel">${papers.map(([k, l]) => `<option value="${k}" ${k === '2' ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
<div class="card" style="overflow-x:auto"><table class="papers-table"><thead><tr><th>Session</th><th>Question papers &amp; mark schemes</th></tr></thead><tbody id="ppBody"></tbody></table></div>`;
    function draw() {
      const p = $('#ppSel').value;
      $('#ppBody').innerHTML = rows.map(({ y, s }) => {
        const yy = String(y).slice(2), vs = s === 'm' ? ['2'] : ['1', '2', '3'];
        const links = vs.map(v => { const f = t => `${PP_BASE}/${y}/0620_${s}${yy}_${t}_${p}${v}.pdf`; return `<a href="${f('qp')}" target="_blank" rel="noopener">QP ${p}${v}</a><a class="ms" href="${f('ms')}" target="_blank" rel="noopener">MS ${p}${v}</a>`; }).join(' ');
        return `<tr><td><b>${SESSION[s]} ${y}</b></td><td>${links}</td></tr>`;
      }).join('');
    }
    $('#ppSel').onchange = draw; draw();
  }

  /* ---------- syllabus checklist ---------- */
  function renderChecklist() {
    document.title = 'Syllabus checklist – ChemPrep';
    const ticks = store.get('ticks', {});
    const all = window.SYLLABUS;
    const n = Object.values(ticks).filter(Boolean).length;
    app.innerHTML = `<h1>Syllabus checklist</h1>
<p class="muted">Every learning outcome in the Cambridge IGCSE Chemistry 0620 syllabus (2026–2028), in short form. Tick each one when you can do it without notes. <span class="tag-s">Extended</span> = Supplement.</p>
<div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between"><b id="clCount">${n} / ${all.length} outcomes ticked</b><span class="muted">Saved in this browser</span></div><div class="progress" style="margin-top:8px"><i id="clBar" style="width:${100 * n / all.length}%"></i></div></div>
${window.TOPICS.map(t => {
      const items = all.filter(o => o.t === t.id);
      return `<details class="card cl-topic" style="--c:${t.color}"><summary>${t.icon} ${t.id}. ${t.title} <span class="pill">${items.filter(o => ticks[o.id]).length}/${items.length}</span></summary>
${items.map(o => `<label class="cl-item"><input type="checkbox" data-o="${o.id}" ${ticks[o.id] ? 'checked' : ''}><span><b>${o.id}</b> ${o.s ? window.SUPP_TAG + ' ' : ''}${o.x} <a href="#/topic/${t.id}/theory/${o.id.split('.').slice(0, 2).join('.')}">read →</a></span></label>`).join('')}</details>`;
    }).join('')}`;
    $$('[data-o]').forEach(cb => cb.onchange = () => {
      const tk = store.get('ticks', {}); tk[cb.dataset.o] = cb.checked; store.set('ticks', tk);
      const c = Object.values(tk).filter(Boolean).length;
      $('#clCount').textContent = `${c} / ${all.length} outcomes ticked`; $('#clBar').style.width = (100 * c / all.length) + '%';
    });
  }

  /* ---------- periodic table ---------- */
  const modal = $('#ptModal');
  let ptBuilt = false, ptFilter = null;
  function buildPT() {
    const grid = $('#ptGrid');
    const cells = [];
    for (let g = 1; g <= 18; g++) cells.push(`<div class="pt-label" style="grid-row:1;grid-column:${g}">${({ 1: 'I', 2: 'II', 13: 'III', 14: 'IV', 15: 'V', 16: 'VI', 17: 'VII', 18: 'VIII' })[g] || ''}</div>`);
    window.ELEMENTS.forEach(e => {
      let row, col;
      if (e.group) { row = e.period + 1; col = e.group; }
      else { row = e.period + 2; col = 3 + (e.z - (e.period === 8 ? 57 : 89)); }
      cells.push(`<button class="el cat-${e.cat}" data-z="${e.z}" style="grid-row:${row};grid-column:${col}" title="${e.name}"><span class="z">${e.z}</span><span class="s">${e.sym}</span><span class="n">${e.name}</span><span class="a">${e.ar}</span></button>`);
    });
    cells.push(`<div class="el placeholder" style="grid-row:7;grid-column:3">57–71</div><div class="el placeholder" style="grid-row:8;grid-column:3">89–103</div><div class="pt-mini" id="ptMini"><span class="muted">Hover over or tap an element.</span></div>`);
    grid.innerHTML = cells.join('');
    grid.onclick = e => { const b = e.target.closest('.el[data-z]'); if (b) showEl(+b.dataset.z); };
    grid.onmouseover = e => { const b = e.target.closest('.el[data-z]'); if (b) mini(+b.dataset.z); };
    const cats = Object.keys(window.CATEGORY_NAMES);
    $('#ptLegend').innerHTML = `<span class="muted" style="font-size:.75rem;align-self:center">Key (click to highlight):</span>` + cats.map(c => `<button class="cat-${c}" data-c="${c}">${window.CATEGORY_NAMES[c]}</button>`).join('') +
      `<span class="muted" style="font-size:.75rem;align-self:center;margin-left:auto">Top: proton number · Bottom: relative atomic mass</span>`;
    $('#ptLegend').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; ptFilter = ptFilter === b.dataset.c ? null : b.dataset.c; applyPT(); };
    $('#ptSearch').oninput = applyPT;
    ptBuilt = true;
  }
  function applyPT() {
    const q = $('#ptSearch').value.trim().toLowerCase();
    $$('#ptLegend [data-c]').forEach(b => b.classList.toggle('dim', ptFilter && b.dataset.c !== ptFilter));
    let first = null;
    $$('#ptGrid .el[data-z]').forEach(b => {
      const e = window.ELEMENTS[b.dataset.z - 1];
      const m = (!ptFilter || e.cat === ptFilter) && (!q || e.name.startsWith(q) || e.sym.toLowerCase() === q || String(e.z) === q);
      b.classList.toggle('dim', !m);
      if (m && q && !first) first = e;
    });
    if (first) showEl(first.z);
  }
  function bohrSVG(sh, size = 120) {
    const c = size / 2, n = sh.length, step = (c - 14) / Math.max(n, 1);
    let out = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="8" fill="var(--accent)"/>`;
    sh.forEach((k, i) => {
      const r = 10 + step * (i + 1);
      out += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--muted)" stroke-width=".8" opacity=".6"/>`;
      for (let j = 0; j < k; j++) { const a = 2 * Math.PI * j / k - Math.PI / 2; out += `<circle cx="${c + r * Math.cos(a)}" cy="${c + r * Math.sin(a)}" r="${k > 18 ? 1.4 : 2.4}" fill="var(--text)"/>`; }
    });
    return out + '</svg>';
  }
  window.bohrSVG = bohrSVG;
  function mini(z) {
    const e = window.ELEMENTS[z - 1];
    $('#ptMini').innerHTML = `<div class="big cat-${e.cat}"><div><small>${e.z}</small><b>${e.sym}</b><small>${e.ar}</small></div></div>
<dl><dt>Name</dt><dd style="text-transform:capitalize">${e.name}</dd><dt>Type</dt><dd>${e.catName}</dd><dt>Position</dt><dd>${e.groupLabel}, Period ${e.realPeriod}</dd><dt>Electrons</dt><dd>${e.config}</dd><dt>State (r.t.p.)</dt><dd>${e.state}</dd></dl>`;
  }
  function showEl(z) {
    const e = window.ELEMENTS[z - 1];
    mini(z);
    $$('#ptGrid .el').forEach(b => b.classList.toggle('sel', +b.dataset.z === z));
    const n = Number.isInteger(e.ar) ? e.ar - e.z : null;
    $('#ptDetail').innerHTML = `<div class="big cat-${e.cat}"><div><small>${e.z}</small><b>${e.sym}</b>${e.name}<br><small>${e.ar}</small></div></div>
<dl><dt>Name</dt><dd style="text-transform:capitalize">${e.name}</dd><dt>Proton number</dt><dd>${e.z}</dd>
<dt>Relative atomic mass (Ar)</dt><dd>${e.ar}</dd>
${n !== null && e.z <= 20 ? `<dt>Most common isotope</dt><dd>${e.z} protons, ${n} neutrons, ${e.z} electrons</dd>` : ''}
<dt>Position</dt><dd>${e.groupLabel}, Period ${e.realPeriod}</dd><dt>Type</dt><dd>${e.catName}</dd>
<dt>State at r.t.p.</dt><dd>${e.state}</dd><dt>Electrons per shell</dt><dd>${e.config}${e.z > 20 ? ' <span class="muted" style="font-weight:400">(syllabus only requires Z = 1–20)</span>' : ''}</dd></dl>
${bohrSVG(e.shells)}${e.note ? `<p class="note">💡 ${e.note}</p>` : ''}`;
  }
  window.openPT = function (sym) {
    if (!ptBuilt) buildPT();
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    if (sym && window.ELEMENT_BY_SYM[sym]) showEl(window.ELEMENT_BY_SYM[sym].z);
    setTimeout(() => $('#ptSearch').focus(), 50);
  };
  function closePT() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closePT(); });
  $('#ptBtn').onclick = $('#fab').onclick = () => window.openPT();
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePT();
    if ((e.key === 'p' || e.key === 'P') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !e.ctrlKey && !e.metaKey) {
      modal.classList.contains('open') ? closePT() : window.openPT();
    }
  });

  route();
})();
