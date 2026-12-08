import { lineChart, rangeChart, barChart, html, fmt, tableDetails } from './charts.js';
import * as D from './data.js';

const store = {
  get: (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};
const state = { units: store.get('units', 'si'), scale: 'lin', theme: store.get('theme', 'auto'), event: 'Sleep' };
const $ = id => document.getElementById(id);

// ---------------------------------------------------------------- units
const unitOf = h => (state.units === 'si' ? D.UNITS[h].si : D.UNITS[h].conv);
function cv(h, v, from) {
  if (v == null) return v;
  const u = D.UNITS[h];
  const si = from === u.si ? v : v * u.factor;
  return state.units === 'si' ? si : si / u.factor;
}
const withUnit = (h, v, from) => `${fmt(cv(h, v, from))} ${unitOf(h)}`;

// ---------------------------------------------------------------- references
const refKeys = Object.keys(D.REFS).sort((a, b) => D.REFS[a].cite.localeCompare(D.REFS[b].cite));
const refNum = Object.fromEntries(refKeys.map((k, i) => [k, i + 1]));
function shortRef(k) {
  const r = D.REFS[k];
  const y = (r.cite.match(/\b(19|20)\d{2}\b/) || [''])[0];
  let name = r.cite.split('.')[0];
  if (name.endsWith('et al')) name += '.';
  return `${name} ${y}`.trim();
}
function refLinks(keys, sep = '; ') {
  const out = [];
  keys.forEach((k, i) => {
    if (!D.REFS[k]) return;
    if (i) out.push(sep);
    out.push(html('a', { href: `#ref-${k}`, text: shortRef(k) }));
  });
  return out;
}
function renderCitations() {
  document.querySelectorAll('sup.cite[data-cite]').forEach(el => {
    const keys = el.dataset.cite.split(/\s+/).filter(k => D.REFS[k]);
    el.replaceChildren('[', ...keys.flatMap((k, i) => [i ? ', ' : '', html('a', { href: `#ref-${k}`, title: shortRef(k), text: String(refNum[k]) })]), ']');
  });
  document.querySelectorAll('[data-src]').forEach(el => {
    const keys = el.dataset.src.split(/\s+/);
    el.replaceChildren(keys.length > 1 ? 'Sources: ' : 'Source: ', ...refLinks(keys));
  });
  $('refs').replaceChildren(...refKeys.map(k => {
    const r = D.REFS[k];
    return html('li', { id: `ref-${k}` }, [
      `${r.cite}. ${r.what}. `,
      r.pmid ? html('a', { href: `https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`, text: `PubMed ${r.pmid}` }) : null,
      r.pmid && r.doi ? ' · ' : null,
      r.doi ? html('a', { href: `https://doi.org/${r.doi}`, text: 'DOI' }) : null,
    ]);
  }));
}

const BADGE = { strong: 'Strong evidence', moderate: 'Moderate evidence', weak: 'Weak evidence', contested: 'Contested', gap: 'Evidence gap' };
const badge = s => html('span', { class: `badge ${s === 'gap' ? 'contested' : s}`, text: BADGE[s] || s });

function tiles(root, items) {
  root.replaceChildren(...items.map(t => html('div', { class: 'tile' }, [
    html('div', { class: 'label', text: t.label }),
    html('div', { class: 'value', text: t.value }),
    html('div', { class: 'note' }, [t.note || '', t.refs ? ' · ' : '', ...(t.refs ? refLinks(t.refs) : [])]),
  ])));
}

// ---------------------------------------------------------------- 1. compare
function drawCompare() {
  const e2 = unitOf('E2');
  rangeChart($('chart-e2-compare'), {
    rows: D.E2_SAME_ASSAY.map(r => ({
      label: r.label, sub: r.sub,
      lo: r.lo == null ? null : cv('E2', r.lo, 'pmol/L'), hi: cv('E2', r.hi, 'pmol/L'),
      openLow: r.openLow, color: r.group === 'men' ? 'var(--men)' : 'var(--women)',
      note: r.group === 'post' ? 'Upper limit only (values below the reporting limit).' : 'Reference interval as reported.',
    })),
    legendItems: [{ name: 'Women', color: 'var(--women)' }, { name: 'Men', color: 'var(--men)' }],
    x: { domain: state.units === 'si' ? [5, 5000] : [1, 1500], log: true },
    labelWidth: 220,
    tipValue: r => (r.openLow ? `< ${fmt(r.hi)} ${e2}` : `${fmt(r.lo)}–${fmt(r.hi)} ${e2}`),
    tableHead: ['Group', `Low (${e2})`, `High (${e2})`],
    tableRow: r => [`${r.label} (${r.sub})`, r.openLow ? '—' : fmt(r.lo), (r.openLow ? '< ' : '') + fmt(r.hi)],
  });
  const t = unitOf('T');
  rangeChart($('chart-t-compare'), {
    rows: D.T_RANGES.map(r => ({
      label: r.label, sub: r.sub, lo: cv('T', r.lo, 'ng/dL'), hi: cv('T', r.hi, 'ng/dL'), mid: r.mid ? cv('T', r.mid, 'ng/dL') : null,
      color: r.group === 'men' ? 'var(--men)' : 'var(--women)', note: shortRef(r.ref) + (r.mid ? ' · dot = median' : ''),
    })),
    legendItems: [{ name: 'Women', color: 'var(--women)' }, { name: 'Men', color: 'var(--men)' }],
    x: { domain: state.units === 'si' ? [0.2, 50] : [5, 1500], log: true },
    labelWidth: 220,
    tipValue: r => `${fmt(r.lo)}–${fmt(r.hi)} ${t}` + (r.mid ? ` (median ${fmt(r.mid)})` : ''),
    tableHead: ['Group', `Low (${t})`, `Median (${t})`, `High (${t})`, 'Source'],
    tableRow: r => [`${r.label} (${r.sub})`, fmt(r.lo), r.mid ? fmt(r.mid) : '', fmt(r.hi), r.note],
  });
}

// ---------------------------------------------------------------- 2. daily
const hhmm = h => { const t = ((h % 24) + 24) % 24; const H = Math.floor(t); const M = Math.round((t - H) * 60); return `${String(H).padStart(2, '0')}:${String(M).padStart(2, '0')}`; };
function drawDaily() {
  const c = D.CORTISOL_DAY;
  const u = unitOf('CORT');
  const P = (o) => cv('CORT', o, 'µg/dL');
  lineChart($('chart-cortisol'), {
    series: [{
      name: 'Healthy adults, n = 33', color: 'var(--series-1)', line: false, bandName: '95% reference range',
      points: [[c.nadir.x, P(c.nadir.v)], [c.peak.x, P(c.peak.v)]],
      whiskers: [[c.nadir.x, P(c.nadir.lo), P(c.nadir.hi)], [c.peak.x, P(c.peak.lo), P(c.peak.hi)]],
    }],
    regions: [{ from: c.quiescent[0], to: c.quiescent[1], label: 'below 24-h average' }],
    x: { domain: [18, 42], ticks: [18, 21, 24, 27, 30, 33, 36, 39, 42], format: hhmm },
    y: { domain: [0, P(22)] },
    unit: u, height: 250,
    xLabel: x => (Math.abs(x - c.nadir.x) < 1e-6 ? 'Nadir ~00:18 (reported as < 2 µg/dL)' : 'Peak ~08:32 (95% CI of timing 07:59–09:05)'),
    note: 'Only the published rhythm parameters are drawn; between them cortisol falls gradually through the day and rises in the early morning. The shaded window is when cortisol is below its 24-h average (19:43–05:31).',
    customTable: {
      head: ['Parameter', 'Time', `Value (${u})`, '95% reference range'],
      rows: [
        ['Nadir', '00:18 (CI 23:39–00:58)', '< ' + fmt(P(2)), `${fmt(P(1.5))}–${fmt(P(2.5))}`],
        ['Peak (acrophase)', '08:32 (CI 07:59–09:05)', fmt(P(15.5)), `${fmt(P(11.7))}–${fmt(P(20.6))}`],
        ['Below 24-h mean', '19:43–05:31', '', ''],
      ],
    },
  });
  tiles($('tiles-t-daily'), [
    { label: 'Lower at 16:00 than at 08:00, men aged 30–40', value: '20–25%', note: '≈10% at age 70; n = 66', refs: ['brambilla2009'] },
    { label: 'Fall from morning peak to trough in every man sampled every 30 min', value: '≥ 43%', note: 'n = 18; peak 07:00–07:30', refs: ['diver2003'] },
    { label: 'Men with a low afternoon value (< ' + withUnit('T', 300, 'ng/dL') + ') but normal values at all 3 morning visits', value: '17 of 66', note: 'why testosterone is tested in the morning', refs: ['brambilla2009'] },
    { label: 'LH pulses per day, which drive testosterone release', value: '≈ 13', note: 'n = 7, sampled every 10 min', refs: ['gross1985'] },
    { label: 'Gap between two measurements of the same man, days or months apart, exceeded half the time', value: '18–28%', note: 'pooled across hormones; n = 132', refs: ['brambilla2007'] },
  ]);
}

// ---------------------------------------------------------------- 3. cycle
const PH_NARROW = ['EF', 'MF', 'LF', 'Ov', 'EL', 'ML', 'LL'];
function drawCycle() {
  for (const h of ['E2', 'P4', 'LH']) {
    const d = D.CYCLE[h];
    const u = unitOf(h);
    lineChart($(`chart-cycle-${h}`), {
      series: [{
        name: 'Median', color: 'var(--women)', bandName: '5th–95th pct',
        points: d.med.map((v, i) => [i, cv(h, v, d.unit)]),
        band: d.lo.map((v, i) => [i, cv(h, v, d.unit), cv(h, d.hi[i], d.unit)]),
      }],
      x: { domain: [-0.3, 6.3], ticks: [0, 1, 2, 3, 4, 5, 6], format: i => PH_NARROW[i], formatNarrow: i => PH_NARROW[i] },
      y: { log: state.scale === 'log' },
      unit: u, height: 220,
      xLabel: i => `${D.CYCLE_PHASES[i]} (n = ${D.CYCLE.n[i]} women)`,
      table: { xHeader: 'Phase' },
      note: h === 'LH' ? 'EF/MF/LF = early/mid/late follicular · Ov = ovulation · EL/ML/LL = early/mid/late luteal' : null,
    });
  }
  tiles($('tiles-cycle'), [
    { label: 'Average cycle length (mean ± SD)', value: '29.3 ± 5.2 d', note: '612,613 ovulatory cycles', refs: ['bull2019'] },
    { label: 'Cycles that were exactly 28 days', value: '13%', note: '~91% fell within 21–35 days', refs: ['bull2019'] },
    { label: 'Follicular vs luteal phase (mean ± SD)', value: '16.9 ± 5.3 vs 12.4 ± 2.4 d', note: 'variation sits mostly before ovulation', refs: ['bull2019'] },
    { label: 'Typical cycle-to-cycle SD within one woman', value: '2.6 d', note: '42.5% of women varied by > 7 days in another study', refs: ['bull2019', 'fehring2006'] },
    { label: 'Anovulatory cycles in healthy, regularly cycling women', value: '8.3%', note: '42 of 509 cycles; other methods give wider estimates', refs: ['mumford2013', 'li2014'] },
  ]);
  barChart($('chart-cycle-length'), {
    rows: D.CYCLE_LENGTH_BINS.map(b => ({
      label: b.label, value: b.share, text: b.shareText || `${b.share}%`, color: 'var(--women)',
      note: `Mean follicular ${b.fol} d${b.folSd ? ' (SD ' + b.folSd + ')' : ''}, luteal ${b.lut} d${b.lutSd ? ' (SD ' + b.lutSd + ')' : ''}`,
    })),
    x: { domain: [0, 75], ticks: [0, 25, 50, 75], format: v => `${v}%` },
    labelWidth: 110, rightPad: 40,
    tipValue: r => `${r.text} of cycles`,
    tableHead: ['Cycle length', 'Share of cycles', 'Phase lengths'],
    tableRow: r => [r.label, r.text, r.note],
  });
  drawExplorer(+$('cycle-len').value);
}

function drawExplorer(L) {
  $('cycle-len-out').textContent = L;
  const bins = D.CYCLE_LENGTH_BINS;
  const bin = L <= 24 ? bins[1] : L <= 30 ? bins[2] : L <= 35 ? bins[3] : bins[4];
  const lut = bin.lut;
  const ov = L - lut;
  const midLut = ov + lut / 2;
  const root = $('cycle-explorer');
  const W = root.clientWidth || 400;
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
  const s = mk('svg', { width: W, height: 104, class: 'plot-svg', role: 'img', 'aria-label': `Cycle of ${L} days: estimated ovulation around day ${Math.round(ov)}` });
  const x0 = 8, x1 = W - 8;
  const X = d => x0 + ((d - 1) / L) * (x1 - x0); // day d starts at X(d)
  const yb = 34, bh = 28;
  mk('rect', { x: X(1), y: yb, width: X(ov + 1) - X(1) - 1, height: bh, rx: 4, fill: 'var(--series-1)' }, s);
  mk('rect', { x: X(ov + 1) + 1, y: yb, width: X(L + 1) - X(ov + 1) - 1, height: bh, rx: 4, fill: 'var(--series-2)' }, s);
  const t1 = mk('text', { x: X(1) + 8, y: yb + 18, class: 'seg-label' }, s); t1.textContent = `Follicular ≈ ${fmt(ov)} d`;
  if (X(L + 1) - X(ov + 1) > 110) { const t2 = mk('text', { x: X(ov + 1) + 8, y: yb + 18, class: 'seg-label' }, s); t2.textContent = `Luteal ≈ ${lut} d`; }
  const ovx = (X(ov) + X(ov + 1)) / 2;
  mk('path', { d: `M${ovx - 6},${yb - 12}L${ovx + 6},${yb - 12}L${ovx},${yb - 3}Z`, fill: 'var(--text-primary)' }, s);
  const ot = mk('text', { x: Math.min(Math.max(ovx, 60), W - 60), y: yb - 16, class: 'tick', 'text-anchor': 'middle' }, s); ot.textContent = `ovulation ≈ day ${Math.round(ov)}`;
  for (const d of [14, 21]) {
    if (d > L) continue;
    const xx = (X(d) + X(d + 1)) / 2;
    mk('line', { x1: xx, x2: xx, y1: yb + bh + 2, y2: yb + bh + 14, class: 'axis' }, s);
    const tt = mk('text', { x: xx, y: yb + bh + 27, class: 'tick', 'text-anchor': 'middle' }, s); tt.textContent = `day ${d}`;
  }
  const where = d => {
    if (d < ov - 1) return `in the follicular phase, about ${Math.round(ov - d)} days before ovulation`;
    if (d <= ov + 1) return 'around ovulation';
    return `in the luteal phase, about ${Math.round(d - ov)} days after ovulation`;
  };
  root.replaceChildren(s, html('p', { class: 'small' }, [
    `With the average luteal phase for ${bin.label} cycles (${lut} days), ovulation falls around day ${Math.round(ov)} and the middle of the luteal phase around day ${Math.round(midLut)}. `,
    `"Day 14" is ${where(14)}; "day 21" is ${where(21)}. A blood test timed by calendar day therefore lands in different phases for different women.`,
  ]));
}

// ---------------------------------------------------------------- 4. fold
function foldRows(list, color) {
  return list.map(r => ({
    label: r.label, sub: r.sub, color, atLeast: r.atLeast, note: `${r.note} (${shortRef(r.ref)})`,
    mid: r.lo ? null : r.v, lo: r.lo ?? null, hi: r.lo ? r.v : null,
  }));
}
function foldLabel(r) {
  return (r.atLeast ? '≥ ' : '') + (r.lo ? `${fmt(r.lo)}–${fmt(r.hi)}×` : `${fmt(r.mid)}×`);
}
function drawFold() {
  const common = {
    x: { domain: [1, 400], log: true, ticks: [1, 2, 5, 10, 20, 50, 100, 200], format: v => `${v}×` },
    stemFrom: 1, labelWidth: 250, rightPad: 70, valueLabel: foldLabel, tipValue: foldLabel,
    tableHead: ['Hormone', 'Comparison', 'Fold', 'Details'],
    tableRow: r => [r.label, r.sub, foldLabel(r), r.note],
  };
  rangeChart($('chart-fold-within'), { ...common, rows: foldRows(D.FOLD_WITHIN, 'var(--series-1)') });
  rangeChart($('chart-fold-between'), { ...common, rows: foldRows(D.FOLD_BETWEEN, 'var(--series-1)') });
  tiles($('tiles-slow'), [
    { label: 'Decline of total testosterone with age (cross-sectional / within the same men)', value: '0.8% / 1.6% per year', note: 'free testosterone 2–3% per year; n = 1,709', refs: ['feldman2002'] },
    { label: 'Estradiol after menopause', value: '< ' + withUnit('E2', 26, 'pmol/L'), note: 'same LC-MS/MS method as the comparison above', refs: ['verdonk2019'] },
    { label: 'Average cycle length at 18–24 vs 40–45 years', value: '30.3 → 27.4 d', note: 'the follicular phase shortens', refs: ['bull2019'] },
    { label: 'Seasonal changes in men\'s testosterone', value: 'Inconsistent', note: 'large datasets disagree; where found, smaller than within-person variation', refs: ['brambilla2007s', 'santi2019', 'miller2023'] },
    { label: 'A monthly testosterone cycle in men', value: 'Weak evidence', note: 'irregular 8–30 day rhythms in 12 of 20 men in 1975; not replicated', refs: ['doering1975', 'hirschenhauser2002'] },
  ]);
}

// ---------------------------------------------------------------- 5. events
function drawEvents() {
  barChart($('chart-events'), {
    rows: D.EVENT_BARS.map(r => ({
      label: r.label, sub: `${r.sub} · ${r.who}`, subShort: r.hormone === 'T' ? 'testosterone' : 'cortisol', value: r.v, lo: r.lo, hi: r.hi, text: r.text,
      color: r.hormone === 'T' ? 'var(--series-1)' : 'var(--series-2)', note: shortRef(r.ref),
    })),
    legendItems: [{ name: 'Cortisol', color: 'var(--series-2)', kind: 'bar' }, { name: 'Testosterone', color: 'var(--series-1)', kind: 'bar' }],
    x: { domain: [-40, 110], ticks: [-25, 0, 25, 50, 75, 100], format: v => (v > 0 ? '+' : '') + v + '%' },
    labelWidth: 300, rightPad: 90,
    tipValue: r => r.text,
    tableHead: ['Event', 'Measure', 'Change', 'Source'],
    tableRow: r => [r.label, r.sub, r.text, r.note],
  });
  const tabs = $('event-tabs');
  const names = Object.keys(D.EVENT_CARDS);
  tabs.replaceChildren(...names.map(n => html('button', {
    type: 'button', role: 'tab', 'aria-selected': String(n === state.event), text: n,
    onclick: () => { state.event = n; drawEvents(); },
  })));
  $('event-cards').replaceChildren(...D.EVENT_CARDS[state.event].map(c => html('li', { class: 'effect' }, [
    html('div', { class: 'effect-head' }, [html('span', { class: 'what', text: c.what }), badge(c.strength)]),
    html('p', { class: 'detail', text: c.detail }),
    html('div', { class: 'ref' }, [`Who: ${c.who}`, c.refs.length ? ' · ' : '', ...refLinks(c.refs)]),
  ])));
}

// ---------------------------------------------------------------- 6. behaviour
function drawBehaviour() {
  const total = D.ROMANS.reduce((a, b) => a + b.n, 0);
  const colors = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];
  const inks = ['#fff', '#fff', '#fff', '#0b0b0b'];
  const bar = html('div', { class: 'segbar', role: 'img', 'aria-label': D.ROMANS.map(r => `${r.label}: ${r.n} of ${total}`).join('; ') },
    D.ROMANS.map((r, i) => html('span', {
      class: 'seg-part', style: `flex:${r.n};--c:${colors[i]};--ink:${inks[i]}`, title: `${r.label}: ${r.n} of ${total} studies`, tabindex: '0',
    }, r.n / total > 0.12 ? `${r.n} (${Math.round((100 * r.n) / total)}%)` : '')));
  const leg = html('div', { class: 'legend legend-col' }, D.ROMANS.map((r, i) => html('span', { class: 'legend-item' }, [
    html('span', { class: 'key key-rect solid', style: `--c:${colors[i]}` }), `${r.label} — ${r.n}`,
  ])));
  $('chart-romans').replaceChildren(bar, leg, tableDetails(['Finding', 'Studies', 'Share'], D.ROMANS.map(r => [r.label, r.n, `${((100 * r.n) / total).toFixed(1)}%`])));

  rangeChart($('chart-geniole'), {
    rows: D.GENIOLE.map(r => ({
      label: r.label, sub: r.sub, lo: r.lo, hi: r.hi, mid: r.v,
      color: r.sub === 'men' ? 'var(--men)' : r.sub === 'women' ? 'var(--women)' : 'var(--series-1)',
      note: `95% CI ${r.lo} to ${r.hi}`,
    })),
    legendItems: [{ name: 'All', color: 'var(--series-1)' }, { name: 'Men', color: 'var(--men)' }, { name: 'Women', color: 'var(--women)' }],
    x: { domain: [-0.1, 0.3], ticks: [-0.1, 0, 0.1, 0.2, 0.3], ref: 0 },
    labelWidth: 200, rightPad: 70,
    valueLabel: r => `r = ${r.mid}`,
    tipValue: r => `r = ${r.mid} (95% CI ${r.lo} to ${r.hi})`,
    tableHead: ['Design', 'Group', 'r', '95% CI'],
    tableRow: r => [r.label, r.sub, r.mid, `${r.lo} to ${r.hi}`],
  });

  $('claims').replaceChildren(...D.CLAIMS.map(c => html('article', { class: 'claim' }, [
    html('div', {}, [html('div', { class: 'said', text: c.claim }), html('div', { style: 'margin-top:6px' }, badge(c.strength))]),
    html('div', {}, [html('div', { class: 'verdict', text: c.verdict }), html('div', { class: 'refs' }, refLinks(c.refs))]),
  ])));
}

