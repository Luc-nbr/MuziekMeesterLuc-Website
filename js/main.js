{
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- noten ---------- */
const NOTES = {
  "G,": {f: 196.00, c: 'G', label: 'G'},
  C: {f: 261.63, c: 'C', label: 'C'},
  D: {f: 293.66, c: 'D', label: 'D'},
  E: {f: 329.63, c: 'E', label: 'E'},
  F: {f: 349.23, c: 'F', label: 'F'},
  G: {f: 392.00, c: 'G', label: 'G'},
  A: {f: 440.00, c: 'A', label: 'A'},
  B: {f: 493.88, c: 'B', label: 'B'},
  "C'": {f: 523.25, c: 'C', label: 'C'}
};
const SCALE = ['C','D','E','F','G','A','B',"C'"];
const SOLFA = ['do','re','mi','fa','sol','la','si','do'];
const KEYS = ['a','s','d','f','g','h','j','k'];
const col = n => `var(--n${NOTES[n].c})`;

/* ---------- geluid ---------- */
let ctx, master, noiseBuf;
function ac() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ctx.createDynamicsCompressor();
    master = ctx.createGain();
    master.gain.value = .7;
    master.connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function env(g, t, peak, len) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + .006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
}
function tone(freq, t = ac().currentTime, len = .55, out = master) {
  const g = ctx.createGain();
  const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain();
  o1.type = 'triangle'; o1.frequency.value = freq;
  o2.type = 'sine'; o2.frequency.value = freq * 2; g2.gain.value = .25;
  o1.connect(g); o2.connect(g2).connect(g); g.connect(out);
  env(g, t, .45, len);
  o1.start(t); o2.start(t); o1.stop(t + len + .05); o2.stop(t + len + .05);
}
function noise(t, len, type, freq, peak, out = master) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
  s.connect(f).connect(g).connect(out);
  env(g, t, peak, len);
  s.start(t); s.stop(t + len + .05);
}
const DRUMS = {
  bas(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + .14);
    o.connect(g).connect(master); env(g, t, 1, .38); o.start(t); o.stop(t + .45);
  },
  snare(t) {
    noise(t, .18, 'highpass', 1400, .55);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = 190; o.connect(g).connect(master); env(g, t, .35, .1); o.start(t); o.stop(t + .15);
  },
  hihat(t) { noise(t, .05, 'highpass', 7500, .3); },
  klap(t) { [0, .012, .025].forEach(d => noise(t + d, .02, 'bandpass', 1500, .7)); noise(t + .035, .14, 'bandpass', 1500, .45); }
};

/* ---------- gedeelde 'raak'-animatie ---------- */
function flash(el) {
  if (!el) return;
  el.classList.remove('hit'); void el.getBoundingClientRect(); el.classList.add('hit');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('hit'), 160);
}
function hitNote(i) {
  tone(NOTES[SCALE[i]].f);
  flash(document.querySelector(`#staff .note[data-i="${i}"]`));
  flash(document.querySelector(`#tubes .tube[data-i="${i}"]`));
}

