import { lineChart, rangeChart, barChart, html, fmt } from './charts.js';
import * as D from './data.js';
import * as M from './model.js';

const store = {
  get: (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};
const state = {
  units: store.get('units', 'si'),
  theme: store.get('theme', 'auto'),
  hormone: 'T',
  scale: 'log',
  bands: true,
  profiles: M.defaultProfiles(),
  win: null,
  start: 1,
};
const $ = id => document.getElementById(id);
const SLOT = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)'];
const LETTER = ['A', 'B', 'C'];

// ---------------------------------------------------------------- helpers
const unitOf = h => (state.units === 'si' ? D.UNITS[h].si : D.UNITS[h].conv);
function cv(h, v, from) {
  if (v == null) return v;
  const u = D.UNITS[h];
  const si = from === u.si ? v : v * u.factor;
  return state.units === 'si' ? si : si / u.factor;
}
function shortRef(k) {
  const r = D.REFS[k] || M.REFS[k];
  if (!r) return k;
  const y = (r.cite.match(/\b(19|20)\d{2}\b/) || [''])[0];
  let name = r.cite.split('.')[0];
  if (name.endsWith('et al')) name += '.';
  return `${name} ${y}`.trim();
}
function refLink(k) {
  const r = D.REFS[k] || M.REFS[k];
  if (!r) return document.createTextNode(k);
  const href = r.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/` : r.doi ? `https://doi.org/${r.doi}` : '#';
  return html('a', { href, target: '_blank', rel: 'noopener', title: r.cite, text: shortRef(k) });
}
const refLinks = keys => keys.flatMap((k, i) => (i ? ['; ', refLink(k)] : [refLink(k)]));
const BADGE = { strong: 'Strong', moderate: 'Moderate', weak: 'Weak', contested: 'Contested', gap: 'No data' };
const badge = s => html('span', { class: `badge ${s === 'gap' ? 'contested' : s}`, title: 'Evidence strength', text: BADGE[s] || s });
const profileName = (p, i) => `${LETTER[i]} · ${p.sex === 'F' ? 'Woman' : 'Man'}, ${p.age} y`;

// ---------------------------------------------------------------- KPIs
function drawKpis() {
  const items = [
    { value: '3.5×', label: 'Testosterone gap between healthy young men (low vs high end of normal)', note: 'vs ≈1.3× within one man from 8 am to 4 pm', refs: ['travison2017', 'brambilla2009'] },
    { value: '10×', label: 'Estradiol gap between women at the same point (ovulation)', note: 'vs ≈6.5× within a typical cycle', refs: ['anckaert2021'] },
    { value: '≈8×', label: 'Daily cortisol swing, night to morning, in women and men alike', note: 'every day, in healthy adults', refs: ['debono2009'] },
    { value: '13%', label: 'Menstrual cycles that are exactly 28 days', note: 'mean 29.3 ± 5.2 days; ovulation day varies most', refs: ['bull2019'] },
  ];
  $('kpis').replaceChildren(...items.map(t => html('div', { class: 'tile kpi' }, [
    html('div', { class: 'value', text: t.value }),
    html('div', { class: 'label', text: t.label }),
    html('div', { class: 'note' }, [t.note, ' · ', ...refLinks(t.refs)]),
  ])));
}

// ---------------------------------------------------------------- main chart
const hhmm = h => { const t = ((h % 24) + 24) % 24; const H = Math.floor(t + 1e-9); const Mi = Math.round((t - H) * 60) % 60; return `${String(H).padStart(2, '0')}:${String(Mi).padStart(2, '0')}`; };
const dayLabel = x => `Day ${Math.floor(x + 1e-9)}, ${hhmm((x - Math.floor(x + 1e-9)) * 24)}`;

function drawHormoneTabs() {
  $('hormone-tabs').replaceChildren(...Object.entries(M.HORMONES).map(([k, h]) => html('button', {
    type: 'button', role: 'tab', 'aria-pressed': String(k === state.hormone), 'aria-selected': String(k === state.hormone), text: h.name,
    onclick: () => { state.hormone = k; drawHormoneTabs(); drawMain(); },
  })));
}

