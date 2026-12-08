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
  hormone: 'E2',
  scale: 'log',
  bands: true,
  profiles: M.defaultProfiles(),
  open: 0,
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
function drawHormoneTabs() {
  $('hormone-tabs').replaceChildren(...Object.entries(M.HORMONES).map(([k, h]) => html('button', {
    type: 'button', role: 'tab', 'aria-pressed': String(k === state.hormone), 'aria-selected': String(k === state.hormone), text: h.name,
    onclick: () => { state.hormone = k; drawHormoneTabs(); drawMain(); },
  })));
}

function drawMain() {
  const h = state.hormone;
  const H = M.HORMONES[h];
  const u = unitOf(H.unitKey);
  const series = [];
  const adjustments = [];
  state.profiles.forEach((p, i) => {
    const s = M.seriesFor(p, h);
    const color = SLOT[p.slot];
    adjustments.push({ p, i, s, color });
    if (s.unavailable) return;
    series.push({
      name: profileName(p, i) + (s.short ? ` (${s.short})` : ''),
      color,
      points: s.points.map(([x, v]) => [x, cv(H.unitKey, v, s.unit)]),
      band: state.bands ? s.band.map(([x, lo, hi]) => [x, cv(H.unitKey, lo, s.unit), cv(H.unitKey, hi, s.unit)]) : [],
      bandName: s.bandName,
      showDots: s.points.length <= 20,
    });
  });
  $('chart-title').textContent = `${H.name} · ${u} · ${state.scale === 'log' ? 'log scale' : 'linear scale'}`;
  const root = $('chart-month');
  if (!series.length) {
    root.replaceChildren(html('p', { class: 'muted', text: 'No data for the selected profiles and hormone.' }));
  } else {
    lineChart(root, {
      series,
      x: { domain: [1, M.DAYS], ticks: [1, 7, 14, 21, 28, 35].filter(d => d <= M.DAYS), format: d => `day ${d}` },
      y: { log: state.scale === 'log' },
      unit: u,
      height: 380,
      xLabel: x => `Day ${fmt(x)}`,
      table: { xHeader: 'Day' },
      aria: `${H.name} over ${M.DAYS} days for ${series.length} profiles`,
    });
  }
  drawAdjustments(adjustments);
}

function drawAdjustments(list) {
  $('adjustments').replaceChildren(...list.map(({ p, i, s, color }) => html('div', { class: 'adj' }, [
    html('div', { class: 'adj-head' }, [html('span', { class: 'key key-line', style: `--c:${color}` }), html('strong', { text: profileName(p, i) })]),
    s.unavailable ? html('p', { class: 'small muted', text: s.unavailable }) : null,
    html('ul', { class: 'adj-list' }, [
      ...s.adjustments.map(a => html('li', {}, [
        badge(a.strength), ' ', html('span', { text: a.text }), a.refs?.length ? html('span', { class: 'muted' }, [' · ', ...refLinks(a.refs)]) : null,
      ])),
      ...(s.notes || []).map(n => html('li', { class: 'muted' }, [badge(n.strength || 'gap'), ' ', n.text, n.refs?.length ? html('span', {}, [' · ', ...refLinks(n.refs)]) : null])),
    ]),
  ])));
}

// ---------------------------------------------------------------- profiles panel
function drawProfiles() {
  $('profiles').replaceChildren(...state.profiles.map((p, i) => profileCard(p, i)));
  $('add-profile').hidden = state.profiles.length >= 3;
}

function removeProfile(i) {
  state.profiles.splice(i, 1);
  if (state.open >= state.profiles.length) state.open = state.profiles.length - 1;
  drawProfiles(); drawMain();
}

