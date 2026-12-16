/* ChemPrep – app shell: routing, pages, quizzes, flashcards, periodic table. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const app = $('#app');
  const PP_BASE = 'https://bestexamhelp.com/exam/cambridge-igcse/chemistry-0620';
  const SESSION = { s: 'May/June', w: 'Oct/Nov', m: 'Feb/March' };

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
  function srcInfo(q) {
    if (q.type === 'cp') return { label: 'ChemPrep exam-style question', qp: null };
    const [sv, v, n] = q.id.split('-');
    const s = sv[0], yy = sv.slice(1);
    const file = t => `${PP_BASE}/20${yy}/0620_${s}${yy}_${t}_${v}.pdf`;
    return { label: `0620/${v} · ${SESSION[s]} 20${yy} · Q${n}${q.adapted ? ' (adapted)' : ''}`, qp: file('qp'), ms: file('ms') };
  }
  function sectionsDone(t) { const d = store.get('done', {}); return t.sections.filter(s => d[s.n]).length; }
  function quizStats(list) {
    const a = store.get('answers', {});
    let done = 0, right = 0;
    list.forEach(q => { if (q.id in a) { done++; if (a[q.id] === q.a) right++; } });
    return { done, right, total: list.length };
  }
  const mcqFor = id => window.MCQ.filter(q => q.t === +id);

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    $('#nav').classList.remove('open');
    $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === (parts[0] || 'home') || (parts[0] === 'topic' && a.dataset.nav === 'home')));
    document.body.style.removeProperty('--topic');
    if (parts[0] === 'topic' && topicById(parts[1])) renderTopic(topicById(parts[1]), parts[2] || 'theory', parts[3]);
    else if (parts[0] === 'practice') renderPractice();
    else if (parts[0] === 'flashcards') renderFlashPage(parts[1]);
    else if (parts[0] === 'papers') renderPapers();
    else if (parts[0] === 'checklist') renderChecklist();
    else renderHome();
    if (!parts[3]) window.scrollTo(0, 0);
    app.classList.remove('fade-in'); void app.offsetWidth; app.classList.add('fade-in');
  }
  window.addEventListener('hashchange', route);

  /* ---------- home ---------- */
  function renderHome() {
    document.title = 'ChemPrep – IGCSE Chemistry 0620';
    const totalQ = window.MCQ.length, pp = window.MCQ.filter(q => q.type !== 'cp').length;
    const st = quizStats(window.MCQ);
    app.innerHTML = `
<section class="hero">
  <div>
    <h1>Revise IGCSE Chemistry 0620, one topic at a time.</h1>
    <p>Every topic in the 2026–2028 Cambridge syllabus. Read the theory, try the simulations, then practise with real past-paper questions and see the answer straight away.</p>
    <div class="row"><a class="btn" href="#/topic/1">Start with Topic 1</a><a class="btn ghost" href="#/practice">Take a mixed quiz</a><button class="btn ghost" onclick="openPT()">Periodic Table</button></div>
  </div>
  <div class="stats">
    <div class="stat"><b>12</b><span>syllabus topics</span></div>
    <div class="stat"><b>${pp}</b><span>past-paper MCQs</span></div>
    <div class="stat"><b>${st.done ? Math.round(100 * st.right / st.done) + '%' : '–'}</b><span>your accuracy (${st.done}/${totalQ})</span></div>
  </div>
</section>
<p class="muted" style="margin-top:-8px">Content marked <span class="tag-s">Extended</span> is Supplement content for Extended candidates (Papers 2, 4 and 6). Everything else is Core.</p>
<div class="topic-grid">${window.TOPICS.map(t => {
      const q = mcqFor(t.id), s = quizStats(q), d = sectionsDone(t);
      const pct = Math.round(100 * (d + s.right) / (t.sections.length + q.length));
      return `<a class="topic-card" href="#/topic/${t.id}" style="--c:${t.color}">
  <span class="ico">${t.icon}</span><span class="num">TOPIC ${t.id}</span><h3>${t.title}</h3><p>${t.intro}</p>
  <div class="progress"><i style="width:${pct}%"></i></div>
  <div class="meta"><span>${d}/${t.sections.length} sections read</span><span>${s.right}/${q.length} questions correct</span></div></a>`;
    }).join('')}</div>`;
  }

  /* ---------- topic page ---------- */
  function renderTopic(t, tab, anchor) {
    document.title = `${t.id}. ${t.title} – ChemPrep`;
    document.body.style.setProperty('--topic', t.color);
    const tabs = [['theory', '📘 Theory'], ['flashcards', '🃏 Flashcards'], ['mcq', `✅ Past-paper MCQs (${mcqFor(t.id).length})`], ['written', '✍️ Written questions']];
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
    else if (tab === 'mcq') renderQuiz(body, mcqFor(t.id), { topic: t });
    else if (tab === 'written') renderWritten(body, t);
  }

  function renderTheory(t, body, anchor) {
    const done = store.get('done', {});
    body.innerHTML = `<div class="layout">
<nav class="toc">${t.sections.map(s => `<a href="#/topic/${t.id}/theory/${s.n}" data-s="${s.n}"><b>${s.n}</b> ${s.title}<span class="done">${done[s.n] ? '✓' : ''}</span></a>`).join('')}
  <div class="toc-actions"><a class="btn small" href="#/topic/${t.id}/mcq">Practise this topic →</a><a class="btn small ghost" href="#/topic/${t.id}/flashcards">Flashcards</a></div></nav>
<div>${t.sections.map(s => `<section class="section" id="sec-${s.n}"><h2><span class="sn">${s.n}</span>${s.title}</h2>${s.html}
<div class="section-foot"><label class="check"><input type="checkbox" data-done="${s.n}" ${done[s.n] ? 'checked' : ''}> I understand this section</label></div></section>`).join('')}
<div class="card"><h3 style="margin-top:0">Ready to practise?</h3><p class="muted">Try the past-paper multiple-choice questions for this topic. You get the answer and an explanation as soon as you pick an option.</p>
<a class="btn" href="#/topic/${t.id}/mcq">Start past-paper questions</a></div></div></div>`;
    $$('[data-done]', body).forEach(cb => cb.onchange = () => {
      const d = store.get('done', {}); d[cb.dataset.done] = cb.checked; store.set('done', d);
      $(`.toc a[data-s="${cb.dataset.done}"] .done`, body).textContent = cb.checked ? '✓' : '';
    });
    $$('.toc a', body).forEach(a => a.onclick = e => { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); $('#sec-' + CSS.escape(a.dataset.s)).scrollIntoView(); });
    window.initWidgets(body);
    if (anchor) setTimeout(() => { const el = document.getElementById('sec-' + anchor); if (el) el.scrollIntoView(); }, 50);
  }

  /* ---------- quiz ---------- */
  function qHTML(q, i, opts) {
    const s = srcInfo(q);
    const t = topicById(q.t);
    const tbl = q.tbl ? `<table class="data"><thead><tr>${q.tbl.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${q.tbl.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    return `<div class="q" data-id="${q.id}">
<div class="q-head"><span><b>Q${i + 1}</b>${opts.showTopic ? ` · Topic ${t.id}: ${t.title}` : ''}</span>
<span>${s.qp ? `<a href="${s.qp}" target="_blank" rel="noopener">${s.label}</a> · <a href="${s.ms}" target="_blank" rel="noopener">mark scheme</a>` : s.label}</span></div>
<div class="q-text">${q.q}</div>${tbl}
${q.st ? `<ol class="st">${q.st.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
<div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}"><b>${'ABCD'[k]}</b><span>${o}</span></button>`).join('')}</div>
<div class="fb"></div></div>`;
  }
  function renderQuiz(body, list, opts = {}) {
    const answers = store.get('answers', {});
    const test = opts.mode === 'test';
    const state = {};
    body.innerHTML = `<div class="quiz-bar"><span class="score" id="scoreLbl"></span>