function clampWindow() {
  const D = M.chartDays(state.profiles);
  state.D = D;
  state.win = Math.min(Math.max(1, state.win ?? D), D);
  state.start = Math.min(Math.max(1, state.start ?? 1), D - state.win + 1);
  const w = $('win'), st = $('start');
  w.max = D; w.value = state.win; $('win-out').textContent = `${state.win} ${state.win === 1 ? 'day' : 'days'}`;
  st.max = D - state.win + 1; st.value = state.start; st.disabled = state.win >= D;
  $('start-out').textContent = state.win >= D ? '—' : `day ${state.start}–${state.start + state.win - 1}`;
  document.querySelectorAll('[data-win]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.win === 'all' ? D : +b.dataset.win) === state.win)));
}

function ticksFor(a, b, win) {
  const step = win <= 1 ? 3 / 24 : win <= 3 ? 6 / 24 : win <= 7 ? 1 : win <= 14 ? 2 : 7;
  const out = [];
  for (let x = a; x < b - 1e-9; x += step) out.push(+x.toFixed(6));
  return out;
}

function drawMain(rebuildProfiles = true) {
  clampWindow();
  const h = state.hormone, H = M.HORMONES[h];
  const u = unitOf(H.unitKey);
  const a = state.start, b = state.start + state.win;
  const series = [], legendItems = [], tableCols = [];
  state.profiles.forEach((p, i) => {
    const s = M.seriesFor(p, h);
    const color = SLOT[p.slot];
    p._s = s;
    const name = profileName(p, i);
    if (s.unavailable) { legendItems.push({ name, color, note: `not drawn: ${s.unavailable}`, missing: true }); return; }
    const sm = s.samples(state.D).filter(o => o.x >= a - 1e-9 && o.x <= b + 1e-9);
    const conv = v => (v == null ? null : cv(H.unitKey, v, s.unit));
    const pts = s.rangeOnly ? [] : sm.map(o => [o.x, conv(o.med)]);
    const twin = series.find(o => o.points.length && o.points.length === pts.length && o.points.every((q, k) => Math.abs(q[1] - pts[k][1]) < 1e-9));
    series.push({ name, color, points: pts, band: state.bands && !twin ? sm.map(o => [o.x, conv(o.lo), conv(o.hi)]) : [], bandName: 'between people', showDots: false, dashed: !!twin });
    legendItems.push({ name, color, dashed: !!twin, note: twin ? `same as ${twin.name.split(' ·')[0]}: lines overlap` : s.dayNote ? s.dayNote : s.rangeOnly ? 'range between people only (no median published)' : s.rhythm ? 'incl. daily rhythm' : 'flat within each day (no established daily rhythm)' });
    tableCols.push({ name, sm, conv, rangeOnly: s.rangeOnly });
  });
  $('chart-title').textContent = `${H.name} · ${u} · ${state.scale === 'log' ? 'log scale' : 'linear scale'} · ${state.win >= state.D ? `whole ${state.D}-day cycle` : `days ${a}–${b - 1}`}`;
  // legend: profiles + what the encodings mean
  $('chart-legend').replaceChildren(
    html('div', { class: 'legend' }, legendItems.map(l => html('span', { class: 'legend-item' + (l.missing ? ' missing' : '') }, [
      html('span', { class: 'key ' + (l.missing || l.dashed ? 'key-line dashed-key' : 'key-line'), style: `--c:${l.color}` }), html('strong', { text: l.name }), html('span', { class: 'muted', text: ` — ${l.note}` }),
    ]))),
    html('div', { class: 'legend enc' }, [
      html('span', { class: 'legend-item' }, [html('span', { class: 'key key-line', style: '--c:var(--text-secondary)' }), 'Line: typical person (median) with this profile']),
      state.bands ? html('span', { class: 'legend-item' }, [html('span', { class: 'key key-rect', style: '--c:var(--text-secondary)' }), 'Shaded: spread between people in this group (percentile range), not within-day change']) : null,
      state.win <= 7 ? html('span', { class: 'legend-item' }, [html('span', { class: 'key key-rect night-key' }), 'Night 23:00–07:00']) : null,
    ]),
  );
  const root = $('chart-month');
  if (!series.length) { root.replaceChildren(html('p', { class: 'muted empty', text: 'No verified data for the selected profiles and hormone.' })); if (rebuildProfiles) drawProfiles(); return; }
  const regions = [];
  if (state.win <= 7) for (let d = Math.floor(a) - 1; d <= b; d++) {
    const from = Math.max(a, d + 23 / 24), to = Math.min(b, d + 1 + 7 / 24);
    if (to > from) regions.push({ from, to });
  }
  const markers = [];
  state.profiles.forEach((p, i) => {
    if (!p._s || p._s.unavailable || p._s.ovulation == null) return;
    for (let x = p._s.ovulation; x <= b; x += p.cycleLen) if (x >= a) markers.push({ x, label: `ovulation ${LETTER[i]}` });
  });
  // data table: within-day range of the typical (median) level, per day
  const days = [];
  for (let d = Math.floor(a); d < b; d++) days.push(d);
  const rows = days.map(d => [`Day ${d}`, ...tableCols.map(c => {
    const inDay = c.sm.filter(o => o.x >= d && o.x < d + 1);
    if (!inDay.length) return '';
    if (c.rangeOnly) return `${fmt(c.conv(inDay[0].lo))}–${fmt(c.conv(inDay[0].hi))} (range)`;
    const v = inDay.map(o => c.conv(o.med));
    const lo = Math.min(...v), hi = Math.max(...v);
    return Math.abs(hi - lo) / hi < 0.005 ? fmt(lo) : `${fmt(lo)}–${fmt(hi)}`;
  })]);
  lineChart(root, {
    series, legend: false, regions, markers,
    x: { domain: [a, b], ticks: ticksFor(a, b, state.win), format: x => (Math.abs(x - Math.round(x)) < 1e-6 ? `Day ${Math.round(x)}` : hhmm((x - Math.floor(x)) * 24)) },
    y: { log: state.scale === 'log' },
    unit: u, height: 360,
    xLabel: dayLabel,
    aria: `${H.name} over ${state.win} days for ${series.length} profiles`,
    customTable: { head: ['Day', ...tableCols.map(c => `${c.name}: typical level over the day (${u})`)], rows },
  });
  if (rebuildProfiles) drawProfiles();
}

// ---------------------------------------------------------------- profiles (below the chart)
function drawProfiles() {
  const cards = state.profiles.map((p, i) => profileCard(p, i));
  if (state.profiles.length < 3) cards.push(html('button', { type: 'button', class: 'profile add', onclick: addProfile }, [html('span', { class: 'plus', text: '+' }), 'Add a person to compare']));
  $('profiles').replaceChildren(...cards);
}
function addProfile() {
  const used = new Set(state.profiles.map(p => p.slot));
  const slot = [0, 1, 2].find(s => !used.has(s));
  state.profiles.push(M.newProfile(slot));
  drawMain();
}
function removeProfile(i) { state.profiles.splice(i, 1); drawMain(); }

function profileCard(p, i) {
  const color = SLOT[p.slot];
  const update = (k, v) => { p[k] = v; if (k === 'sex') Object.assign(p, M.resetForSex(p)); drawMain(); };
  const controls = M.CONTROLS[p.sex].filter(c => !c.hideIf || !c.hideIf(p)).map(c => {
    if (c.type === 'range') {
      const out = html('output', { text: `${p[c.key]} ${c.unit}` });
      const input = html('input', { type: 'range', min: c.min, max: c.max, step: 1, value: p[c.key], 'aria-label': `${c.label}, person ${LETTER[i]}` });
      input.addEventListener('input', e => { p[c.key] = +e.target.value; out.textContent = `${p[c.key]} ${c.unit}`; drawChartOnly(); });
      input.addEventListener('change', () => drawMain());
      return html('div', { class: 'ctl2' }, [html('div', { class: 'ctl2-top' }, [html('span', { class: 'ctl-label', text: c.label }), out]), input]);
    }
    return html('div', { class: 'ctl2' }, [
      html('span', { class: 'ctl-label', text: c.label }),
      html('div', { class: 'seg seg-sm seg-wrap', role: 'group', 'aria-label': `${c.label}, person ${LETTER[i]}` }, c.options.map(([v, t]) => html('button', {
        type: 'button', 'aria-pressed': String(p[c.key] === v), text: t, onclick: () => update(c.key, v),
      }))),
    ]);
  });
  const s = p._s || { adj: [], notes: [] };
  const items = [...(s.adj || []), ...(s.notes || [])];
  return html('div', { class: 'profile', style: `--c:${color}` }, [
    html('div', { class: 'profile-head' }, [
      html('span', { class: 'profile-dot' }),
      html('strong', { text: `Person ${LETTER[i]}` }),
      html('div', { class: 'seg seg-sm', role: 'group', 'aria-label': `Sex, person ${LETTER[i]}` }, [['F', 'Woman'], ['M', 'Man']].map(([v, t]) => html('button', {
        type: 'button', 'aria-pressed': String(p.sex === v), text: t, onclick: () => update('sex', v),
      }))),
      state.profiles.length > 1 ? html('button', { type: 'button', class: 'x', 'aria-label': `Remove person ${LETTER[i]}`, text: '×', onclick: () => removeProfile(i) }) : null,
    ]),
    ...controls,
    html('details', { class: 'applied' }, [
      html('summary', { text: `What is drawn and why (${items.length})` }),
      html('ul', { class: 'adj-list' }, items.map(a => html('li', {}, [badge(a.strength), ' ', html('span', { text: a.text }), a.refs?.length ? html('span', { class: 'muted' }, [' · ', ...refLinks(a.refs)]) : null]))),
    ]),
  ]);
}
let raf = 0;
function drawChartOnly() { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => drawMain(false)); }