function profileCard(p, i) {
  const color = SLOT[p.slot];
  const update = (k, v) => { p[k] = v; if (k === 'sex') Object.assign(p, M.resetForSex(p)); drawProfiles(); drawMain(); };
  const controls = M.CONTROLS[p.sex].filter(c => !c.hideIf || !c.hideIf(p)).map(c => {
    if (c.type === 'range') {
      const out = html('output', { text: `${p[c.key]}${c.unit ? ' ' + c.unit : ''}` });
      const input = html('input', { type: 'range', min: c.min, max: c.max, step: c.step || 1, value: p[c.key], 'aria-label': `${c.label}, profile ${LETTER[i]}` });
      input.addEventListener('input', e => { p[c.key] = +e.target.value; out.textContent = `${p[c.key]}${c.unit ? ' ' + c.unit : ''}`; drawMain(); });
      input.addEventListener('change', () => drawProfiles());
      return html('label', { class: 'ctl' }, [html('span', { class: 'ctl-label', text: c.label }), input, out]);
    }
    return html('div', { class: 'ctl' }, [
      html('span', { class: 'ctl-label', text: c.label }),
      html('div', { class: 'seg seg-sm', role: 'group', 'aria-label': `${c.label}, profile ${LETTER[i]}` }, c.options.map(([v, t]) => html('button', {
        type: 'button', 'aria-pressed': String(p[c.key] === v), text: t, onclick: () => update(c.key, v),
      }))),
    ]);
  });
  const open = state.open === i;
  const toggle = () => { state.open = open ? -1 : i; drawProfiles(); };
  if (!open) {
    return html('div', { class: 'profile collapsed', style: `--c:${color}` }, [
      html('div', { class: 'profile-head' }, [
        html('span', { class: 'profile-dot' }),
        html('strong', { text: `${LETTER[i]} · ${p.sex === 'F' ? 'Woman' : 'Man'}` }),
        html('button', { type: 'button', class: 'iconbtn edit', text: 'Edit', 'aria-expanded': 'false', onclick: toggle }),
        state.profiles.length > 1 ? html('button', { type: 'button', class: 'x', 'aria-label': `Remove profile ${LETTER[i]}`, text: '×', onclick: () => removeProfile(i) }) : null,
      ]),
      html('div', { class: 'profile-sum', text: M.summary(p) }),
    ]);
  }
  return html('div', { class: 'profile', style: `--c:${color}` }, [
    html('div', { class: 'profile-head' }, [
      html('span', { class: 'profile-dot' }),
      html('strong', { text: LETTER[i] }),
      html('div', { class: 'seg seg-sm', role: 'group', 'aria-label': `Sex, profile ${LETTER[i]}` }, [['F', 'Woman'], ['M', 'Man']].map(([v, t]) => html('button', {
        type: 'button', 'aria-pressed': String(p.sex === v), text: t, onclick: () => update('sex', v),
      }))),
      html('button', { type: 'button', class: 'iconbtn edit', text: 'Done', 'aria-expanded': 'true', onclick: toggle }),
      state.profiles.length > 1 ? html('button', { type: 'button', class: 'x', 'aria-label': `Remove profile ${LETTER[i]}`, text: '×', onclick: () => removeProfile(i) }) : null,
    ]),
    ...controls,
  ]);
}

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
document.querySelectorAll('[data-units]').forEach(b => b.addEventListener('click', () => { state.units = b.dataset.units; store.set('units', state.units); syncControls(); drawMain(); }));
document.querySelectorAll('[data-scale]').forEach(b => b.addEventListener('click', () => { state.scale = b.dataset.scale; syncControls(); drawMain(); }));
$('show-bands').addEventListener('change', e => { state.bands = e.target.checked; drawMain(); });
$('theme-toggle').addEventListener('click', () => { state.theme = { auto: 'light', light: 'dark', dark: 'auto' }[state.theme]; store.set('theme', state.theme); applyTheme(); });
$('add-profile').addEventListener('click', () => {
  const used = new Set(state.profiles.map(p => p.slot));
  const slot = [0, 1, 2].find(s => !used.has(s));
  state.profiles.push(M.newProfile(slot));
  state.open = state.profiles.length - 1;
  drawProfiles(); drawMain();
});

applyTheme();
syncControls();
drawKpis();
drawHormoneTabs();
drawProfiles();
drawMain();
drawSecondary();