/* ---------- notenbalk in de hero ---------- */
const staff = $('#staff');
function drawStaff() {
  const W = staff.clientWidth, H = staff.clientHeight;
  const g = Math.max(10, Math.min(14, H / 12));     // afstand tussen lijnen
  const A = Math.min(18, H * .1);                   // hoogte van de golf
  const mid = H * .56;
  const base = x => mid + A * Math.sin(x / W * Math.PI * 2.2 + .5);   // onderste lijn (E)
  const slope = x => Math.atan(A * Math.PI * 2.2 / W * Math.cos(x / W * Math.PI * 2.2 + .5)) * 180 / Math.PI;
  const left = Math.min(60, W * .05), right = W - Math.min(30, W * .03);
  const step = (right - left) / SCALE.length;
  let s = '';
  for (let l = 0; l < 5; l++) {
    let d = '';
    for (let x = 0; x <= W + 10; x += 10) d += `${x ? 'L' : 'M'}${x} ${(base(x) - l * g).toFixed(1)}`;
    s += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".35"/>`;
  }
  SCALE.forEach((n, i) => {
    const pos = i - 2;                              // 0 = onderste lijn
    const x = left + step * (i + .5), y = base(x) - pos * g / 2, r = slope(x);
    const rx = g * .8, ry = g * .6, up = pos < 4;
    const sx = up ? x + rx * .88 : x - rx * .88, sy2 = up ? y - g * 3.4 : y + g * 3.4;
    s += `<g class="note" data-i="${i}" tabindex="0" role="button" aria-label="Speel ${n.replace("'", ' hoog')} (${SOLFA[i]})">`;
    s += `<rect x="${x - step / 2}" y="0" width="${step}" height="${H}" fill="transparent"/>`;
    s += `<g class="nb" style="animation-delay:${(-i * .6).toFixed(1)}s">`;
    if (pos === -2) s += `<line x1="${x - rx * 1.6}" x2="${x + rx * 1.6}" y1="${y}" y2="${y}" transform="rotate(${r.toFixed(1)} ${x} ${y})" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;
    s += `<line x1="${sx}" x2="${sx}" y1="${y}" y2="${sy2}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<ellipse class="head" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${(-22 + r).toFixed(1)} ${x} ${y})" fill="${col(n)}"/>`;
    s += `<ellipse cx="${x - rx * .3}" cy="${y - ry * .3}" rx="${rx * .32}" ry="${ry * .22}" transform="rotate(${(-22 + r).toFixed(1)} ${x} ${y})" fill="#fff" opacity=".45"/>`;
    s += `</g>`;
    if (W > 520) s += `<text x="${x}" y="${(base(x) + g + 36).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" opacity=".7">${SOLFA[i]}</text>`;
    s += `</g>`;
  });
  staff.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}
const staffRO = new ResizeObserver(drawStaff);
staffRO.observe(staff);
staff.addEventListener('pointerdown', e => {
  const n = e.target.closest('.note'); if (n) hitNote(+n.dataset.i);
});
staff.addEventListener('keydown', e => {
  const n = e.target.closest('.note');
  if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); hitNote(+n.dataset.i); }
});

/* ---------- toetsenbord ---------- */
addEventListener('keydown', e => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.closest('input,textarea,select')) return;
  const i = KEYS.indexOf(e.key.toLowerCase());
  if (i > -1) hitNote(i);
});

/* ---------- liedjes ---------- */
function parse(mel) {
  return mel.split('|').map(bar => bar.trim().split(/\s+/).filter(Boolean).map(tok => {
    const [n, d] = tok.split(':');
    return {n, beats: d ? parseFloat(d) : 1};
  }));
}
const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>';
const STOP = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
const songsEl = $('#songs');
songsEl.innerHTML = (window.LIEDJES || []).map((s, si) => {
  const bars = s.melodie ? parse(s.melodie) : [];
  let k = 0;
  const strip = bars.map(b => `<span class="bar">${b.map(x => {
    const rest = x.n === '_', w = x.beats >= 4 ? ' w4' : x.beats >= 2 ? ' w2' : x.beats < 1 ? ' wh' : '';
    return rest ? `<span class="dot rest${w}" data-k="${k++}"></span>`
      : `<span class="dot${w}" data-k="${k++}" style="--c:${NOTES[x.n] ? col(x.n) : '#ccc'}">${esc(NOTES[x.n] ? NOTES[x.n].label : x.n)}</span>`;
  }).join('')}</span>`).join('');
  return `<article class="song" data-s="${si}">
    <div class="song-head">
      ${s.melodie ? `<button class="play" aria-pressed="false" aria-label="Speel ${esc(s.titel)}">${PLAY}</button>` : ''}
      <div><h3>${esc(s.titel)}</h3><p class="meta">${esc(s.info || '')}${s.tempo ? ` · ${esc(s.tempo)} bpm` : ''}</p></div>
    </div>
    ${s.audio ? `<audio controls preload="none" src="${esc(s.audio)}"></audio>` : ''}
    ${s.melodie ? `<div class="strip" aria-label="Noten van ${esc(s.titel)}">${strip}</div>` : ''}
  </article>`;
}).join('');

let current = null;
function stopSong() {
  if (!current) return;
  current.timers.forEach(clearTimeout);
  current.bus.gain.setTargetAtTime(0, ctx.currentTime, .02);
  const b = current.bus; setTimeout(() => b.disconnect(), 300);
  current.done();
  current = null;
}
/* speelt een liedje af; onNote(noot, k) wordt per noot aangeroepen */
function playMelody(song, onNote, done) {
  stopSong();
  ac();
  const bus = ctx.createGain(); bus.connect(master);
  const beat = 60 / (song.tempo || 100);
  const timers = [];
  let t = ctx.currentTime + .15, k = 0;
  const t0 = t;
  parse(song.melodie).flat().forEach(x => {
    const dur = x.beats * beat, at = t, idx = k++;
    if (x.n !== '_' && NOTES[x.n]) tone(NOTES[x.n].f, at, Math.min(dur * .95, 1.2), bus);
    timers.push(setTimeout(() => onNote(x.n, idx), (at - t0 + .15) * 1000));
    t += dur;
  });
  timers.push(setTimeout(stopSong, (t - t0 + .4) * 1000));
  current = {bus, timers, done};
}
function playSong(card) {
  const dots = card.querySelectorAll('.dot');
  const btn = card.querySelector('.play');
  playMelody(LIEDJES[+card.dataset.s], (n, k) => {
    card.querySelectorAll('.dot.on').forEach(d => d.classList.remove('on'));
    dots[k].classList.add('on');
  }, () => {
    card.querySelectorAll('.dot.on').forEach(d => d.classList.remove('on'));
    btn.setAttribute('aria-pressed', 'false'); btn.innerHTML = PLAY;
  });
  btn.setAttribute('aria-pressed', 'true'); btn.innerHTML = STOP;
  current.key = card;
}
songsEl.addEventListener('click', e => {
  const btn = e.target.closest('.play'); if (!btn) return;
  const card = btn.closest('.song');
  const same = current && current.key === card;
  stopSong();
  if (!same) playSong(card);
});
/* hero-knop: Vader Jacob laat de noten op de golvende balk dansen */
const heroPlay = $('#heroPlay');
heroPlay.addEventListener('click', () => {
  const same = current && current.key === heroPlay;
  stopSong();
  if (same) return;
  const song = LIEDJES[0];
  playMelody(song, n => {
    const i = n === 'G,' ? 4 : SCALE.indexOf(n);
    if (i > -1) flash(document.querySelector(`#staff .note[data-i="${i}"]`));
  }, () => {
    heroPlay.setAttribute('aria-pressed', 'false');
    heroPlay.innerHTML = `<span class="pi" aria-hidden="true">▶</span> Speel ${esc(song.titel)}`;
  });
  current.key = heroPlay;
  heroPlay.setAttribute('aria-pressed', 'true');
  heroPlay.innerHTML = `<span class="pi" aria-hidden="true">■</span> Stop`;
});
$('#legend').innerHTML = SCALE.slice(0, 7).map((n, i) => `<span><i style="--c:${col(n)}"></i>${n} · ${SOLFA[i]}</span>`).join('');