// ---------------------------------------------------------------- controls
function renderUnitLabels() {
  document.querySelectorAll('[data-unit-label]').forEach(el => { el.textContent = unitOf(el.dataset.unitLabel); });
  document.querySelectorAll('[data-units]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.units === state.units)));
  document.querySelectorAll('[data-scale]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scale === state.scale)));
}
function applyTheme() {
  const root = document.documentElement;
  if (state.theme === 'auto') delete root.dataset.theme; else root.dataset.theme = state.theme;
  $('theme-toggle').textContent = `Theme: ${state.theme}`;
}
function renderAll() {
  renderUnitLabels();
  drawCompare();
  drawDaily();
  drawCycle();
  drawFold();
  drawEvents();
  drawBehaviour();
}

document.querySelectorAll('[data-units]').forEach(b => b.addEventListener('click', () => {
  state.units = b.dataset.units; store.set('units', state.units); renderAll();
}));
document.querySelectorAll('[data-scale]').forEach(b => b.addEventListener('click', () => {
  state.scale = b.dataset.scale; renderUnitLabels(); drawCycle();
}));
$('theme-toggle').addEventListener('click', () => {
  state.theme = { auto: 'light', light: 'dark', dark: 'auto' }[state.theme];
  store.set('theme', state.theme); applyTheme();
});
$('cycle-len').addEventListener('input', e => drawExplorer(+e.target.value));
let rt;
window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => drawExplorer(+$('cycle-len').value), 150); });

applyTheme();
renderCitations();
renderAll();
