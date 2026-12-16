/* Interactive widgets embedded in the theory pages: <div class="widget" data-widget="name">. */
(function () {
  const W = {};
  const $ = (s, r) => r.querySelector(s);
  const $$ = (s, r) => Array.from(r.querySelectorAll(s));
  const head = (t, sub) => `<div class="w-title">${t}</div>${sub ? `<p class="muted" style="margin:0 0 8px;font-size:.9rem">${sub}</p>` : ''}`;
  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };
  const sub = s => String(s).replace(/(?<=[A-Za-z\)])(\d+)/g, d => [...d].map(c => SUB[c]).join(''));
  const sup = s => [...String(s)].map(c => SUP[c] || c).join('');
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888';
  const visible = el => el.isConnected;

  /* ---------- formula parser (used by Mr calculator etc.) ---------- */
  function parseFormula(f) {
    f = f.replace(/[₀-₉]/g, c => SUB.indexOf(c)).replace(/\s+/g, '');
    const parts = f.split(/[·.*]/);
    const total = {};
    for (let p of parts) {
      let mult = 1; const m = p.match(/^(\d+)(.*)$/); if (m) { mult = +m[1]; p = m[2]; }
      const stack = [{}]; let i = 0;
      while (i < p.length) {
        const c = p[i];
        if (c === '(' || c === '[') { stack.push({}); i++; }
        else if (c === ')' || c === ']') {
          i++; let n = ''; while (/\d/.test(p[i] || '')) n += p[i++];
          const top = stack.pop(); if (!stack.length) throw new Error('Unbalanced brackets');
          for (const k in top) stack[stack.length - 1][k] = (stack[stack.length - 1][k] || 0) + top[k] * (+n || 1);
        } else if (/[A-Z]/.test(c)) {
          let s = c; i++; if (/[a-z]/.test(p[i] || '')) s += p[i++];
          let n = ''; while (/\d/.test(p[i] || '')) n += p[i++];
          if (!window.ELEMENT_BY_SYM[s]) throw new Error(`Unknown element “${s}”`);
          stack[stack.length - 1][s] = (stack[stack.length - 1][s] || 0) + (+n || 1);
        } else throw new Error(`Unexpected “${c}”`);
      }
      if (stack.length !== 1) throw new Error('Unbalanced brackets');
      for (const k in stack[0]) total[k] = (total[k] || 0) + stack[0][k] * mult;
    }
    return total;
  }
  function mr(f) { const c = parseFormula(f); let m = 0; for (const k in c) { const a = window.ELEMENT_BY_SYM[k].ar; if (typeof a !== 'number') throw new Error(`${k} has no Ar on the data sheet`); m += a * c[k]; } return { m: Math.round(m * 100) / 100, c }; }
  window.CPChem = { parseFormula, mr, sub };

  /* ================= TOPIC 1 ================= */
  W.particles = el => {
    el.innerHTML = head('Particle model simulator', 'Change the temperature and watch the particles. Notice how the arrangement and motion change at the melting point (40 units) and boiling point (75 units).') +
      `<div class="w-controls"><label>Temperature <input type="range" min="0" max="100" value="15" id="t"></label><b id="st"></b></div><canvas width="560" height="220"></canvas>`;
    const cv = $('canvas', el), ctx = cv.getContext('2d'), N = 48, R = 8;
    const ps = Array.from({ length: N }, (_, i) => ({ hx: 40 + (i % 12) * 2 * R + R, hy: 220 - R - Math.floor(i / 12) * 2 * R, x: 0, y: 0, vx: 0, vy: 0 }));
    ps.forEach(p => { p.x = p.hx; p.y = p.hy; });
    let T = 15;
    $('#t', el).oninput = e => { T = +e.target.value; };
    (function step() {
      if (!visible(el)) return;
      const state = T < 40 ? 'solid' : T < 75 ? 'liquid' : 'gas';
      $('#st', el).textContent = state.toUpperCase();
      const speed = 0.3 + T / 18;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(p => {
        if (state === 'solid') { p.x = p.hx + (Math.random() - .5) * T / 12; p.y = p.hy + (Math.random() - .5) * T / 12; p.vx = (Math.random() - .5) * speed; p.vy = (Math.random() - .5) * speed; }
        else {
          p.vx += (Math.random() - .5) * .4; p.vy += (Math.random() - .5) * .4 + (state === 'liquid' ? .25 : 0);
          const v = Math.hypot(p.vx, p.vy) || 1; p.vx *= speed / v; p.vy *= speed / v;
          p.x += p.vx; p.y += p.vy;
          const top = state === 'liquid' ? 120 : R;
          if (p.x < R || p.x > cv.width - R) { p.vx *= -1; p.x = Math.max(R, Math.min(cv.width - R, p.x)); }
          if (p.y > cv.height - R) { p.vy = -Math.abs(p.vy); p.y = cv.height - R; }
          if (p.y < top) { p.vy = Math.abs(p.vy); p.y = top; }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, R - 1, 0, 7); ctx.fillStyle = css('--accent'); ctx.fill();
      });
      requestAnimationFrame(step);
    })();
  };

  W['heating-curve'] = el => {
    const seg = [
      ['Solid heating up', 'Particles vibrate faster; temperature rises.'], ['Melting (solid + liquid)', 'Temperature constant: energy is used to overcome forces of attraction between particles.'],
      ['Liquid heating up', 'Particles move faster; temperature rises.'], ['Boiling (liquid + gas)', 'Temperature constant: energy overcomes the remaining attractions so particles separate completely.'],
      ['Gas heating up', 'Particles move faster still; temperature rises.']];
    const pts = [[30, 190], [110, 140], [200, 140], [280, 80], [420, 80], [500, 30]];
    el.innerHTML = head('Heating curve explorer', 'Tap each part of the curve.') +
      `<svg viewBox="0 0 540 220" width="540"><line x1="30" y1="200" x2="530" y2="200" stroke="currentColor"/><line x1="30" y1="200" x2="30" y2="10" stroke="currentColor"/>
<text x="440" y="215" font-size="11" fill="currentColor">time →</text><text x="36" y="20" font-size="11" fill="currentColor">temperature</text>
<text x="0" y="144" font-size="10" fill="currentColor">m.p.</text><text x="0" y="84" font-size="10" fill="currentColor">b.p.</text>
${pts.slice(0, -1).map((p, i) => `<line data-i="${i}" x1="${p[0]}" y1="${p[1]}" x2="${pts[i + 1][0]}" y2="${pts[i + 1][1]}" stroke="${css('--accent')}" stroke-width="10" stroke-linecap="round" style="cursor:pointer"/>`).join('')}</svg><div class="w-out">Click a segment.</div>`;
    $$('line[data-i]', el).forEach(l => l.onclick = () => { $$('line[data-i]', el).forEach(x => x.setAttribute('stroke', css('--accent'))); l.setAttribute('stroke', css('--good')); const s = seg[l.dataset.i]; $('.w-out', el).innerHTML = `<b>${s[0]}</b> – ${s[1]}<br><span class="muted">A cooling curve is the reverse: flat sections are condensing and freezing, where energy is released.</span>`; });
  };

  W.diffusion = el => {
    const gases = { NH3: 17, HCl: 36.5, HBr: 81, CH4: 16, CO2: 44, SO2: 64, H2: 2, O2: 32 };
    el.innerHTML = head('Diffusion race', 'Two gases are released at opposite ends of a 100 cm tube. The lighter gas diffuses faster, so they meet nearer the heavier gas.') +
      `<div class="w-controls"><label>Left <select id="a">${Object.keys(gases).map(g => `<option ${g === 'NH3' ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
<label>Right <select id="b">${Object.keys(gases).map(g => `<option ${g === 'HCl' ? 'selected' : ''}>${g}</option>`).join('')}</select></label><button class="btn small" id="go">Release gases</button></div>
<svg viewBox="0 0 520 70" width="520"><rect x="10" y="20" width="500" height="30" rx="15" fill="none" stroke="currentColor"/><rect id="ra" x="10" y="22" width="0" height="26" fill="${css('--accent')}" opacity=".5"/><rect id="rb" x="510" y="22" width="0" height="26" fill="${css('--bad')}" opacity=".5"/><rect id="ring" x="0" y="18" width="6" height="34" fill="currentColor" opacity="0"/>
<text id="la" x="12" y="66" font-size="11" fill="currentColor"></text><text id="lb" x="508" y="66" font-size="11" text-anchor="end" fill="currentColor"></text></svg><div class="w-out">Choose two gases and release them.</div>`;
    $('#go', el).onclick = () => {
      const A = $('#a', el).value, B = $('#b', el).value, ma = gases[A], mb = gases[B];
      $('#la', el).textContent = `${sub(A)} (Mr ${ma})`; $('#lb', el).textContent = `${sub(B)} (Mr ${mb})`;
      const va = 1 / Math.sqrt(ma), vb = 1 / Math.sqrt(mb), meet = 500 * va / (va + vb);
      let t = 0; $('#ring', el).setAttribute('opacity', 0);
      (function anim() {
        t += 0.02; const k = Math.min(t, 1);
        $('#ra', el).setAttribute('width', meet * k); $('#rb', el).setAttribute('x', 510 - (500 - meet) * k); $('#rb', el).setAttribute('width', (500 - meet) * k);
        if (k < 1) requestAnimationFrame(anim);
        else {
          $('#ring', el).setAttribute('x', 10 + meet - 3); $('#ring', el).setAttribute('opacity', A === 'NH3' && B === 'HCl' || A === 'HCl' && B === 'NH3' ? .9 : .4);
          $('.w-out', el).innerHTML = A === B ? 'Same gas: they meet in the middle.' : `They meet ${Math.round(meet / 5)} cm from the ${sub(A)} end. <b>${sub(ma < mb ? A : B)}</b> has the lower Mr, so it diffuses faster.${(A === 'NH3' && B === 'HCl') || (A === 'HCl' && B === 'NH3') ? ' A white ring of ammonium chloride forms where they meet.' : ''}`;
        }
      })();
    };
  };

  /* ================= TOPIC 2 ================= */
  W.classify = el => {
    const items = [['oxygen', 'e'], ['air', 'm'], ['water', 'c'], ['sea water', 'm'], ['sodium chloride', 'c'], ['copper', 'e'], ['brass', 'm'], ['carbon dioxide', 'c'], ['petroleum', 'm'], ['iron(III) oxide', 'c'], ['helium', 'e'], ['ethanol', 'c']];
    const names = { e: 'Element', c: 'Compound', m: 'Mixture' };
    let i = 0, score = 0;
    el.innerHTML = head('Element, compound or mixture?', 'Sort each substance.') + `<div class="w-out"><b id="it"></b><div class="row" style="margin-top:8px">${Object.entries(names).map(([k, v]) => `<button class="chip" data-k="${k}">${v}</button>`).join('')}</div><div id="fb" style="margin-top:8px"></div></div>`;
    const show = () => { $('#it', el).textContent = i < items.length ? `${i + 1}/${items.length}: ${items[i][0]}` : `Finished: ${score}/${items.length} correct.`; };
    $$('[data-k]', el).forEach(b => b.onclick = () => {
      if (i >= items.length) { i = 0; score = 0; $('#fb', el).textContent = ''; show(); return; }
      const ok = b.dataset.k === items[i][1]; if (ok) score++;
      $('#fb', el).innerHTML = ok ? `<span class="ok">✓ ${items[i][0]} is a ${names[items[i][1]].toLowerCase()}.</span>` : `<span class="no">✗ ${items[i][0]} is a ${names[items[i][1]].toLowerCase()}.</span>`;
      i++; show();
    });
    show();
  };

  W.bohr = el => {
    el.innerHTML = head('Electron shell builder (Z = 1–20)', 'Pick an element. Then add or remove electrons to make its ion.') +
      `<div class="w-controls"><label>Element <select id="e">${window.ELEMENTS.slice(0, 20).map(e => `<option value="${e.z}" ${e.z === 11 ? 'selected' : ''}>${e.z} ${e.sym} – ${e.name}</option>`).join('')}</select></label>
<button class="btn small ghost" id="minus">− electron</button><button class="btn small ghost" id="plus">+ electron</button><button class="btn small ghost" id="ion">Make its usual ion</button></div>
<div class="row" style="align-items:flex-start"><div id="pic"></div><div class="w-out" id="info" style="flex:1;min-width:220px"></div></div>`;
    let z = 11, ne = 11;
    const usual = { 1: 0, 2: 0, 13: -3, 14: 0, 15: 3, 16: 2, 17: 1, 18: 0 };
    function cfg(n) { const s = []; let left = n; for (const cap of [2, 8, 8, 2]) { if (left <= 0) break; s.push(Math.min(cap, left)); left -= cap; } return s; }
    function draw() {
      const e = window.ELEMENTS[z - 1], sh = cfg(ne), charge = z - ne;
      $('#pic', el).innerHTML = window.bohrSVG(sh, 170);
      const A = z === 17 ? 35 : Math.round(e.ar), n = A - z;
      const ch = charge === 0 ? '' : sup((Math.abs(charge) > 1 ? Math.abs(charge) : '') + (charge > 0 ? '+' : '-'));
      $('#info', el).innerHTML = `<b style="font-size:1.3rem">${e.sym}${ch}</b> ${charge ? '(ion)' : '(atom)'}<br>Protons: <b>${z}</b> · Neutrons: <b>${n}</b> (in ${sup(A)}${e.sym}${z === 17 ? '; ³⁷Cl has 20' : ''}) · Electrons: <b>${ne}</b><br>Electronic configuration: <b>${sh.join(',') || '0'}</b><br>
${charge === 0 ? `${z === 1 ? 'Hydrogen is not placed in a group' : 'Group ' + e.groupLabel.replace('Group ', '')} (outer electrons = ${sh[sh.length - 1]}${e.group === 18 ? ', full outer shell' : ''}), Period ${e.realPeriod} (${sh.length} shell${sh.length > 1 ? 's' : ''}).` : (sh[sh.length - 1] === 8 || (sh.length === 1 && sh[0] === 2) ? '<span class="ok">Full outer shell – a stable noble gas configuration.</span>' : 'Not a noble gas configuration.')}`;
    }
    $('#e', el).onchange = e => { z = +e.target.value; ne = z; draw(); };
    $('#plus', el).onclick = () => { if (ne < 20) { ne++; draw(); } };
    $('#minus', el).onclick = () => { if (ne > 0) { ne--; draw(); } };
    $('#ion', el).onclick = () => { const e = window.ELEMENTS[z - 1]; const g = e.group === 1 ? 1 : e.group === 2 ? 2 : (usual[e.group] ?? 0); ne = z - (e.group === 1 || e.group === 2 ? g : e.group === 13 ? 3 : -g); if (e.group === 13 && z === 5) ne = z; draw(); };
    draw();
  };

  W['isotope-calc'] = el => {
    el.innerHTML = head('Relative atomic mass calculator', 'Enter the mass and percentage abundance of each isotope.') +
      `<div id="rows"></div><div class="w-controls"><button class="btn small ghost" id="add">+ isotope</button><button class="btn small ghost" id="cl">Example: chlorine</button><button class="btn small ghost" id="cu">Example: copper</button></div><div class="w-out" id="out"></div>`;
    const rows = $('#rows', el);
    function row(m = '', a = '') { const d = document.createElement('div'); d.className = 'w-controls'; d.innerHTML = `<label>mass <input type="number" step="any" value="${m}" style="width:90px"></label><label>abundance % <input type="number" step="any" value="${a}" style="width:90px"></label>`; rows.appendChild(d); $$('input', d).forEach(i => i.oninput = calc); }
    function calc() {
      const v = $$('.w-controls', rows).map(r => $$('input', r).map(i => parseFloat(i.value))).filter(([m, a]) => !isNaN(m) && !isNaN(a));
      const tot = v.reduce((s, [, a]) => s + a, 0);
      if (!v.length) { $('#out', el).textContent = 'Enter at least one isotope.'; return; }
      const ar = v.reduce((s, [m, a]) => s + m * a, 0) / tot;
      $('#out', el).innerHTML = `Ar = (${v.map(([m, a]) => `${m} × ${a}`).join(' + ')}) ÷ ${tot} = <b>${ar.toFixed(2)}</b>${Math.abs(tot - 100) > .01 ? ` <span class="no">(abundances add up to ${tot}%, not 100%)</span>` : ''}`;
    }
    const ex = list => { rows.innerHTML = ''; list.forEach(([m, a]) => row(m, a)); calc(); };
    $('#add', el).onclick = () => row(); $('#cl', el).onclick = () => ex([[35, 75], [37, 25]]); $('#cu', el).onclick = () => ex([[63, 69], [65, 31]]);
    ex([[35, 75], [37, 25]]);
  };

  W.ionic = el => {
    const metals = { Li: 1, Na: 1, K: 1, Mg: 2, Ca: 2, Al: 3 }, nonm = { F: 1, Cl: 1, O: 2, S: 2, N: 3 };
    const nm = { F: 'fluoride', Cl: 'chloride', O: 'oxide', S: 'sulfide', N: 'nitride' };
    el.innerHTML = head('Ionic bond builder', 'Choose a metal and a non-metal to see how electrons are transferred.') +
      `<div class="w-controls"><label>Metal <select id="m">${Object.keys(metals).map(k => `<option>${k}</option>`).join('')}</select></label><label>Non-metal <select id="n">${Object.keys(nonm).map(k => `<option ${k === 'Cl' ? 'selected' : ''}>${k}</option>`).join('')}</select></label></div><div class="w-out" id="o"></div>`;
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    function upd() {
      const M = $('#m', el).value, N = $('#n', el).value, a = metals[M], b = nonm[N], l = a * b / gcd(a, b), nm_ = l / a, nn = l / b;
      const em = window.ELEMENT_BY_SYM[M], en = window.ELEMENT_BY_SYM[N];
      const cf = z => { const s = []; let x = z; for (const c of [2, 8, 8, 2]) { if (x <= 0) break; s.push(Math.min(c, x)); x -= c; } return s.join(','); };
      const f = `${M}${nm_ > 1 ? nm_ : ''}${N}${nn > 1 ? nn : ''}`;
      $('#o', el).innerHTML = `<b>${em.name} ${nm[N]}: ${sub(f)}</b><br>
${M} atom (${cf(em.z)}) loses ${a} electron${a > 1 ? 's' : ''} → ${M}${sup((a > 1 ? a : '') + '+')} (${cf(em.z - a)})<br>
${N} atom (${cf(en.z)}) gains ${b} electron${b > 1 ? 's' : ''} → ${N}${sup((b > 1 ? b : '') + '-')} (${cf(en.z + b)})<br>
Ratio ${nm_} : ${nn} so that total charge = ${nm_}(+${a}) + ${nn}(−${b}) = 0. ${l} electron${l > 1 ? 's' : ''} transferred in total.<br>
<span class="muted">In a dot-and-cross diagram, draw the metal's electrons as crosses and the non-metal's as dots, with each ion in square brackets and its charge outside.</span>`;
    }
    $$('select', el).forEach(s => s.onchange = upd); upd();
  };

  W.covalent = el => {
    const M = {
      H2: ['H–H', '1 single bond (1 shared pair). Each H now has 2 electrons, like He.'],
      Cl2: [' ••     ••\n•Cl – Cl•\n ••     ••', '1 shared pair; each Cl has 3 lone pairs. Each Cl now has 8 outer electrons.'],
      H2O: ['  ••\nH–O–H\n  ••', '2 O–H bonds; O has 2 lone pairs.'],
      CH4: ['    H\n    |\nH – C – H\n    |\n    H', '4 C–H bonds; all 4 outer electrons of carbon are used.'],
      NH3: ['   ••\nH – N – H\n    |\n    H', '3 N–H bonds; N has 1 lone pair.'],
      HCl: ['     ••\nH – Cl•\n     ••', '1 shared pair; Cl has 3 lone pairs.'],
      CH3OH: ['    H\n    |       ••\nH – C – O – H\n    |       ••\n    H', 'Extended: 3 C–H, 1 C–O, 1 O–H; O has 2 lone pairs.'],
      C2H4: ['H       H\n \\     /\n  C = C\n /     \\\nH       H', 'Extended: a C=C double bond (2 shared pairs) + 4 C–H.'],
      O2: ['••     ••\n O = O\n••     ••', 'Extended: double bond (2 shared pairs); each O has 2 lone pairs.'],
      CO2: ['••          ••\n O = C = O\n••          ••', 'Extended: two C=O double bonds; each O has 2 lone pairs.'],
      N2: [':N ≡ N:', 'Extended: triple bond (3 shared pairs); each N has 1 lone pair.']
    };
    el.innerHTML = head('Covalent molecule viewer', 'Pick a molecule to see its bonds and lone pairs (•• = lone pair). Use this to check your dot-and-cross diagrams.') +
      `<div class="row">${Object.keys(M).map(k => `<button class="chip" data-k="${k}">${sub(k)}</button>`).join('')}</div><pre class="art" id="art"></pre><div class="w-out" id="o"></div>`;
    $$('[data-k]', el).forEach(b => b.onclick = () => { $$('[data-k]', el).forEach(x => x.classList.toggle('on', x === b)); $('#art', el).textContent = M[b.dataset.k][0]; $('#o', el).textContent = M[b.dataset.k][1]; });
    $$('[data-k]', el)[0].click();
  };

  /* ================= TOPIC 3 ================= */
  W['formula-builder'] = el => {
    const cat = { 'sodium': ['Na', 1], 'potassium': ['K', 1], 'ammonium': ['NH4', 1], 'silver': ['Ag', 1], 'magnesium': ['Mg', 2], 'calcium': ['Ca', 2], 'copper(II)': ['Cu', 2], 'zinc': ['Zn', 2], 'iron(II)': ['Fe', 2], 'lead(II)': ['Pb', 2], 'barium': ['Ba', 2], 'aluminium': ['Al', 3], 'iron(III)': ['Fe', 3], 'chromium(III)': ['Cr', 3] };
    const an = { 'chloride': ['Cl', 1], 'bromide': ['Br', 1], 'iodide': ['I', 1], 'hydroxide': ['OH', 1], 'nitrate': ['NO3', 1], 'oxide': ['O', 2], 'sulfate': ['SO4', 2], 'carbonate': ['CO3', 2], 'sulfite': ['SO3', 2], 'sulfide': ['S', 2] };
    el.innerHTML = head('Ionic formula builder', 'Charges must balance. Brackets go round polyatomic ions when there is more than one.') +
      `<div class="w-controls"><label>Cation <select id="c">${Object.keys(cat).map(k => `<option>${k}</option>`).join('')}</select></label><label>Anion <select id="a">${Object.keys(an).map(k => `<option>${k}</option>`).join('')}</select></label></div><div class="w-out" id="o"></div>`;
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const grp = (s, n) => n === 1 ? s : (s.length > 2 || /[A-Z].*[A-Z]/.test(s) && s !== 'Cl' ? `(${s})${n}` : `${s}${n}`);
    function upd() {
      const cn = $('#c', el).value, anN = $('#a', el).value, C = cat[cn], A = an[anN];
      const NO = { ammonium: ['oxide', 'hydroxide', 'sulfide'], aluminium: ['carbonate', 'sulfite', 'sulfide'], 'iron(III)': ['carbonate', 'sulfite', 'sulfide'], 'chromium(III)': ['carbonate', 'sulfite', 'sulfide'] };
      if ((NO[cn] || []).includes(anN)) { $('#o', el).innerHTML = `<b>${cn} ${anN}</b> does not exist as a simple stable compound (not required by the syllabus). Try another pair.`; return; }
      const l = C[1] * A[1] / gcd(C[1], A[1]), nc = l / C[1], na = l / A[1];
      const f = grp(C[0], nc) + grp(A[0], na);
      let m; try { m = mr(f).m; } catch { m = '?'; }
      $('#o', el).innerHTML = `<b>${$('#c', el).value} ${$('#a', el).value}</b> = <b style="font-size:1.2rem">${sub(f)}</b><br>Ions: ${sub(C[0])}${sup((C[1] > 1 ? C[1] : '') + '+')} × ${nc} and ${sub(A[0])}${sup((A[1] > 1 ? A[1] : '') + '-')} × ${na} → total charge 0. &nbsp;Mr = ${m}`;
    }
    $$('select', el).forEach(s => s.onchange = upd); upd();
  };

  W['mr-calc'] = el => {
    el.innerHTML = head('Mr and % composition calculator', 'Type any formula, e.g. H2SO4, Ca(OH)2, CuSO4.5H2O, (NH4)2SO4.') +
      `<div class="w-controls"><input id="f" value="CaCO3" style="width:220px" aria-label="formula"></div><div class="w-out" id="o"></div>`;
    function upd() {
      try {
        const { m, c } = mr($('#f', el).value);
        $('#o', el).innerHTML = `<b>Mr = ${Object.entries(c).map(([k, n]) => `${n > 1 ? n + ' × ' : ''}${window.ELEMENT_BY_SYM[k].ar}`).join(' + ')} = ${m}</b>
<table class="data"><thead><tr><th>Element</th><th>Atoms</th><th>Mass</th><th>% by mass</th></tr></thead><tbody>${Object.entries(c).map(([k, n]) => { const a = window.ELEMENT_BY_SYM[k].ar * n; return `<tr><td>${k}</td><td>${n}</td><td>${Math.round(a * 100) / 100}</td><td>${(100 * a / m).toFixed(1)}%</td></tr>`; }).join('')}</tbody></table>`;
      } catch (e) { $('#o', el).innerHTML = `<span class="no">${e.message}</span>`; }
    }
    $('#f', el).oninput = upd; upd();
  };

  W['mole-calc'] = el => {
    el.innerHTML = head('Mole converter', 'Enter a formula and one quantity. Everything else is calculated, with the working.') +
      `<div class="w-controls"><label>Formula <input id="f" value="CO2" style="width:110px"></label><label>Known <select id="k"><option value="mass">mass (g)</option><option value="mol">moles (mol)</option><option value="vol">gas volume at r.t.p. (dm³)</option><option value="part">number of particles</option><option value="conc">solution: conc. (mol/dm³) and volume (cm³)</option></select></label>
<label>Value <input id="v" value="11" style="width:110px"></label><label id="vl2" class="hidden">Volume (cm³) <input id="v2" value="25.0" style="width:90px"></label></div><div class="w-out" id="o"></div>`;
    function upd() {
      $('#vl2', el).classList.toggle('hidden', $('#k', el).value !== 'conc');
      try {
        const { m } = mr($('#f', el).value), v = parseFloat($('#v', el).value), k = $('#k', el).value;
        if (isNaN(v)) throw new Error('Enter a number');
        let n, w;
        if (k === 'mass') { n = v / m; w = `n = mass ÷ Mr = ${v} ÷ ${m}`; }
        if (k === 'mol') { n = v; w = 'given'; }
        if (k === 'vol') { n = v / 24; w = `n = volume ÷ 24 = ${v} ÷ 24`; }
        if (k === 'part') { n = v / 6.02e23; w = `n = particles ÷ 6.02 × 10²³`; }
        if (k === 'conc') { const vol = parseFloat($('#v2', el).value); n = v * vol / 1000; w = `n = c × V = ${v} × ${vol}/1000`; }
        const f = x => x === 0 ? '0' : Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3 ? x.toExponential(3).replace(/e\+?(-?\d+)/, (_, e) => ' × 10' + sup(e)) : +x.toPrecision(4);
        $('#o', el).innerHTML = `Mr = ${m}. ${w} = <b>${f(n)} mol</b><br>Mass = ${f(n)} × ${m} = <b>${f(n * m)} g</b><br>Gas volume at r.t.p. (only if the substance is a gas) = ${f(n)} × 24 = <b>${f(n * 24)} dm³</b> (${f(n * 24000)} cm³)<br>Particles = ${f(n)} × 6.02 × 10²³ = <b>${f(n * 6.02e23)}</b>`;
      } catch (e) { $('#o', el).innerHTML = `<span class="no">${e.message}</span>`; }
    }
    $$('input,select', el).forEach(i => i.oninput = i.onchange = upd); upd();
  };

  W.empirical = el => {
    el.innerHTML = head('Empirical formula solver', 'Enter elements with masses or percentages. Add Mr to get the molecular formula.') +
      `<div id="rows"></div><div class="w-controls"><button class="btn small ghost" id="add">+ element</button><label>Mr (optional) <input id="mr" style="width:80px"></label><button class="btn small" id="go">Solve</button></div><div class="w-out" id="o"></div>`;
    const rows = $('#rows', el);
    const row = (s = '', v = '') => { const d = document.createElement('div'); d.className = 'w-controls'; d.innerHTML = `<label>Element <input value="${s}" style="width:60px"></label><label>mass or % <input value="${v}" style="width:90px"></label>`; rows.appendChild(d); };
    row('C', '85.7'); row('H', '14.3'); $('#mr', el).value = '56';
    $('#add', el).onclick = () => row();
    $('#go', el).onclick = () => {
      try {
        const d = $$('.w-controls', rows).map(r => $$('input', r).map(i => i.value.trim())).filter(([s, v]) => s && v);
        const mol = d.map(([s, v]) => { const e = window.ELEMENT_BY_SYM[s]; if (!e) throw new Error(`Unknown element ${s}`); return [s, parseFloat(v) / e.ar]; });
        const min = Math.min(...mol.map(x => x[1]));
        let r = mol.map(([s, n]) => [s, n / min]), mult = 1;
        for (const k of [1, 2, 3, 4, 5, 6]) { if (r.every(([, x]) => Math.abs(x * k - Math.round(x * k)) < 0.1)) { mult = k; break; } }
        const ints = r.map(([s, x]) => [s, Math.round(x * mult)]);
        const ef = ints.map(([s, n]) => s + (n > 1 ? n : '')).join('');
        let out = `<table class="data"><thead><tr><th></th>${mol.map(([s]) => `<th>${s}</th>`).join('')}</tr></thead><tbody>
<tr><th>÷ Ar</th>${mol.map(([, n]) => `<td>${n.toFixed(3)}</td>`).join('')}</tr><tr><th>÷ smallest</th>${r.map(([, x]) => `<td>${x.toFixed(2)}</td>`).join('')}</tr>${mult > 1 ? `<tr><th>× ${mult}</th>${ints.map(([, n]) => `<td>${n}</td>`).join('')}</tr>` : ''}</tbody></table>Empirical formula: <b>${sub(ef)}</b>`;
        const M = parseFloat($('#mr', el).value);
        if (!isNaN(M)) { const em = mr(ef).m, k = Math.round(M / em); out += `<br>Empirical Mr = ${em}; ${M} ÷ ${em} = ${k} → molecular formula <b>${sub(ints.map(([s, n]) => s + (n * k > 1 ? n * k : '')).join(''))}</b>`; }
        $('#o', el).innerHTML = out;
      } catch (e) { $('#o', el).innerHTML = `<span class="no">${e.message}</span>`; }
    };
    $('#go', el).click();
  };

  /* ================= TOPIC 4 ================= */
  W.electrolysis = el => {
    const E = {
      'molten lead(II) bromide': { inert: ['lead', 'Pb²⁺ + 2e⁻ → Pb', 'bromine', '2Br⁻ → Br₂ + 2e⁻', 'Silvery-grey lead forms at the cathode; red-brown bromine vapour at the anode.'] },
      'molten sodium chloride': { inert: ['sodium', 'Na⁺ + e⁻ → Na', 'chlorine', '2Cl⁻ → Cl₂ + 2e⁻', 'Binary molten compound: metal at cathode, non-metal at anode.'] },
      'molten aluminium oxide (in cryolite)': { inert: ['aluminium', 'Al³⁺ + 3e⁻ → Al', 'oxygen (reacts with carbon anode → CO₂)', '2O²⁻ → O₂ + 4e⁻', 'Industrial extraction of aluminium.'] },
      'concentrated aqueous sodium chloride': { inert: ['hydrogen', '2H⁺ + 2e⁻ → H₂', 'chlorine', '2Cl⁻ → Cl₂ + 2e⁻', 'Bubbles at both electrodes; pale yellow-green gas at the anode. Sodium hydroxide remains in solution.'] },
      'dilute aqueous sodium chloride': { inert: ['hydrogen', '2H⁺ + 2e⁻ → H₂', 'oxygen', '4OH⁻ → O₂ + 2H₂O + 4e⁻', 'Dilute halide: oxygen at the anode instead of chlorine.'] },
      'concentrated hydrochloric acid': { inert: ['hydrogen', '2H⁺ + 2e⁻ → H₂', 'chlorine', '2Cl⁻ → Cl₂ + 2e⁻', 'Bubbles at both electrodes.'] },
      'dilute sulfuric acid': { inert: ['hydrogen', '2H⁺ + 2e⁻ → H₂', 'oxygen', '4OH⁻ → O₂ + 2H₂O + 4e⁻', 'Bubbles at both electrodes; twice as much gas (by volume) at the cathode.'] },
      'concentrated aqueous potassium bromide': { inert: ['hydrogen', '2H⁺ + 2e⁻ → H₂', 'bromine', '2Br⁻ → Br₂ + 2e⁻', 'Solution turns orange-brown near the anode.'] },
      'aqueous copper(II) sulfate': {
        inert: ['copper', 'Cu²⁺ + 2e⁻ → Cu', 'oxygen', '4OH⁻ → O₂ + 2H₂O + 4e⁻', 'Pink-brown copper coats the cathode; bubbles at the anode; blue colour fades.'],
        copper: ['copper', 'Cu²⁺ + 2e⁻ → Cu', 'copper dissolves (Cu²⁺ ions)', 'Cu → Cu²⁺ + 2e⁻', 'Cathode gains mass, anode loses mass; blue colour stays the same. (Used to purify copper.)']
      },
      'aqueous copper(II) chloride (concentrated)': { inert: ['copper', 'Cu²⁺ + 2e⁻ → Cu', 'chlorine', '2Cl⁻ → Cl₂ + 2e⁻', 'Copper is less reactive than hydrogen, so copper forms at the cathode.'] }
    };
    el.innerHTML = head('Electrolysis predictor', 'Choose an electrolyte and electrodes to see the products, half-equations and observations.') +
      `<div class="w-controls"><label>Electrolyte <select id="e">${Object.keys(E).map(k => `<option>${k}</option>`).join('')}</select></label><label>Electrodes <select id="d"><option value="inert">inert (carbon/platinum)</option><option value="copper">copper</option></select></label></div>
<svg viewBox="0 0 420 170" width="420"><rect x="80" y="60" width="260" height="100" rx="8" fill="${css('--accent')}" opacity=".12" stroke="currentColor"/><rect x="130" y="30" width="16" height="110" fill="#666"/><rect x="274" y="30" width="16" height="110" fill="#666"/>
<line x1="138" y1="30" x2="138" y2="10" stroke="currentColor"/><line x1="282" y1="30" x2="282" y2="10" stroke="currentColor"/><line x1="138" y1="10" x2="190" y2="10" stroke="currentColor"/><line x1="230" y1="10" x2="282" y2="10" stroke="currentColor"/>
<line x1="195" y1="2" x2="195" y2="18" stroke="currentColor" stroke-width="2"/><line x1="205" y1="6" x2="205" y2="14" stroke="currentColor" stroke-width="4"/>
<text x="100" y="52" font-size="12" fill="currentColor">cathode (−)</text><text x="262" y="52" font-size="12" fill="currentColor">anode (+)</text>
<text id="cp" x="138" y="158" font-size="11" text-anchor="middle" fill="${css('--good')}"></text><text id="ap" x="282" y="158" font-size="11" text-anchor="middle" fill="${css('--bad')}"></text></svg>
<div class="w-out" id="o"></div>`;
    function upd() {
      const e = E[$('#e', el).value]; let d = $('#d', el).value;
      $('#d', el).querySelector('[value=copper]').disabled = !e.copper; if (!e[d]) { d = 'inert'; $('#d', el).value = 'inert'; }
      const [c, ch, a, ah, obs] = e[d];
      $('#cp', el).textContent = c.split(' (')[0]; $('#ap', el).textContent = a.split(' (')[0];
      $('#o', el).innerHTML = `<b>Cathode (reduction):</b> ${c} &nbsp; <span class="eq">${ch}</span><br><b>Anode (oxidation):</b> ${a} &nbsp; <span class="eq">${ah}</span><br>${obs}`;
    }
    $$('select', el).forEach(s => s.onchange = upd); upd();
  };

  /* ================= TOPIC 5 ================= */
  W['energy-profile'] = el => {
    el.innerHTML = head('Reaction pathway diagram', 'Switch between exothermic and endothermic and add a catalyst.') +
      `<div class="w-controls"><button class="chip on" data-t="exo">Exothermic</button><button class="chip" data-t="endo">Endothermic</button><label><input type="checkbox" id="cat"> Add catalyst</label></div><div id="svg"></div><div class="w-out" id="o"></div>`;
    let type = 'exo';
    function draw() {
      const cat = $('#cat', el).checked, r = type === 'exo' ? 120 : 170, p = type === 'exo' ? 190 : 90, top = 40, ct = 90;
      const path = (t) => `M40 ${r} L120 ${r} C 170 ${r}, 180 ${t}, 220 ${t} C 260 ${t}, 270 ${p}, 320 ${p} L 420 ${p}`;
      $('#svg', el).innerHTML = `<svg viewBox="0 0 460 230" width="460"><line x1="30" y1="215" x2="450" y2="215" stroke="currentColor"/><line x1="30" y1="215" x2="30" y2="15" stroke="currentColor"/>
<text x="34" y="14" font-size="11" fill="currentColor">energy</text><text x="330" y="228" font-size="11" fill="currentColor">progress of reaction</text>
<path d="${path(top)}" fill="none" stroke="${css('--accent')}" stroke-width="3"/>${cat ? `<path d="${path(ct)}" fill="none" stroke="${css('--good')}" stroke-width="3" stroke-dasharray="6 4"/>` : ''}
<text x="50" y="${r - 6}" font-size="12" fill="currentColor">reactants</text><text x="350" y="${p - 6}" font-size="12" fill="currentColor">products</text>
<line x1="210" y1="${r}" x2="210" y2="${top + 3}" stroke="${css('--bad')}" marker-end="url(#ar)"/><text x="160" y="${(r + top) / 2}" font-size="12" fill="${css('--bad')}">Ea</text>
${cat ? `<line x1="232" y1="${r}" x2="232" y2="${ct + 3}" stroke="${css('--good')}"/><text x="238" y="${(r + ct) / 2 + 10}" font-size="11" fill="${css('--good')}">Ea (catalyst)</text>` : ''}
<line x1="430" y1="${r}" x2="430" y2="${p}" stroke="${css('--supp')}" stroke-width="2"/><line x1="320" y1="${r}" x2="440" y2="${r}" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/><text x="390" y="${(r + p) / 2}" font-size="12" fill="${css('--supp')}">ΔH</text>
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="${css('--bad')}"/></marker></defs></svg>`;
      $('#o', el).innerHTML = type === 'exo' ? 'Products are <b>lower</b> in energy than reactants: energy is released to the surroundings, temperature rises, <b>ΔH is negative</b>.' : 'Products are <b>higher</b> in energy than reactants: energy is taken in from the surroundings, temperature falls, <b>ΔH is positive</b>.';
      if (cat) $('#o', el).innerHTML += ' The catalyst gives a pathway with a <b>lower activation energy</b>; ΔH is unchanged.';
    }
    $$('[data-t]', el).forEach(b => b.onclick = () => { type = b.dataset.t; $$('[data-t]', el).forEach(x => x.classList.toggle('on', x === b)); draw(); });
    $('#cat', el).onchange = draw; draw();
  };

  W['bond-energy'] = el => {
    const BE = { 'C–H': 412, 'C–C': 348, 'C=C': 612, 'O=O': 496, 'C=O': 743, 'O–H': 463, 'H–H': 436, 'Cl–Cl': 242, 'H–Cl': 431, 'N≡N': 944, 'N–H': 388, 'C–O': 360, 'Br–Br': 193, 'C–Br': 276, 'C–Cl': 338 };
    const R = {
      'CH₄ + 2O₂ → CO₂ + 2H₂O': [{ 'C–H': 4, 'O=O': 2 }, { 'C=O': 2, 'O–H': 4 }],
      'H₂ + Cl₂ → 2HCl': [{ 'H–H': 1, 'Cl–Cl': 1 }, { 'H–Cl': 2 }],
      'N₂ + 3H₂ → 2NH₃': [{ 'N≡N': 1, 'H–H': 3 }, { 'N–H': 6 }],
      'C₂H₄ + H₂ → C₂H₆': [{ 'C=C': 1, 'C–H': 4, 'H–H': 1 }, { 'C–C': 1, 'C–H': 6 }],
      'C₂H₄ + Br₂ → C₂H₄Br₂': [{ 'C=C': 1, 'C–H': 4, 'Br–Br': 1 }, { 'C–C': 1, 'C–H': 4, 'C–Br': 2 }],
      '2H₂ + O₂ → 2H₂O': [{ 'H–H': 2, 'O=O': 1 }, { 'O–H': 4 }]
    };
    el.innerHTML = head('Bond energy calculator', 'Pick a reaction, try the calculation yourself, then check. (Typical average bond energies in kJ/mol; exam questions give their own values.)') +
      `<div class="w-controls"><select id="r">${Object.keys(R).map(k => `<option>${k}</option>`).join('')}</select><label>Your ΔH <input id="g" style="width:90px"> kJ/mol</label><button class="btn small" id="c">Check</button></div><div class="w-out" id="o"></div>`;
    const calc = () => { const [b, m] = R[$('#r', el).value]; const sb = Object.entries(b).reduce((s, [k, n]) => s + BE[k] * n, 0), sm = Object.entries(m).reduce((s, [k, n]) => s + BE[k] * n, 0); return { b, m, sb, sm, dh: sb - sm }; };
    function show(full) {
      const { b, m, sb, sm, dh } = calc();
      $('#o', el).innerHTML = `Bonds broken (endothermic): ${Object.entries(b).map(([k, n]) => `${n} × ${k} (${BE[k]})`).join(' + ')}${full ? ` = <b>+${sb}</b>` : ''}<br>Bonds made (exothermic): ${Object.entries(m).map(([k, n]) => `${n} × ${k} (${BE[k]})`).join(' + ')}${full ? ` = <b>−${sm}</b>` : ''}` +
        (full ? `<br>ΔH = ${sb} − ${sm} = <b>${dh > 0 ? '+' : ''}${dh} kJ/mol</b> → ${dh < 0 ? 'exothermic' : 'endothermic'}` : '');
    }
    $('#r', el).onchange = () => { $('#g', el).value = ''; show(false); };
    $('#c', el).onclick = () => { const g = parseFloat($('#g', el).value), { dh } = calc(); show(true); $('#o', el).innerHTML = (isNaN(g) ? '' : Math.abs(g - dh) < 1 ? '<span class="ok">✓ Correct!</span><br>' : '<span class="no">✗ Check your working.</span><br>') + $('#o', el).innerHTML; };
    show(false);
  };

  /* ================= TOPIC 6 ================= */
  W['rate-sim'] = el => {
    el.innerHTML = head('Rate of reaction lab', 'Marble chips + hydrochloric acid → CO₂ collected in a gas syringe. Acid is in excess. Change one variable and compare with the standard run (grey).') +
      `<div class="w-controls"><label>Temperature <input type="range" id="T" min="20" max="60" value="20" step="10"><span id="Tv"></span></label>
<label>Acid conc. <select id="c"><option value="1">1.0 mol/dm³</option><option value="2">2.0 mol/dm³</option><option value="0.5">0.5 mol/dm³</option></select></label>
<label>Marble <select id="s"><option value="1">large chips</option><option value="2.5">small chips</option><option value="5">powder</option></select></label>
<label>Mass of marble <select id="m"><option value="1">1.0 g</option><option value="0.5">0.5 g</option><option value="2">2.0 g</option></select></label></div><div id="g"></div><div class="w-out" id="o"></div>`;
    function curve(k, max) { const pts = []; for (let t = 0; t <= 300; t += 5) pts.push([t, max * (1 - Math.exp(-k * t))]); return pts; }
    function draw() {
      const T = +$('#T', el).value, c = +$('#c', el).value, s = +$('#s', el).value, m = +$('#m', el).value;
      $('#Tv', el).textContent = ` ${T} °C`;
      const k = 0.012 * Math.pow(2, (T - 20) / 10) * c * s, max = 240 * m;
      const P = (pts, col, w, dash) => `<polyline fill="none" stroke="${col}" stroke-width="${w}" ${dash ? 'stroke-dasharray="5 4"' : ''} points="${pts.map(([t, v]) => `${40 + t * 1.3},${210 - v * 0.38}`).join(' ')}"/>`;
      $('#g', el).innerHTML = `<svg viewBox="0 0 450 240" width="450"><line x1="40" y1="210" x2="440" y2="210" stroke="currentColor"/><line x1="40" y1="210" x2="40" y2="10" stroke="currentColor"/>
<text x="300" y="232" font-size="11" fill="currentColor">time / s (0–300)</text><text x="44" y="12" font-size="11" fill="currentColor">volume of CO₂ / cm³</text>
${[0, 120, 240, 360, 480].map(v => `<text x="36" y="${214 - v * .38}" font-size="9" text-anchor="end" fill="currentColor">${v}</text>`).join('')}
${P(curve(0.012, 240), css('--muted'), 2, true)}${P(curve(k, max), css('--accent'), 3)}</svg>`;
      const ch = [];
      if (T > 20) ch.push('higher temperature: particles have more kinetic energy, collide more often and more collisions have energy ≥ Ea');
      if (c !== 1) ch.push(c > 1 ? 'higher concentration: more acid particles per unit volume → more frequent collisions' : 'lower concentration: fewer particles per unit volume → less frequent collisions');
      if (s > 1) ch.push('larger surface area: more particles exposed → more frequent collisions');
      if (m !== 1) ch.push(`${m > 1 ? 'more' : 'less'} marble (the limiting reactant): the final volume ${m > 1 ? 'increases' : 'decreases'}`);
      $('#o', el).innerHTML = (ch.length ? '<ul style="margin:0">' + ch.map(x => `<li>${x}</li>`).join('') + '</ul>' : 'Standard conditions.') +
        `<span class="muted">Initial rate ≈ ${Math.round(k * max)} cm³/s. Steeper start = faster rate. The curve levels off when the marble is used up.</span>`;
    }
    $$('input,select', el).forEach(i => i.oninput = i.onchange = draw); draw();
  };

  W.equilibrium = el => {
    const R = {
      'Haber: N₂ + 3H₂ ⇌ 2NH₃ (forward exothermic)': { exo: true, l: 4, r: 2 },
      'Contact: 2SO₂ + O₂ ⇌ 2SO₃ (forward exothermic)': { exo: true, l: 3, r: 2 },
      'N₂O₄ (colourless) ⇌ 2NO₂ (brown) (forward endothermic)': { exo: false, l: 1, r: 2, col: ['paler', 'darker brown'] },
      'H₂ + I₂ ⇌ 2HI (forward endothermic)': { exo: false, l: 2, r: 2 }
    };
    const C = { tu: 'Increase temperature', td: 'Decrease temperature', pu: 'Increase pressure', pd: 'Decrease pressure', cu: 'Add more reactant', cr: 'Remove product', k: 'Add a catalyst' };
    el.innerHTML = head('Le Chatelier predictor', 'Choose a reversible reaction and a change. Predict first, then check.') +
      `<div class="w-controls"><select id="r">${Object.keys(R).map(k => `<option>${k}</option>`).join('')}</select></div><div class="row">${Object.entries(C).map(([k, v]) => `<button class="chip" data-c="${k}">${v}</button>`).join('')}</div><div class="w-out" id="o">Pick a change.</div>`;
    $$('[data-c]', el).forEach(b => b.onclick = () => {
      const r = R[$('#r', el).value], c = b.dataset.c; let dir, why;
      if (c === 'tu' || c === 'td') { const up = c === 'tu'; dir = (up !== r.exo) ? 'right' : 'left'; why = `${up ? 'Increasing' : 'Decreasing'} temperature favours the ${up ? 'endothermic' : 'exothermic'} direction, which is the ${up !== r.exo ? 'forward' : 'reverse'} reaction.`; }
      if (c === 'pu' || c === 'pd') { const up = c === 'pu'; if (r.l === r.r) { dir = 'none'; why = `Equal moles of gas on each side (${r.l} and ${r.r}), so pressure does not change the position.`; } else { const fewer = r.l < r.r ? 'left' : 'right'; dir = up ? fewer : (fewer === 'left' ? 'right' : 'left'); why = `${r.l} mol of gas on the left, ${r.r} on the right. ${up ? 'Higher pressure favours the side with fewer' : 'Lower pressure favours the side with more'} moles of gas.`; } }
      if (c === 'cu') { dir = 'right'; why = 'The equilibrium shifts to use up the added reactant.'; }
      if (c === 'cr') { dir = 'right'; why = 'The equilibrium shifts to replace the product that was removed.'; }
      if (c === 'k') { dir = 'none'; why = 'A catalyst speeds up the forward and reverse reactions equally. Equilibrium is reached faster but its position does not change.'; }
      const yieldTxt = dir === 'right' ? 'Yield of product <b>increases</b>.' : dir === 'left' ? 'Yield of product <b>decreases</b>.' : 'Yield is <b>unchanged</b>.';
      const col = r.col && dir !== 'none' ? ` The mixture becomes ${dir === 'right' ? r.col[1] : r.col[0]}.` : '';
      $('#o', el).innerHTML = `<b>Position of equilibrium: ${dir === 'none' ? 'no change' : 'moves to the ' + dir.toUpperCase()}</b>. ${why} ${yieldTxt}${col}`;
    });
  };

  W.oxnum = el => {
    const S = [['Fe₂O₃', 'Fe', '+3', '2x + 3(−2) = 0 → x = +3'], ['SO₂', 'S', '+4', 'x + 2(−2) = 0'], ['H₂SO₄', 'S', '+6', '2(+1) + x + 4(−2) = 0'], ['KMnO₄', 'Mn', '+7', '+1 + x + 4(−2) = 0'], ['Cr₂O₇²⁻', 'Cr', '+6', '2x + 7(−2) = −2'],
      ['NO₃⁻', 'N', '+5', 'x + 3(−2) = −1'], ['NH₄⁺', 'N', '−3', 'x + 4(+1) = +1'], ['Cl₂', 'Cl', '0', 'uncombined element'], ['CuO', 'Cu', '+2', 'x + (−2) = 0'], ['SO₄²⁻', 'S', '+6', 'x + 4(−2) = −2'], ['Fe²⁺', 'Fe', '+2', 'monatomic ion = its charge'], ['CO₂', 'C', '+4', 'x + 2(−2) = 0']];
    let i = 0;
    el.innerHTML = head('Oxidation number trainer', 'Rules: element = 0; monatomic ion = its charge; O is usually −2 and H +1; the total equals the overall charge.') +
      `<div class="w-out"><span id="q"></span><div class="row" id="ch" style="margin-top:8px"></div><div id="fb" style="margin-top:6px"></div></div>`;
    const opts = ['−3', '0', '+2', '+3', '+4', '+5', '+6', '+7'];
    function show() { const [f, e] = S[i]; $('#q', el).innerHTML = `What is the oxidation number of <b>${e}</b> in <b>${f}</b>?`; $('#ch', el).innerHTML = opts.map(o => `<button class="chip">${o}</button>`).join(''); $('#fb', el).innerHTML = '';
      $$('#ch .chip', el).forEach(b => b.onclick = () => { const ok = b.textContent === S[i][2]; b.classList.add(ok ? 'good' : 'bad'); $('#fb', el).innerHTML = `${ok ? '<span class="ok">Correct.</span>' : `<span class="no">It is ${S[i][2]}.</span>`} ${S[i][3]} <button class="btn small ghost" id="nx">Next</button>`; $('#nx', el).onclick = () => { i = (i + 1) % S.length; show(); }; }); }
    show();
  };

  /* ================= TOPIC 7 ================= */
  W.ph = el => {
    const ex = { 0: 'hydrochloric acid (1 mol/dm³)', 1: 'stomach acid', 3: 'vinegar (ethanoic acid)', 5: 'black coffee', 7: 'pure water', 8: 'sea water', 9: 'baking soda solution', 11: 'aqueous ammonia', 13: 'oven cleaner', 14: 'sodium hydroxide (1 mol/dm³)' };
    const uiCol = p => `hsl(${p <= 7 ? p * 17 : 120 + (p - 7) * 22}, 80%, 50%)`;
    el.innerHTML = head('pH and indicators', 'Slide to change the pH.') +
      `<input type="range" min="0" max="14" value="3" id="p" style="width:100%"><div style="height:16px;border-radius:8px;background:linear-gradient(90deg,${[...Array(15).keys()].map(uiCol).join(',')})"></div>
<div class="row" style="margin-top:10px"><div id="sw" style="width:70px;height:70px;border-radius:12px"></div><div class="w-out" id="o" style="flex:1"></div></div>`;
    function upd() {
      const p = +$('#p', el).value; $('#sw', el).style.background = uiCol(p);
      const cls = p < 7 ? (p <= 2 ? 'strongly acidic' : 'weakly acidic') : p === 7 ? 'neutral' : (p >= 12 ? 'strongly alkaline' : 'weakly alkaline');
      const near = Object.keys(ex).reduce((a, b) => Math.abs(b - p) < Math.abs(a - p) ? b : a);
      $('#o', el).innerHTML = `<b>pH ${p}: ${cls}</b> (e.g. ${ex[near]})<br>Litmus: <b>${p < 7 ? 'red' : p > 7 ? 'blue' : 'purple'}</b> · Methyl orange: <b>${p < 4 ? 'red' : 'yellow'}</b> · Thymolphthalein: <b>${p > 10 ? 'blue' : 'colourless'}</b><br>
<span class="muted">${p < 7 ? 'Contains more H⁺ ions than OH⁻. Lower pH = higher H⁺ concentration.' : p > 7 ? 'Contains more OH⁻ ions than H⁺.' : 'Equal H⁺ and OH⁻.'}</span>`;
    }
    $('#p', el).oninput = upd; upd();
  };

  const solubleOf = (cat, an) => {
    if (['sodium', 'potassium', 'ammonium'].includes(cat)) return [true, `${cat} salts are all soluble`];
    if (an === 'nitrate') return [true, 'all nitrates are soluble'];
    if (an === 'chloride') return ['lead', 'silver'].includes(cat) ? [false, 'chlorides are soluble except lead and silver'] : [true, 'chlorides are soluble except lead and silver'];
    if (an === 'sulfate') return ['barium', 'calcium', 'lead'].includes(cat) ? [false, 'sulfates are soluble except barium, calcium and lead'] : [true, 'sulfates are soluble except barium, calcium and lead'];
    if (an === 'carbonate') return [false, 'carbonates are insoluble except sodium, potassium and ammonium'];
    if (an === 'hydroxide') return cat === 'calcium' ? ['partially', 'calcium hydroxide is partially soluble'] : [false, 'hydroxides are insoluble except sodium, potassium, ammonium and calcium (partially)'];
    return [null, ''];
  };
  const CATS = ['sodium', 'potassium', 'ammonium', 'calcium', 'magnesium', 'barium', 'copper(II)', 'zinc', 'iron(II)', 'lead', 'silver'];
  const ANS = ['chloride', 'nitrate', 'sulfate', 'carbonate', 'hydroxide'];
  W.solubility = el => {
    el.innerHTML = head('Solubility grid', 'Tap a cell to check the rule. ✓ = soluble, ✗ = insoluble.') +
      `<table class="data"><thead><tr><th></th>${ANS.map(a => `<th>${a}</th>`).join('')}</tr></thead><tbody>${CATS.map(c => `<tr><th>${c}</th>${ANS.map(a => `<td data-c="${c}" data-a="${a}" style="cursor:pointer;text-align:center">?</td>`).join('')}</tr>`).join('')}</tbody></table>
<div class="w-controls"><button class="btn small ghost" id="all">Reveal all</button><button class="btn small ghost" id="hide">Hide all</button></div><div class="w-out" id="o">Predict, then tap.</div>`;
    const rev = td => { const [s, why] = solubleOf(td.dataset.c, td.dataset.a); td.textContent = s === true ? '✓' : s === false ? '✗' : '~'; td.style.color = s === true ? css('--good') : s === false ? css('--bad') : css('--warn'); return [s, why]; };
    $$('td[data-c]', el).forEach(td => td.onclick = () => { const [s, why] = rev(td); $('#o', el).innerHTML = `<b>${td.dataset.c} ${td.dataset.a}</b>: ${s === true ? 'soluble' : s === false ? 'insoluble' : 'partially soluble'} – ${why}.`; });
    $('#all', el).onclick = () => $$('td[data-c]', el).forEach(rev);
    $('#hide', el).onclick = () => $$('td[data-c]', el).forEach(td => { td.textContent = '?'; td.style.color = ''; });
  };

  W['salt-route'] = el => {
    const acid = { chloride: 'hydrochloric acid', nitrate: 'nitric acid', sulfate: 'sulfuric acid' };
    el.innerHTML = head('Salt preparation planner', 'Choose the salt you want to make.') +
      `<div class="w-controls"><select id="c">${CATS.map(c => `<option>${c}</option>`).join('')}</select><select id="a"><option>sulfate</option><option>chloride</option><option>nitrate</option><option>carbonate</option></select></div><div class="w-out" id="o"></div>`;
    function upd() {
      const c = $('#c', el).value, a = $('#a', el).value, [s] = solubleOf(c, a);
      let out;
      if (a === 'carbonate' && s === true) { $('#o', el).innerHTML = `<b>${c} carbonate is soluble</b> – it is not made by these acid or precipitation routes (it is not required by the syllabus).`; return; }
      if (s === false) {
        const solC = `${c} nitrate`, solA = a === 'carbonate' ? 'sodium carbonate' : a === 'chloride' ? 'sodium chloride' : 'sodium sulfate';
        out = `<b>${c} ${a} is insoluble → precipitation</b> ${window.SUPP_TAG}<ol><li>Mix aqueous <b>${solC}</b> with aqueous <b>${solA}</b>.</li><li>Filter to collect the precipitate (residue).</li><li>Wash with distilled water and dry.</li></ol>`;
      } else if (['sodium', 'potassium', 'ammonium'].includes(c)) {
        const alk = c === 'ammonium' ? 'aqueous ammonia' : `${c} hydroxide`;
        out = `<b>Soluble salt of a Group I metal / ammonium → titration</b><ol><li>Titrate <b>${alk}</b> with <b>${acid[a]}</b> using an indicator to find the volumes needed.</li><li>Repeat with the same volumes but <b>no indicator</b>.</li><li>Heat to the crystallisation point, cool, filter, dry the crystals.</li></ol>`;
      } else {
        const solid = c === 'silver' ? 'silver oxide' : c === 'copper(II)' ? 'copper(II) oxide or copper(II) carbonate' : ['zinc', 'magnesium', 'iron(II)'].includes(c) ? `${c.replace('(II)', '')} metal, oxide or carbonate` : `${c} oxide or carbonate`;
        out = `<b>Soluble salt → excess insoluble solid</b><ol><li>Warm the <b>${acid[a]}</b> and add excess <b>${solid}</b> until no more reacts.</li><li>Filter to remove the excess solid.</li><li>Heat the filtrate to the crystallisation point, leave to cool and crystallise.</li><li>Filter off the crystals, wash with a little cold water and dry.</li></ol>`;
      }
      $('#o', el).innerHTML = out;
    }
    $$('select', el).forEach(s => s.onchange = upd); upd();
  };

  /* ================= TOPIC 8 ================= */
  W.halogen = el => {
    const H = ['chlorine', 'bromine', 'iodine'], X = ['chloride', 'bromide', 'iodide'], sym = ['Cl', 'Br', 'I'];
    el.innerHTML = head('Halogen displacement grid', 'Add each halogen to each potassium halide solution. Tap a cell.') +
      `<table class="data"><thead><tr><th></th>${X.map(x => `<th>KX = potassium ${x}</th>`).join('')}</tr></thead><tbody>${H.map((h, i) => `<tr><th>${h} water</th>${X.map((x, j) => `<td data-i="${i}" data-j="${j}" style="cursor:pointer">?</td>`).join('')}</tr>`).join('')}</tbody></table><div class="w-out" id="o">Predict first!</div>`;
    $$('td[data-i]', el).forEach(td => td.onclick = () => {
      const i = +td.dataset.i, j = +td.dataset.j;
      if (i === j) { td.textContent = '–'; $('#o', el).textContent = 'Same halogen: no reaction.'; return; }
      if (i < j) { td.innerHTML = '<span class="ok">reacts</span>'; $('#o', el).innerHTML = `${H[i]} is more reactive than ${H[j]}, so it displaces it: <span class="eq">${sym[i]}₂ + 2${sym[j]}⁻ → 2${sym[i]}⁻ + ${sym[j]}₂</span>. Solution turns ${j === 1 ? 'orange' : 'brown'}.`; }
      else { td.innerHTML = '<span class="no">no reaction</span>'; $('#o', el).textContent = `${H[i]} is less reactive than ${H[j]}, so there is no displacement.`; }
    });
  };

  /* ================= TOPIC 9 ================= */
  W.alloy = el => {
    el.innerHTML = head('Why are alloys harder?', 'Apply a force to each structure.') +
      `<div class="w-controls"><button class="chip on" data-m="pure">Pure metal</button><button class="chip" data-m="alloy">Alloy</button><button class="btn small" id="f">Apply force →</button></div><svg viewBox="0 0 360 150" width="360" id="s"></svg><div class="w-out" id="o"></div>`;
    let mode = 'pure';
    function draw(shift = 0) {
      let c = '';
      for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) {
        const big = mode === 'alloy' && (r * 9 + i) % 7 === 3;
        const dx = r < 2 ? shift : 0;
        c += `<circle cx="${30 + i * 36 + dx}" cy="${20 + r * 28}" r="${big ? 18 : 13}" fill="${big ? css('--bad') : css('--accent')}" opacity=".85"/>`;
      }
      $('#s', el).innerHTML = c;
    }
    $$('[data-m]', el).forEach(b => b.onclick = () => { mode = b.dataset.m; $$('[data-m]', el).forEach(x => x.classList.toggle('on', x === b)); draw(); $('#o', el).textContent = ''; });
    $('#f', el).onclick = () => {
      const max = mode === 'pure' ? 36 : 4; let s = 0;
      (function a() { s += 1.5; draw(Math.min(s, max)); if (s < max) requestAnimationFrame(a); })();
      $('#o', el).innerHTML = mode === 'pure' ? 'The layers of identical ions <b>slide</b> over each other easily – the metal is malleable but soft.' : 'The <b>different-sized atoms</b> disrupt the layers, so they <b>cannot slide</b> easily – the alloy is harder and stronger.';
    };
    draw();
  };

  W.reactivity = el => {
    const M = [['potassium', 'K', 'reacts very vigorously with cold water (lilac flame)', 'explodes – not done'], ['sodium', 'Na', 'reacts vigorously with cold water', 'dangerous – not done'], ['calcium', 'Ca', 'reacts steadily with cold water', 'vigorous'], ['magnesium', 'Mg', 'very slow with cold water; reacts with steam', 'fast fizzing'], ['aluminium', 'Al', 'protected by oxide layer', 'slow at first (oxide layer)'], ['carbon', 'C', '(non-metal, for reference)', '–'], ['zinc', 'Zn', 'reacts with steam when heated', 'moderate fizzing'], ['iron', 'Fe', 'reacts slowly with steam when heated', 'slow fizzing'], ['hydrogen', 'H', '(non-metal, for reference)', '–'], ['copper', 'Cu', 'no reaction', 'no reaction'], ['silver', 'Ag', 'no reaction', 'no reaction'], ['gold', 'Au', 'no reaction', 'no reaction']];
    const ions = { magnesium: 'Mg²⁺', zinc: 'Zn²⁺', iron: 'Fe²⁺', copper: 'Cu²⁺', silver: 'Ag⁺' };
    el.innerHTML = head('Reactivity series and displacement', 'Tap a metal for its reactions, then test displacement.') +
      `<div class="row">${M.map(([n, s], i) => `<button class="chip" data-i="${i}" title="${n}">${i + 1}. ${s}</button>`).join('')}</div><div class="w-out" id="o">Most reactive → least reactive. Mnemonic: “<b>P</b>lease <b>S</b>end <b>C</b>harlie's <b>M</b>onkeys <b>A</b>nd <b>C</b>ute <b>Z</b>ebras <b>I</b>nto <b>H</b>ot <b>C</b>ountries <b>S</b>igned <b>G</b>ordon.”</div>
<div class="w-controls" style="margin-top:10px"><label>Metal <select id="dm">${Object.keys(ions).map(k => `<option>${k}</option>`).join('')}</select></label><label>added to aqueous <select id="di">${Object.entries(ions).map(([k, v]) => `<option value="${k}">${k} ions (${v})</option>`).join('')}</select></label></div><div class="w-out" id="d"></div>`;
    $$('[data-i]', el).forEach(b => b.onclick = () => { const [n, s, w, a] = M[b.dataset.i]; $('#o', el).innerHTML = `<b>${n} (${s})</b><br>Water/steam: ${w}<br>Dilute hydrochloric acid: ${a}`; });
    const order = Object.keys(ions);
    function d() {
      const m = $('#dm', el).value, i = $('#di', el).value;
      if (m === i) { $('#d', el).textContent = 'Same metal – no change.'; return; }
      const sym = { magnesium: 'Mg', zinc: 'Zn', iron: 'Fe', copper: 'Cu', silver: 'Ag' };
      if (order.indexOf(m) < order.indexOf(i)) {
        $('#d', el).innerHTML = `<span class="ok">Reaction!</span> ${m} is more reactive, so it loses electrons more readily and displaces ${i}: <span class="eq">${sym[m]} + ${ions[i]} → ${ions[m]} + ${sym[i]}</span> (unbalanced charges shown in words only where needed). ${i === 'copper' ? 'Brown copper coats the metal; blue colour fades.' : i === 'silver' ? 'Silver crystals form.' : ''}`;
        if (i === 'silver' && ions[m].includes('²')) $('#d', el).innerHTML = $('#d', el).innerHTML.replace(`${sym[m]} + ${ions[i]} → ${ions[m]} + ${sym[i]}`, `${sym[m]} + 2Ag⁺ → ${ions[m]} + 2Ag`);
        $('#d', el).innerHTML = $('#d', el).innerHTML.replace(' (unbalanced charges shown in words only where needed)', '');
      } else $('#d', el).innerHTML = `<span class="no">No reaction.</span> ${m} is less reactive than ${i}.`;
    }
    $$('#dm,#di', el).forEach(s => s.onchange = d); d();
  };

  W.rust = el => {
    const T = [['air + water', true, 'Oxygen and water are both present.'], ['boiled water + oil layer', false, 'Boiling removes dissolved air; the oil stops air dissolving again – no oxygen.'], ['dry air (anhydrous calcium chloride)', false, 'The drying agent removes water vapour – no water.'], ['salt water + air', true, 'Rusts even faster: salt speeds up rusting.'], ['painted nail in air + water', false, 'Barrier method: paint excludes oxygen and water.'], ['nail wrapped in magnesium ribbon', false, 'Sacrificial protection: magnesium is more reactive and is oxidised instead (Extended).']];
    el.innerHTML = head('Rusting experiment', 'Predict which iron nails rust after a week, then tap to see.') +
      `<div class="row">${T.map((t, i) => `<button class="chip" data-i="${i}">🧪 ${t[0]}</button>`).join('')}</div><div class="w-out" id="o">Rusting needs <b>oxygen</b> and <b>water</b>. Rust is hydrated iron(III) oxide.</div>`;
    $$('[data-i]', el).forEach(b => b.onclick = () => { const t = T[b.dataset.i]; b.classList.add(t[1] ? 'bad' : 'good'); $('#o', el).innerHTML = `<b>${t[0]}</b>: ${t[1] ? '<span class="no">rusts</span>' : '<span class="ok">does not rust</span>'}. ${t[2]}`; });
  };

  W.blast = el => {
    const Z = [['top', 'Raw materials added', 'Hematite (iron ore, Fe₂O₃), coke (carbon) and limestone (CaCO₃) are added at the top.', 20], ['reduction', 'Reduction of iron(III) oxide', 'Carbon monoxide reduces iron(III) oxide: Fe₂O₃ + 3CO → 2Fe + 3CO₂', 70], ['co', 'Making carbon monoxide', 'Carbon dioxide reacts with more coke: C + CO₂ → 2CO', 120], ['air', 'Hot air blast – coke burns', 'Coke burns in hot air, releasing heat: C + O₂ → CO₂', 165], ['slag', 'Slag formation', 'Limestone decomposes: CaCO₃ → CaO + CO₂. Calcium oxide removes sand: CaO + SiO₂ → CaSiO₃ (slag). Slag floats on the iron.', 205], ['iron', 'Molten iron', 'Dense molten iron collects at the bottom and is tapped off.', 230]];
    el.innerHTML = head('Blast furnace explorer', 'Tap a zone of the furnace. (Symbol equations are Extended.)') +
      `<div class="row" style="align-items:flex-start"><svg viewBox="0 0 220 250" width="220"><path d="M70 10 L150 10 L180 200 L170 245 L50 245 L40 200 Z" fill="${css('--surface-2')}" stroke="currentColor"/>
${Z.map(([k, , , y], i) => `<rect data-i="${i}" x="${55}" y="${y - 12}" width="110" height="24" rx="6" fill="${[css('--muted'), css('--accent'), css('--supp'), css('--bad'), css('--warn'), css('--good')][i]}" opacity=".55" style="cursor:pointer"/>`).join('')}
<line x1="0" y1="165" x2="45" y2="165" stroke="${css('--bad')}" stroke-width="3"/><text x="0" y="158" font-size="10" fill="currentColor">hot air</text>
<line x1="170" y1="230" x2="215" y2="230" stroke="${css('--good')}" stroke-width="3"/><text x="180" y="224" font-size="10" fill="currentColor">iron</text>
<line x1="175" y1="205" x2="215" y2="205" stroke="${css('--warn')}" stroke-width="3"/><text x="180" y="199" font-size="10" fill="currentColor">slag</text></svg>
<div class="w-out" id="o" style="flex:1;min-width:200px">Tap a coloured zone.</div></div>`;
    $$('rect[data-i]', el).forEach(r => r.onclick = () => { const z = Z[r.dataset.i]; $('#o', el).innerHTML = `<b>${z[1]}</b><br>${z[2]}`; });
  };

  /* ================= TOPIC 10 ================= */
  W['water-order'] = el => {
    const right = ['Sedimentation', 'Filtration', 'Carbon', 'Chlorination'];
    const why = { Sedimentation: 'large insoluble particles settle out', Filtration: 'removes smaller solid particles', Carbon: 'removes tastes and odours', Chlorination: 'kills microbes' };
    let picked = [];
    el.innerHTML = head('Water treatment: put the stages in order', 'Tap the stages in the correct order.') + `<div class="row" id="b"></div><div class="w-out" id="o"></div>`;
    function draw() {
      $('#b', el).innerHTML = ['Chlorination', 'Filtration', 'Carbon', 'Sedimentation'].map(s => `<button class="chip ${picked.includes(s) ? 'on' : ''}" ${picked.includes(s) ? 'disabled' : ''}>${s}</button>`).join('') + '<button class="btn small ghost" id="r">Reset</button>';
      $$('#b .chip', el).forEach(c => c.onclick = () => { picked.push(c.textContent); draw(); });
      $('#r', el).onclick = () => { picked = []; draw(); };
      $('#o', el).innerHTML = picked.map((s, i) => `${i + 1}. ${s} ${s === right[i] ? `<span class="ok">✓</span> – ${why[s]}` : '<span class="no">✗</span>'}`).join('<br>') || 'River water → … → drinking water';
    }
    draw();
  };

  W.air = el => {
    const D = [['Nitrogen, N₂', 78, css('--accent')], ['Oxygen, O₂', 21, css('--good')], ['Noble gases (mainly argon) and carbon dioxide', 1, css('--warn')]];
    let a0 = -Math.PI / 2, s = '';
    D.forEach(([n, p, c], i) => { const a1 = a0 + 2 * Math.PI * p / 100; const big = p > 50 ? 1 : 0; s += `<path data-i="${i}" d="M90 90 L${90 + 80 * Math.cos(a0)} ${90 + 80 * Math.sin(a0)} A80 80 0 ${big} 1 ${90 + 80 * Math.cos(a1)} ${90 + 80 * Math.sin(a1)} Z" fill="${c}" style="cursor:pointer" stroke="${css('--surface')}" stroke-width="2"/>`; a0 = a1; });
    el.innerHTML = head('Composition of clean, dry air') + `<div class="row"><svg viewBox="0 0 180 180" width="180">${s}</svg><div>${D.map(([n, p, c]) => `<div><span style="display:inline-block;width:12px;height:12px;background:${c};border-radius:3px"></span> <b>${p}%</b> ${n}</div>`).join('')}<p class="muted" style="font-size:.85rem">Values are approximate. CO₂ is about 0.04%.</p></div></div>`;
  };

  /* ================= TOPIC 11 ================= */
  const PRE = ['', 'meth', 'eth', 'prop', 'but'];
  W.organic = el => {
    const series = { alkane: ['ane', 'CₙH₂ₙ₊₂'], alkene: ['ene', 'CₙH₂ₙ'], alcohol: ['anol', 'CₙH₂ₙ₊₁OH'], acid: ['anoic acid', 'CₙH₂ₙ₊₁COOH'] };
    el.innerHTML = head('Homologous series explorer', 'Choose a series and number of carbon atoms (unbranched molecules up to C₄).') +
      `<div class="w-controls"><select id="s"><option value="alkane">alkanes</option><option value="alkene">alkenes</option><option value="alcohol">alcohols</option><option value="acid">carboxylic acids</option></select>
<label>carbons <input type="range" id="n" min="1" max="4" value="2"></label><label id="pl">position <select id="p"><option value="1">1</option><option value="2">2</option></select></label></div><pre class="art" id="art"></pre><div class="w-out" id="o"></div>`;
    function build(s, n, p) {
      if (s === 'alcohol' && p === 1) p = n;
      // structural formula
      let parts = [];
      for (let i = 1; i <= n; i++) {
        if (s === 'acid' && i === n) { parts.push(n === 1 ? 'HCOOH' : 'COOH'); continue; }
        let h = (i === 1 || i === n) ? 3 : 2; if (n === 1) h = 4;
        if (s === 'alkene') { if (i === p || i === p + 1) h -= 1; }
        if (s === 'alcohol' && i === p) h -= 1;
        let g = 'C' + (h ? 'H' + (h > 1 ? h : '') : '');
        if (s === 'alcohol' && i === p) g += (i === n || i === 1 ? 'OH' : '(OH)');
        parts.push(g);
      }
      let str = '';
      parts.forEach((g, i) => { str += g; if (i < parts.length - 1) str += (s === 'alkene' && i + 1 === p) ? '=' : ''; });
      return str;
    }
    function art(s, n, p) {
      const Wd = 4 * n + 12, rows = Array.from({ length: 5 }, () => Array(Wd).fill(' '));
      const put = (r, x, t) => [...t].forEach((ch, k) => { if (x + k >= 0 && x + k < Wd) rows[r][x + k] = ch; });
      for (let i = 1; i <= n; i++) {
        const x = 4 * i, first = i === 1, last = i === n;
        put(2, x, 'C');
        if (!last) put(2, x + 1, s === 'alkene' && i === p ? ' = ' : ' – ');
        if (s === 'acid' && last) { if (first) put(2, x - 4, 'H – '); put(1, x, '‖'); put(0, x, 'O'); put(2, x + 1, ' – O – H'); continue; }
        let h = n === 1 ? 4 : (first || last) ? 3 : 2;
        if (s === 'alkene' && (i === p || i === p + 1)) h--;
        const oh = s === 'alcohol' && i === p; if (oh) h--;
        if (first && h > 0) { put(2, x - 4, 'H – '); h--; }
        if (last && h > 0) { put(2, x + 1, ' – H'); h--; }
        if (h > 0) { put(1, x, '|'); put(0, x, 'H'); h--; }
        if (oh) { put(3, x, '|'); put(4, x, 'O – H'); }
        else if (h > 0) { put(3, x, '|'); put(4, x, 'H'); h--; }
      }
      return rows.map(r => r.join('').replace(/\s+$/, '')).join('\n');
    }
    function upd() {
      const s = $('#s', el).value; let n = +$('#n', el).value;
      if (s === 'alkene' && n < 2) { n = 2; $('#n', el).value = 2; }
      const posOK = (s === 'alkene' && n === 4) || (s === 'alcohol' && n >= 3);
      $('#pl', el).classList.toggle('hidden', !posOK);
      const p = posOK ? +$('#p', el).value : 1;
      const name = s === 'alkene' && n >= 4 ? `${PRE[n]}-${p}-ene` : s === 'alcohol' && n >= 3 ? `${PRE[n]}an-${p}-ol` : PRE[n] + series[s][0];
      const C = n, H = s === 'alkane' ? 2 * n + 2 : s === 'alkene' ? 2 * n : s === 'alcohol' ? 2 * n + 2 : 2 * n;
      const mf = s === 'alcohol' ? `C${C > 1 ? C : ''}H${2 * n + 1}OH` : s === 'acid' ? (n === 1 ? 'HCOOH' : `C${n - 1 > 1 ? n - 1 : ''}H${2 * (n - 1) + 1}COOH`) : `C${C > 1 ? C : ''}H${H}`;
      $('#art', el).textContent = art(s, n, p);
      $('#o', el).innerHTML = `<b>${name[0].toUpperCase() + name.slice(1)}</b> · structural formula <b>${sub(build(s, n, p))}</b> · formula <b>${sub(mf)}</b> · Mr ${mr(mf).m}<br>General formula ${series[s][1]}. ${s === 'alkene' ? 'Unsaturated (C=C) – decolourises bromine water.' : s === 'alkane' ? 'Saturated – single bonds only.' : s === 'alcohol' ? 'Functional group –OH.' : 'Functional group –COOH; weak acid.'}${s === 'acid' && n === 1 ? ' <span class="muted">(methanoic acid)</span>' : ''}`;
    }
    $$('select,input', el).forEach(i => i.oninput = i.onchange = upd); upd();
  };

  W.ester = el => {
    const al = { methanol: ['meth', 'CH₃'], ethanol: ['eth', 'CH₂CH₃'], 'propan-1-ol': ['prop', 'CH₂CH₂CH₃'], 'butan-1-ol': ['but', 'CH₂CH₂CH₂CH₃'] };
    const ac = { 'methanoic acid': ['methanoate', 'H'], 'ethanoic acid': ['ethanoate', 'CH₃'], 'propanoic acid': ['propanoate', 'CH₃CH₂'], 'butanoic acid': ['butanoate', 'CH₃CH₂CH₂'] };
    el.innerHTML = head('Ester namer', 'alcohol + carboxylic acid ⇌ ester + water (acid catalyst)') +
      `<div class="w-controls"><select id="a">${Object.keys(al).map(k => `<option ${k === 'ethanol' ? 'selected' : ''}>${k}</option>`).join('')}</select> + <select id="c">${Object.keys(ac).map(k => `<option ${k === 'ethanoic acid' ? 'selected' : ''}>${k}</option>`).join('')}</select></div><div class="w-out" id="o"></div>`;
    function upd() { const a = al[$('#a', el).value], c = ac[$('#c', el).value]; $('#o', el).innerHTML = `Ester: <b>${a[0]}yl ${c[0]}</b> &nbsp; <span class="eq">${c[1]}COO${a[1]}</span><br><span class="muted">The name starts with the alcohol part (-yl) and ends with the acid part (-oate). Linkage: –COO–.</span>`; }
    $$('select', el).forEach(s => s.onchange = upd); upd();
  };

  W.fractions = el => {
    const F = [['refinery gas', 'gas used in heating and cooking', '1–4'], ['gasoline / petrol', 'fuel for cars', '5–10'], ['naphtha', 'chemical feedstock', '7–14'], ['kerosene / paraffin', 'jet fuel', '10–16'], ['diesel oil / gas oil', 'fuel in diesel engines', '14–20'], ['fuel oil', 'fuel for ships and home heating systems', '20–40'], ['lubricating oil', 'lubricants, waxes and polishes', '20–50'], ['bitumen', 'making roads', '50+']];
    el.innerHTML = head('Fractional distillation column', 'Tap a fraction. Top of column: short chains, low boiling point, more volatile, less viscous.') +
      `<div class="row" style="align-items:flex-start"><svg viewBox="0 0 200 300" width="200"><rect x="60" y="5" width="80" height="290" rx="10" fill="${css('--surface-2')}" stroke="currentColor"/>
<defs><linearGradient id="tg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${css('--bad')}"/><stop offset="1" stop-color="${css('--accent')}"/></linearGradient></defs><rect x="62" y="7" width="8" height="286" fill="url(#tg)" opacity=".6"/>
${F.map((f, i) => `<g data-i="${i}" style="cursor:pointer"><rect x="75" y="${12 + i * 35}" width="60" height="26" rx="5" fill="${css('--accent')}" opacity="${.25 + i * .09}"/><text x="140" y="${29 + i * 35}" font-size="10" fill="currentColor">→ ${f[0].split(' /')[0]}</text></g>`).join('')}
<text x="2" y="20" font-size="9" fill="currentColor">cooler</text><text x="2" y="290" font-size="9" fill="currentColor">hotter</text></svg><div class="w-out" id="o" style="flex:1;min-width:200px">Petroleum vapour enters at the bottom. Fractions condense at different heights according to their boiling points.</div></div>`;
    $$('g[data-i]', el).forEach(g => g.onclick = () => { const [n, u, c] = F[g.dataset.i]; $('#o', el).innerHTML = `<b>${n}</b><br>Use: ${u}<br><span class="muted">Typical carbon atoms per molecule: ${c} (for interest; not required)</span>`; });
  };

  W.polymer = el => {
    const M = { ethene: ['H', 'H', 'H', 'H', 'poly(ethene)'], propene: ['H', 'H', 'H', 'CH₃', 'poly(propene)'], chloroethene: ['H', 'H', 'H', 'Cl', 'poly(chloroethene)'], tetrafluoroethene: ['F', 'F', 'F', 'F', 'poly(tetrafluoroethene)'] };
    el.innerHTML = head('Addition polymer builder', 'Choose an alkene monomer to see its repeat unit. The C=C opens up and the monomers join in a chain.') +
      `<div class="row">${Object.keys(M).map(k => `<button class="chip" data-k="${k}">${k}</button>`).join('')}</div><div class="two-col"><div><b>Monomer</b><pre class="art" id="m"></pre></div><div><b>Repeat unit</b><pre class="art" id="r"></pre></div></div><div class="w-out" id="o"></div>`;
    $$('[data-k]', el).forEach(b => b.onclick = () => {
      $$('[data-k]', el).forEach(x => x.classList.toggle('on', x === b));
      const [a, c, d, e, name] = M[b.dataset.k], w = Math.max(a.length, e.length);
      $('#m', el).textContent = `${a.padEnd(w)}   ${c}\n${' '.repeat(Math.floor(w / 2))}\\ /\n  C=C\n${' '.repeat(Math.floor(w / 2))}/ \\\n${d.padEnd(w)}   ${e}`;
      $('#r', el).textContent = `    ${a.padEnd(3)}${c}\n    |  |\n–[–C––C–]–ₙ\n    |  |\n    ${d.padEnd(3)}${e}`;
      $('#o', el).innerHTML = `n ${b.dataset.k} → <b>${name}</b>. Only one product forms (addition polymerisation). To go backwards: take the repeat unit, put a double bond between the two carbons and remove the extension bonds.`;
    });
    $$('[data-k]', el)[0].click();
  };

  /* ================= TOPIC 12 ================= */
  W.titration = el => {
    el.innerHTML = head('Virtual titration', '25.0 cm³ of sodium hydroxide (unknown concentration) + methyl orange in the flask. Burette: 0.100 mol/dm³ hydrochloric acid. Add acid until the indicator just changes colour.') +
      `<div class="row" style="align-items:flex-end"><svg viewBox="0 0 120 200" width="120"><rect x="52" y="5" width="16" height="110" fill="none" stroke="currentColor"/><rect id="liq" x="53" y="6" width="14" height="108" fill="${css('--accent')}" opacity=".3"/><path d="M30 190 L50 130 L50 118 L70 118 L70 130 L90 190 Z" id="fl" stroke="currentColor"/></svg>
<div><div class="w-controls"><button class="btn small" data-v="1">+1.00 cm³</button><button class="btn small" data-v="0.1">+0.10 cm³</button><button class="btn small ghost" id="end">Record end-point</button><button class="btn small ghost" id="re">New titration</button></div>
<div class="w-out" id="o"></div></div></div>`;
    let ep, v;
    function reset() { ep = 18 + Math.round(Math.random() * 80) / 10; v = 0; upd(); }
    function upd() {
      const col = v < ep - 0.05 ? '#f2c230' : v <= ep + 0.15 ? '#f08a3c' : '#e04a3a';
      $('#fl', el).setAttribute('fill', col); $('#liq', el).setAttribute('height', Math.max(0, 108 * (1 - v / 50))); $('#liq', el).setAttribute('y', 6 + 108 * v / 50);
      $('#o', el).innerHTML = `Burette reading: <b>${v.toFixed(2)} cm³</b>. Flask is <b>${v < ep - 0.05 ? 'yellow (alkaline)' : v <= ep + 0.15 ? 'orange – end-point!' : 'red (excess acid – overshot)'}</b>`;
    }
    $$('[data-v]', el).forEach(b => b.onclick = () => { v = Math.min(50, +(v + +b.dataset.v).toFixed(2)); upd(); });
    $('#end', el).onclick = () => {
      const n = 0.1 * v / 1000, c = n / 0.025;
      $('#o', el).innerHTML += `<br>Moles HCl = 0.100 × ${v.toFixed(2)}/1000 = ${n.toExponential(3)} mol. NaOH + HCl → NaCl + H₂O (1 : 1).<br>Concentration of NaOH = ${n.toExponential(3)} ÷ 0.0250 = <b>${c.toFixed(3)} mol/dm³</b>` +
        (Math.abs(v - ep) <= 0.15 ? ' <span class="ok">Good end-point!</span>' : ` <span class="no">True end-point was ${ep.toFixed(2)} cm³ – ${v < ep ? 'too early' : 'overshot'}.</span>`);
    };
    $('#re', el).onclick = reset; reset();
  };

  W.chroma = el => {
    const dyes = { A: [0.2, 0.65], B: [0.4], C: [0.65], D: [0.85], X: [0.2, 0.4, 0.85] };
    const col = { 0.2: '#e74c3c', 0.4: '#3498db', 0.65: '#2ecc71', 0.85: '#f1c40f' };
    el.innerHTML = head('Chromatogram reader', 'X is an unknown food colouring; A–D are known dyes. Tap any spot to measure its Rf. Solvent front = 200 units above the baseline.') +
      `<svg viewBox="0 0 320 260" width="320"><rect x="10" y="10" width="300" height="240" fill="${css('--surface')}" stroke="currentColor"/><line x1="10" y1="230" x2="310" y2="230" stroke="currentColor" stroke-dasharray="4 3"/><line x1="10" y1="30" x2="310" y2="30" stroke="${css('--accent')}" stroke-dasharray="4 3"/>
<text x="250" y="25" font-size="10" fill="currentColor">solvent front</text><text x="250" y="245" font-size="10" fill="currentColor">baseline (pencil)</text>
${Object.entries(dyes).map(([k, rs], i) => `<text x="${50 + i * 55}" y="244" font-size="12" text-anchor="middle" fill="currentColor">${k}</text>` + rs.map(r => `<circle data-r="${r}" data-k="${k}" cx="${50 + i * 55}" cy="${230 - r * 200}" r="8" fill="${col[r]}" style="cursor:pointer"/>`).join('')).join('')}</svg>
<div class="w-out" id="o">Which dyes are in X? Is X pure?</div><details><summary>Show answer</summary>X contains three dyes (it is impure / a mixture): the spots match the red spot in A (Rf 0.20), dye B (Rf 0.40) and dye D (Rf 0.85). X does not contain C. A is also a mixture of two dyes.</details>`;
    $$('circle', el).forEach(c => c.onclick = () => { const r = +c.dataset.r; $('#o', el).innerHTML = `Spot in <b>${c.dataset.k}</b>: distance moved = ${r * 200} units; Rf = ${r * 200} ÷ 200 = <b>${r.toFixed(2)}</b>`; });
  };

  W.separation = el => {
    const Q = [['Salt from sea water (to keep the salt)', 'crystallisation', 'Heat to the crystallisation point and let crystals form (or evaporate).'], ['Pure water from sea water', 'simple distillation', 'Water boils, the vapour condenses; salt stays behind.'], ['Sand from water', 'filtration', 'Sand is insoluble: it stays as the residue.'], ['Ethanol from a water–ethanol mixture', 'fractional distillation', 'Miscible liquids with different boiling points.'], ['Dyes in black ink', 'chromatography', 'Soluble coloured substances separate on paper.'], ['Salt from a sand–salt mixture', 'solvent then filtration', 'Dissolve the salt in water, filter off the sand, then crystallise the filtrate.']];
    const opts = ['filtration', 'crystallisation', 'simple distillation', 'fractional distillation', 'chromatography', 'solvent then filtration'];
    let i = 0;
    el.innerHTML = head('Choose the separation method') + `<div class="w-out"><b id="q"></b><div class="row" id="ch" style="margin-top:8px"></div><div id="fb" style="margin-top:6px"></div></div>`;
    function show() { $('#q', el).textContent = `${i + 1}/${Q.length}: ${Q[i][0]}`; $('#fb', el).textContent = ''; $('#ch', el).innerHTML = opts.map(o => `<button class="chip">${o}</button>`).join('');
      $$('#ch .chip', el).forEach(b => b.onclick = () => { const ok = b.textContent === Q[i][1]; b.classList.add(ok ? 'good' : 'bad'); $('#fb', el).innerHTML = `${ok ? '<span class="ok">Correct.</span>' : `<span class="no">Best answer: ${Q[i][1]}.</span>`} ${Q[i][2]} <button class="btn small ghost" id="nx">Next</button>`; $('#nx', el).onclick = () => { i = (i + 1) % Q.length; show(); }; }); }
    show();
  };

  W['qual-lab'] = el => {
    const C = {
      'Al³⁺': ['White precipitate.', 'White precipitate dissolves → colourless solution.', 'White precipitate.', 'White precipitate does not dissolve.'],
      'NH₄⁺': ['No precipitate. On warming, ammonia is given off (damp red litmus turns blue).', 'No further change.', '–', '–'],
      'Ca²⁺': ['White precipitate.', 'Precipitate does not dissolve.', 'No precipitate, or a very slight white precipitate.', 'No change.'],
      'Cr³⁺': ['Green precipitate.', 'Precipitate dissolves.', 'Green precipitate.', 'Precipitate does not dissolve.'],
      'Cu²⁺': ['Light blue precipitate.', 'Precipitate does not dissolve.', 'Light blue precipitate.', 'Precipitate dissolves → dark blue solution.'],
      'Fe²⁺': ['Green precipitate.', 'Precipitate does not dissolve.', 'Green precipitate.', 'Precipitate does not dissolve.'],
      'Fe³⁺': ['Red-brown precipitate.', 'Precipitate does not dissolve.', 'Red-brown precipitate.', 'Precipitate does not dissolve.'],
      'Zn²⁺': ['White precipitate.', 'Precipitate dissolves → colourless solution.', 'White precipitate.', 'Precipitate dissolves → colourless solution.']
    };
    const keys = Object.keys(C);
    let secret = keys[Math.floor(Math.random() * keys.length)], log = [];
    el.innerHTML = head('Mystery cation lab', 'An unknown solution contains one cation. Run tests, then identify it.') +
      `<div class="w-controls"><button class="btn small" data-t="0">Add a few drops NaOH(aq)</button><button class="btn small" data-t="1">Add excess NaOH(aq)</button><button class="btn small" data-t="2">Add a few drops NH₃(aq)</button><button class="btn small" data-t="3">Add excess NH₃(aq)</button></div>
<div class="w-out" id="log">Results appear here.</div><div class="w-controls" style="margin-top:8px"><span>It is:</span>${keys.map(k => `<button class="chip" data-g="${k}">${k}</button>`).join('')}<button class="btn small ghost" id="new">New unknown</button></div><div id="fb"></div>`;
    const lbl = ['A few drops of NaOH(aq)', 'Excess NaOH(aq)', 'A few drops of NH₃(aq)', 'Excess NH₃(aq)'];
    $$('[data-t]', el).forEach(b => b.onclick = () => { log.push(`<b>${lbl[b.dataset.t]}:</b> ${C[secret][b.dataset.t]}`); $('#log', el).innerHTML = log.join('<br>'); });
    $$('[data-g]', el).forEach(b => b.onclick = () => { const ok = b.dataset.g === secret; b.classList.add(ok ? 'good' : 'bad'); $('#fb', el).innerHTML = ok ? '<p class="ok">Correct! Press “New unknown” to try another.</p>' : '<p class="no">Not that one – look at the results again.</p>'; });
    $('#new', el).onclick = () => { secret = keys[Math.floor(Math.random() * keys.length)]; log = []; $('#log', el).textContent = 'New unknown ready.'; $('#fb', el).innerHTML = ''; $$('[data-g]', el).forEach(b => b.classList.remove('good', 'bad')); };
  };

  W.flame = el => {
    const F = { 'Li⁺': ['red', '#e3263b'], 'Na⁺': ['yellow', '#ffc400'], 'K⁺': ['lilac', '#c48ef0'], 'Ca²⁺': ['orange-red', '#ff6a2b'], 'Ba²⁺': ['light green', '#9be36a'], 'Cu²⁺': ['blue-green', '#1fc4b0'] };
    el.innerHTML = head('Flame test', 'Dip the wire loop into a sample and hold it in a blue Bunsen flame.') +
      `<div class="row" style="align-items:flex-end"><svg viewBox="0 0 100 160" width="100"><path id="fl" d="M50 20 C 75 60, 75 100, 50 140 C 25 100, 25 60, 50 20 Z" fill="#5b8cff" opacity=".85"/><rect x="40" y="140" width="20" height="20" fill="#888"/></svg>
<div><div class="row">${Object.keys(F).map(k => `<button class="chip" data-k="${k}">${k}</button>`).join('')}<button class="chip" data-k="">clean loop</button></div><div class="w-out" id="o">Choose an ion.</div></div></div>`;
    $$('[data-k]', el).forEach(b => b.onclick = () => { const f = F[b.dataset.k]; $('#fl', el).setAttribute('fill', f ? f[1] : '#5b8cff'); $('#o', el).innerHTML = f ? `${b.dataset.k}: <b>${f[0]}</b> flame` : 'Blue Bunsen flame (no sample).'; });
  };

  /* ---------- init ---------- */
  window.initWidgets = root => {
    root.querySelectorAll('.widget[data-widget]').forEach(el => {
      const f = W[el.dataset.widget];
      if (!f) { el.remove(); return; }
      try { f(el); } catch (e) { console.error('widget', el.dataset.widget, e); el.innerHTML = '<span class="muted">This interactive could not load.</span>'; }
    });
  };
  window.WIDGET_NAMES = Object.keys(W);
})();