/* ---------- lesplannen ---------- */
const plansEl = $('#plans');
const NOTE_ICON = () => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M17 29V9l14-4v19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="12.5" cy="29" rx="5" ry="3.8" fill="currentColor"/><ellipse cx="26.5" cy="24.5" rx="5" ry="3.8" fill="currentColor"/></svg>`;
const groepTxt = g => g.replace('-', '–');
let filter = 'alle';
function renderPlans() {
  const list = (window.LESPLANNEN || []).map((p, i) => ({p, i})).filter(({p}) => filter === 'alle' || p.groep === filter);
  plansEl.innerHTML = list.length ? list.map(({p, i}) => `
    <article class="plan" style="--c:var(--n${esc(p.kleur || 'G')})">
      <div class="plan-top"><span class="g"><small>Groep</small>${esc(groepTxt(p.groep))}</span>${NOTE_ICON()}</div>
      <div class="plan-body">
        <h3>${esc(p.titel)}</h3>
        <p>${esc(p.kort)}</p>
        <div class="tags"><span class="tag">${esc(p.thema)}</span><span class="tag">${esc(p.duur)} min</span></div>
      </div>
      <button class="btn btn-ink" data-i="${i}">Open les</button>
    </article>`).join('')
    : `<p class="empty">Voor deze groep staan nog geen lessen online.</p>`;
}
renderPlans();
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  filter = b.dataset.g;
  document.querySelectorAll('#filters .chip').forEach(c => c.classList.toggle('on', c === b));
  renderPlans();
});
const dlg = $('#plan'), body = $('#planBody');
function planHTML(p) {
  return `<div class="dlg-top" style="--c:var(--n${esc(p.kleur || 'G')})">
      <p>Groep ${esc(groepTxt(p.groep))} · ${esc(p.thema)} · ${esc(p.duur)} minuten</p>
      <h2 id="plan-title">${esc(p.titel)}</h2>
    </div>
    <div class="dlg-main" style="--c:var(--n${esc(p.kleur || 'G')})">
      <h4>Lesdoel</h4><p>${esc(p.doel)}</p>
      <h4>Materiaal</h4><ul>${p.materiaal.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
      <h4>Zo pak je het aan</h4><ol class="steps">${p.stappen.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol>
      ${p.tip ? `<p class="tip"><b>Tip:</b> ${esc(p.tip)}</p>` : ''}
      <div class="dlg-act">
        <button class="btn btn-ink" data-act="print">Print deze les</button>
        ${p.pdf ? `<a class="btn btn-line" href="${esc(p.pdf)}" download>Download PDF</a>` : ''}
        <button class="btn btn-line" data-act="close">Sluiten</button>
      </div>
    </div>
    <button class="x" data-act="close" aria-label="Sluiten">×</button>`;
}
plansEl.addEventListener('click', e => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  body.innerHTML = planHTML(LESPLANNEN[+b.dataset.i]);
  dlg.showModal();
  dlg.scrollTop = 0;
  $('.x', body).focus({preventScroll: true});
});
dlg.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const a = e.target.closest('[data-act]'); if (!a) return;
  if (a.dataset.act === 'close') dlg.close();
  if (a.dataset.act === 'print') {
    $('#printArea').innerHTML = body.innerHTML;
    dlg.close();
    window.print();
  }
});
addEventListener('afterprint', () => { $('#printArea').innerHTML = ''; });

/* ---------- boomwhacker-klavier ---------- */
const tubes = $('#tubes');
tubes.innerHTML = SCALE.map((n, i) => {
  const h = Math.round(100 * NOTES.C.f / NOTES[n].f);   // lengte ~ golflengte
  return `<button class="tube" data-i="${i}" style="--c:${col(n)};--h:${h}%" aria-label="${n.replace("'", ' hoog')} ${SOLFA[i]}">${NOTES[n].label}<small>${SOLFA[i]}</small></button>`;
}).join('');
tubes.addEventListener('pointerdown', e => {
  const t = e.target.closest('.tube'); if (t) hitNote(+t.dataset.i);
});
tubes.addEventListener('keydown', e => {
  const t = e.target.closest('.tube');
  if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); hitNote(+t.dataset.i); }
});
tubes.addEventListener('click', e => e.preventDefault());