// ---------------------------------------------------------------- secondary panels
function drawSecondary() {
  const rows = [
    { label: 'Cortisol', sub: 'within one day (everyone)', v: 7.75, atLeast: true, kind: 'within', ref: 'debono2009' },
    { label: 'Estradiol', sub: 'within one cycle (median)', v: 6.5, kind: 'within', ref: 'anckaert2021' },
    { label: 'Estradiol', sub: 'between women at ovulation', v: 10.0, kind: 'between', ref: 'anckaert2021' },
    { label: 'Testosterone', sub: 'within one day, men 30–40 (8 am→4 pm)', lo: 1.25, v: 1.33, kind: 'within', ref: 'brambilla2009' },
    { label: 'Testosterone', sub: 'between healthy young men', v: 3.5, kind: 'between', ref: 'travison2017' },
    { label: 'Testosterone', sub: 'between women', v: 3.1, kind: 'between', ref: 'braunstein2011' },
    { label: 'Progesterone', sub: 'within one cycle (median)', v: 208, atLeast: true, kind: 'within', ref: 'anckaert2021' },
    { label: 'Progesterone', sub: 'between women, mid-luteal', v: 4.4, kind: 'between', ref: 'anckaert2021' },
  ];
  const lab = r => (r.atLeast ? '≥ ' : '') + (r.lo != null ? `${fmt(r.lo)}–${fmt(r.hi)}×` : `${fmt(r.mid)}×`);
  rangeChart($('chart-fold'), {
    rows: rows.map(r => ({ label: r.label, sub: r.sub, mid: r.lo ? null : r.v, lo: r.lo ?? null, hi: r.lo ? r.v : null, atLeast: r.atLeast, color: r.kind === 'within' ? 'var(--series-1)' : 'var(--series-2)', note: `${r.kind === 'within' ? 'Within one person' : 'Between people'} · ${shortRef(r.ref)}` })),
    legendItems: [{ name: 'Within one person', color: 'var(--series-1)' }, { name: 'Between people', color: 'var(--series-2)' }],
    x: { domain: [1, 300], log: true, ticks: [1, 3, 10, 30, 100, 300], format: v => `${v}×` },
    stemFrom: 1, labelWidth: 150, rightPad: 56, valueLabel: lab, tipValue: lab,
    tableHead: ['Hormone', 'Comparison', 'Fold', 'Source'],
    tableRow: r => [r.label, r.sub, lab(r), r.note],
  });

  const ev = D.EVENT_BARS.filter(r => !(r.label.includes('40% VO') || r.label.includes('60% VO') || (r.label.startsWith('Heavy alcohol') && r.hormone === 'CORT')));
  barChart($('chart-events'), {
    rows: ev.map(r => ({ label: r.label, sub: `${r.hormone === 'T' ? 'testosterone' : 'cortisol'} · ${r.who}`, subShort: r.hormone === 'T' ? 'testosterone' : 'cortisol', value: r.v, lo: r.lo, hi: r.hi, text: r.text, color: r.hormone === 'T' ? 'var(--series-1)' : 'var(--series-2)', note: shortRef(r.ref) })),
    legendItems: [{ name: 'Cortisol', color: 'var(--series-2)', kind: 'bar' }, { name: 'Testosterone', color: 'var(--series-1)', kind: 'bar' }],
    x: { domain: [-30, 110], ticks: [-25, 0, 50, 100], format: v => (v > 0 ? '+' : '') + v + '%' },
    labelWidth: 170, rightPad: 70, tipValue: r => r.text,
    tableHead: ['Event', 'Measure', 'Change', 'Source'],
    tableRow: r => [r.label, r.sub, r.text, r.note],
  });

  const T = [
    { s: 'moderate', t: 'Most women show no consistent mood change tied to cycle phase: in 47 daily-rating studies, 18 found no link and 7 a premenstrual-only link.', refs: ['romans2012'] },
    { s: 'moderate', t: 'Confirmed PMDD affects about 1.6–3.2%. In experiments, normal hormone levels triggered symptoms only in women with PMS: the difference is sensitivity, not levels.', refs: ['reilly2024', 'schmidt1998'] },
    { s: 'strong', t: 'Testosterone barely predicts aggression (r = 0.05); giving testosterone had no significant effect.', refs: ['geniole2020'] },
    { s: 'gap', t: '"Men are steadier because they have no cycle" has not been tested directly: no study comparing day-to-day mood of women and men was found.', refs: [] },
    { s: 'moderate', t: 'A blood level is not the active dose: only ~2% of testosterone and ~4% of cortisol circulate free.', refs: ['freehormone2021'] },
  ];
  $('takeaways').replaceChildren(...T.map(x => html('li', {}, [badge(x.s), html('span', { text: ' ' + x.t + ' ' }), x.refs.length ? html('span', { class: 'muted small' }, refLinks(x.refs)) : null])));
}