<div class="row">${test ? '' : '<button class="btn small ghost" id="shuf">Shuffle</button><button class="btn small ghost" id="wrongOnly">Retry wrong only</button><button class="btn small ghost" id="reset">Reset answers</button>'}</div></div>
${opts.topic ? `<p class="muted">Paper 2 (Extended) multiple-choice questions from recent Cambridge exams, with answers from the published mark schemes. Questions marked <i>adapted</i> had a diagram or table retyped as text. Click a source to open the original paper.</p>` : ''}
<div id="qs"></div>${test ? '<div class="row" style="justify-content:center"><button class="btn" id="submitTest">Submit test</button></div>' : ''}`;
    const qs = $('#qs', body);
    function draw(items) {
      qs.innerHTML = items.length ? items.map((q, i) => qHTML(q, i, opts)).join('') : '<p class="muted">No questions match.</p>';
      items.forEach(q => { if (!test && q.id in answers) mark(q, answers[q.id]); });
      score(items);
    }
    function mark(q, k) {
      const el = qs.querySelector(`.q[data-id="${q.id}"]`); if (!el) return;
      $$('.opt', el).forEach(b => { b.disabled = true; const kk = +b.dataset.k; if (kk === q.a) b.classList.add('correct'); else if (kk === k) b.classList.add('wrong'); });
      $('.fb', el).innerHTML = `<div class="why">${k === q.a ? '<span class="ok">Correct!</span>' : `<span class="no">Not quite.</span> The answer is <b>${'ABCD'[q.a]}</b>.`} ${q.why || ''}</div>`;
    }
    let current = list;
    function score(items) {
      const a = test ? state : store.get('answers', {});
      const done = items.filter(q => q.id in a).length, right = items.filter(q => a[q.id] === q.a).length;
      $('#scoreLbl', body).textContent = test ? `Answered ${done} of ${items.length}` : `Score: ${right} / ${done} answered (${items.length} questions)`;
    }
    qs.addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return;
      const id = b.closest('.q').dataset.id, q = list.find(x => x.id === id), k = +b.dataset.k;
      if (test) { state[id] = k; $$('.opt', b.closest('.q')).forEach(x => x.classList.toggle('chosen', x === b)); $$('.opt', b.closest('.q')).forEach(x => x.style.outline = x === b ? '2px solid var(--accent)' : ''); score(current); return; }
      const a = store.get('answers', {}); a[id] = k; store.set('answers', a); answers[id] = k; mark(q, k); score(current);
    });
    if (!test) {
      $('#shuf', body).onclick = () => { current = shuffle(list); draw(current); };
      $('#wrongOnly', body).onclick = () => { const a = store.get('answers', {}); current = list.filter(q => q.id in a && a[q.id] !== q.a); current.forEach(q => { delete answers[q.id]; delete a[q.id]; }); store.set('answers', a); draw(current); };
      $('#reset', body).onclick = () => { if (!confirm('Clear your saved answers for these questions?')) return; const a = store.get('answers', {}); list.forEach(q => { delete a[q.id]; delete answers[q.id]; }); store.set('answers', a); draw(current); };
    } else {
      $('#submitTest', body).onclick = () => {
        const right = list.filter(q => state[q.id] === q.a).length;
        const a = store.get('answers', {}); Object.assign(a, state); store.set('answers', a);
        list.forEach(q => { $$('.opt', qs.querySelector(`.q[data-id="${q.id}"]`)).forEach(x => x.style.outline = ''); if (q.id in state) mark(q, state[q.id]); else mark(q, -1); });
        $('#scoreLbl', body).innerHTML = `Test score: <span class="${right / list.length >= .6 ? 'ok' : 'no'}">${right} / ${list.length} (${Math.round(100 * right / list.length)}%)</span>`;
        $('#submitTest', body).remove(); window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    draw(current);
  }

  function renderWritten(body, t) {
    const list = window.WRITTEN.filter(w => w.t === t.id);
    body.innerHTML = `<p class="muted">Exam-style structured questions (ChemPrep). Write your answer, then compare it with the model answer. Marks in brackets show how many points the examiner expects. For full structured papers, see <a href="#/papers">Paper 4 past papers</a>.</p>` +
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
      if (!document.body.contains(fc) || $('#ptModal').classList.contains('open') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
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
<div class="card"><h3 style="margin-top:0">Build a quiz</h3>
<p class="muted">Choose topics, how many questions, and the mode. <b>Practice</b> shows the answer after each question. <b>Test</b> hides answers until you submit, like the real Paper 2.</p>
<div class="row" id="pTopics">${window.TOPICS.map(t => `<button class="chip ${sel.has(t.id) ? 'on' : ''}" data-t="${t.id}">${t.icon} ${t.id}. ${t.title}</button>`).join('')}</div>
<div class="w-controls" style="margin-top:12px">
<label>Questions <select id="pN"><option>10</option><option selected>20</option><option>40</option><option value="999">All</option></select></label>
<label>Source <select id="pSrc"><option value="pp">Past papers only</option><option value="all">Past papers + ChemPrep</option></select></label>
<label>Mode <select id="pMode"><option value="practice">Practice (instant feedback)</option><option value="test">Test (score at end)</option></select></label>
<button class="btn small ghost" id="pAll">Select all</button><button class="btn small ghost" id="pNone">Clear</button>
<button class="btn" id="pGo">Start</button></div></div>
<div id="pQuiz" style="margin-top:18px"></div>`;
    $$('#pTopics .chip').forEach(c => c.onclick = () => { c.classList.toggle('on'); });
    $('#pAll').onclick = () => $$('#pTopics .chip').forEach(c => c.classList.add('on'));
    $('#pNone').onclick = () => $$('#pTopics .chip').forEach(c => c.classList.remove('on'));
    $('#pGo').onclick = () => {
      const ts = $$('#pTopics .chip.on').map(c => +c.dataset.t);
      if (!ts.length) { alert('Pick at least one topic.'); return; }
      store.set('practiceTopics', ts);
      let pool = window.MCQ.filter(q => ts.includes(q.t) && ($('#pSrc').value === 'all' || q.type !== 'cp'));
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
<p class="muted">Full Cambridge IGCSE Chemistry 0620 question papers (QP) and mark schemes (MS), hosted by bestexamhelp.com. Feb/March papers have one variant (x2). Use them for timed practice once you have finished a topic.</p>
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