/* ---------- ritmemaker ---------- */
const ROWS = [
  {id: 'bas', naam: 'Bas', c: 'var(--nC)'},
  {id: 'snare', naam: 'Snare', c: 'var(--nD)'},
  {id: 'hihat', naam: 'Hihat', c: 'var(--nE)'},
  {id: 'klap', naam: 'Klap', c: 'var(--nB)'}
];
const PRESETS = {
  Basis: {bas: [0, 4], snare: [], hihat: [0, 2, 4, 6], klap: [2, 6]},
  Pop: {bas: [0, 3, 4], snare: [2, 6], hihat: [0, 1, 2, 3, 4, 5, 6, 7], klap: []},
  Disco: {bas: [0, 2, 4, 6], snare: [], hihat: [1, 3, 5, 7], klap: [2, 6]},
  Hiphop: {bas: [0, 5], snare: [2, 6], hihat: [0, 2, 3, 4, 6], klap: [7]}
};
const grid = {};
const beatEl = $('#beat');
const COUNT = ['1', 'en', '2', 'en', '3', 'en', '4', 'en'];
beatEl.innerHTML = '<span></span>' + COUNT.map(c => `<span class="cnt">${c}</span>`).join('') +
  ROWS.map(r => `<span class="lbl">${r.naam}</span>` + COUNT.map((_, s) =>
    `<button class="cell${s % 2 ? '' : ' q'}" data-r="${r.id}" data-s="${s}" style="--c:${r.c}" aria-pressed="false" aria-label="${r.naam}, tel ${COUNT[s]} (${s + 1})"></button>`).join('')).join('');