// ---------------------------------------------------------------- controls
function syncControls() {
  document.querySelectorAll('[data-units]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.units === state.units)));
  document.querySelectorAll('[data-scale]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scale === state.scale)));
}
function applyTheme() {
  const root = document.documentElement;
  if (state.theme === 'auto') delete root.dataset.theme; else root.dataset.theme = state.theme;
  $('theme-toggle').textContent = `Theme: ${state.theme}`;
}
document.querySelectorAll('[data-units]').forEach(b => b.addEventListener('click', () => { state.units = b.dataset.units; store.set('units', state.units); syncControls(); drawMain(false); }));
document.querySelectorAll('[data-scale]').forEach(b => b.addEventListener('click', () => { state.scale = b.dataset.scale; syncControls(); drawMain(false); }));
$('show-bands').addEventListener('change', e => { state.bands = e.target.checked; drawMain(false); });
$('theme-toggle').addEventListener('click', () => { state.theme = { auto: 'light', light: 'dark', dark: 'auto' }[state.theme]; store.set('theme', state.theme); applyTheme(); });
document.querySelectorAll('[data-win]').forEach(b => b.addEventListener('click', () => {
  state.win = b.dataset.win === 'all' ? state.D : +b.dataset.win;
  if (state.win < state.D && state.start === 1 && state.win <= 7) state.start = 1;
  drawMain(false);
}));
$('win').addEventListener('input', e => { state.win = +e.target.value; drawChartOnly(); });
$('start').addEventListener('input', e => { state.start = +e.target.value; drawChartOnly(); });

applyTheme();
syncControls();
drawKpis();
drawHormoneTabs();
drawMain();
drawSecondary();