function setPattern(p) {
  ROWS.forEach(r => { grid[r.id] = Array.from({length: 8}, (_, s) => p[r.id].includes(s)); });
  beatEl.querySelectorAll('.cell').forEach(c => c.setAttribute('aria-pressed', grid[c.dataset.r][+c.dataset.s]));
}
const presetsEl = $('#presets');
presetsEl.innerHTML = Object.keys(PRESETS).map(k => `<button class="chip${k === 'Pop' ? ' on' : ''}" data-p="${k}">${k}</button>`).join('');
setPattern(PRESETS.Pop);
presetsEl.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  setPattern(PRESETS[b.dataset.p]);
  presetsEl.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
});
beatEl.addEventListener('click', e => {
  const c = e.target.closest('.cell'); if (!c) return;
  const r = c.dataset.r, s = +c.dataset.s;
  grid[r][s] = !grid[r][s];
  c.setAttribute('aria-pressed', grid[r][s]);
  presetsEl.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
  if (grid[r][s] && !seq.on) { ac(); DRUMS[r](ctx.currentTime); }
});
$('#beatClear').addEventListener('click', () => {
  setPattern({bas: [], snare: [], hihat: [], klap: []});
  presetsEl.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
});
const bpm = $('#bpm'), bpmOut = $('#bpmOut');
bpm.addEventListener('input', () => { bpmOut.textContent = bpm.value; });
const seq = {on: false, step: 0, next: 0, timer: 0};
function schedule() {
  const dur = 60 / bpm.value / 2;
  while (seq.next < ctx.currentTime + .12) {
    const s = seq.step, at = seq.next;
    ROWS.forEach(r => { if (grid[r.id][s]) DRUMS[r.id](at); });
    setTimeout(() => {
      if (!seq.on) return;
      beatEl.querySelectorAll('.cell.now').forEach(c => c.classList.remove('now'));
      beatEl.querySelectorAll(`.cell[data-s="${s}"]`).forEach(c => c.classList.add('now'));
    }, Math.max(0, (at - ctx.currentTime) * 1000));
    seq.next += dur; seq.step = (s + 1) % 8;
  }
}
const playBtn = $('#beatPlay');
playBtn.addEventListener('click', () => {
  ac();
  seq.on = !seq.on;
  playBtn.setAttribute('aria-pressed', seq.on);
  playBtn.textContent = seq.on ? '■ Stop' : '▶ Start';
  if (seq.on) { seq.step = 0; seq.next = ctx.currentTime + .06; schedule(); seq.timer = setInterval(schedule, 25); }
  else { clearInterval(seq.timer); beatEl.querySelectorAll('.cell.now').forEach(c => c.classList.remove('now')); }
});

/* ---------- menu, formulier, jaartal ---------- */
const menuBtn = $('.menu-btn'), menu = $('#menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.closest('a')) { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
});
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const naam = f.get('naam').trim(), school = f.get('school').trim();
  const sub = `Bericht via muziekmeesterluc.nl van ${naam}`;
  const txt = `${f.get('bericht').trim()}\n\n${naam}${school ? `\n${school}` : ''}`;
  location.href = `mailto:hallo@muziekmeesterluc.nl?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(txt)}`;
});
$('#year').textContent = new Date().getFullYear();
if (reduced) document.documentElement.classList.add('reduced');
}
