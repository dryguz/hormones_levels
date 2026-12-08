// Minimal, dependency-free SVG charts for the dashboard.
// Design rules (from the project's dataviz method): 2px lines, ~12% band washes,
// hairline solid grid, crosshair + tooltip that snaps to data positions,
// a legend for >= 2 series, and a data-table twin for every chart.

const NS = 'http://www.w3.org/2000/svg';

function svg(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

export function html(tag, attrs = {}, children = []) {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (attrs[k] == null) continue;
    if (k === 'class') e.className = attrs[k];
    else if (k === 'text') e.textContent = attrs[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return e;
}

export function fmt(v) {
  if (v == null || !isFinite(v)) return '–';
  const a = Math.abs(v);
  if (a >= 1000) return Math.round(v).toLocaleString('en-US');
  if (a >= 100) return v.toFixed(0);
  if (a >= 10) return strip(v.toFixed(1));
  if (a >= 1) return strip(v.toFixed(2));
  if (a === 0) return '0';
  return strip(v.toPrecision(2));
}
function strip(s) { return s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s; }

function linScale(d0, d1, r0, r1) {
  const f = v => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
  f.invert = p => d0 + ((p - r0) / (r1 - r0)) * (d1 - d0);
  return f;
}
function logScale(d0, d1, r0, r1) {
  const l0 = Math.log10(d0), l1 = Math.log10(d1);
  const f = v => r0 + ((Math.log10(Math.max(v, 1e-12)) - l0) / (l1 - l0)) * (r1 - r0);
  f.invert = p => 10 ** (l0 + ((p - r0) / (r1 - r0)) * (l1 - l0));
  return f;
}
export function niceTicks(min, max, count = 5) {
  const span = max - min || 1;
  const step0 = span / count;
  const mag = 10 ** Math.floor(Math.log10(step0));
  const err = step0 / mag;
  const step = (err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1) * mag;
  const out = [];
  for (let t = Math.ceil(min / step) * step; t <= max + step * 1e-9; t += step) out.push(+t.toFixed(10));
  return out;
}
function logTicks(min, max) {
  const out = [];
  for (let e = Math.floor(Math.log10(min)); e <= Math.ceil(Math.log10(max)); e++)
    for (const m of [1, 2, 5]) {
      const v = m * 10 ** e;
      if (v >= min * 0.999 && v <= max * 1.001) out.push(+v.toPrecision(6));
    }
  return out;
}
function thin(ticks, S, minPx) {
  const rank = t => (t === 0 ? 0 : t > 0 && Math.abs(Math.log10(t) % 1) < 1e-9 ? 1 : 2);
  const out = [];
  for (const t of [...ticks].sort((a, b) => rank(a) - rank(b)))
    if (out.every(o => Math.abs(S(t) - S(o)) >= minPx)) out.push(t);
  return out.sort((a, b) => a - b);
}
function interp(points, x) {
  if (!points || !points.length) return null;
  if (x < points[0][0] - 1e-9 || x > points[points.length - 1][0] + 1e-9) return null;
  for (let i = 0; i < points.length; i++) {
    if (Math.abs(points[i][0] - x) < 1e-9) return points[i][1];
    if (i > 0 && x < points[i][0]) {
      const [x0, y0] = points[i - 1], [x1, y1] = points[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return null;
}

function legend(series) {
  return html('div', { class: 'legend' }, series.map(s =>
    html('span', { class: 'legend-item' }, [
      html('span', { class: 'key ' + (s.kind === 'band-only' ? 'key-rect' : s.kind === 'bar' ? 'key-rect solid' : 'key-line'), style: `--c:${s.color}` }),
      s.name,
    ])));
}

function observe(container, draw) {
  let last = 0;
  const ro = new ResizeObserver(entries => {
    const w = Math.round(entries[0].contentRect.width);
    if (w && w !== last) { last = w; draw(w); }
  });
  ro.observe(container);
}

// ---------------------------------------------------------------- line chart
// spec: { series:[{name,color,points:[[x,y]],band:[[x,lo,hi]],kind,showDots}],
//         x:{domain,ticks,format,label}, y:{domain,log,label,format},
//         regions:[{from,to,label}], markers:[{x,label}], height,
//         xLabel(x) for tooltip header, unit, table:{xHeader} }
export function lineChart(root, spec) {
  root.classList.add('chart');
  root.replaceChildren();
  const multi = spec.series.filter(s => s.name).length >= 2;
  if (multi && spec.legend !== false) root.appendChild(legend(spec.series));
  const plotWrap = html('div', { class: 'plot', tabindex: '0', role: 'img', 'aria-label': spec.aria || spec.title || 'chart' });
  const tip = html('div', { class: 'tooltip', 'aria-hidden': 'true' });
  plotWrap.appendChild(tip);
  root.appendChild(plotWrap);
  if (spec.note) root.appendChild(html('p', { class: 'chart-note', text: spec.note }));
  if (spec.customTable) root.appendChild(tableDetails(spec.customTable.head, spec.customTable.rows, spec.customTable.caption));
  else if (spec.table !== false) root.appendChild(dataTable(spec));

  const H = spec.height || 240;
  const m = { t: spec.markers?.length || spec.regions?.length ? 22 : 10, r: 14, b: 30, l: 46 };

  // gather y extent
  let yMin = Infinity, yMax = -Infinity;
  for (const s of spec.series) {
    for (const p of s.points || []) { yMin = Math.min(yMin, p[1]); yMax = Math.max(yMax, p[1]); }
    for (const b of [...(s.band || []), ...(s.whiskers || [])]) { yMin = Math.min(yMin, b[1]); yMax = Math.max(yMax, b[2]); }
  }
  const xs = [...new Set(spec.series.flatMap(s => [...(s.points || []), ...(s.band || []), ...(s.whiskers || [])].map(p => p[0])))].sort((a, b) => a - b);

  function draw(W) {
    plotWrap.querySelector('svg')?.remove();
    const s = svg('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, class: 'plot-svg' });
    plotWrap.insertBefore(s, tip);
    const xd = spec.x.domain || [xs[0], xs[xs.length - 1]];
    const X = linScale(xd[0], xd[1], m.l, W - m.r);
    let yd = spec.y.domain;
    if (!yd) yd = spec.y.log ? [yMin * 0.8, yMax * 1.25] : [0, yMax * 1.08];
    const Y = spec.y.log ? logScale(yd[0], yd[1], H - m.b, m.t) : linScale(yd[0], yd[1], H - m.b, m.t);

    // regions
    for (const r of spec.regions || []) {
      svg('rect', { x: X(r.from), y: m.t, width: Math.max(0, X(r.to) - X(r.from)), height: H - m.b - m.t, class: 'region' }, s);
      if (r.label) svg('text', { x: X(r.from) + 4, y: m.t - 7, class: 'region-label' }, s).textContent = r.label;
    }
    // grid + y ticks
    const yt = thin(spec.y.ticks || (spec.y.log ? logTicks(yd[0], yd[1]) : niceTicks(yd[0], yd[1], H > 200 ? 5 : 4)), Y, 18);
    for (const t of yt) {
      svg('line', { x1: m.l, x2: W - m.r, y1: Y(t), y2: Y(t), class: 'grid' }, s);
      svg('text', { x: m.l - 6, y: Y(t) + 4, class: 'tick', 'text-anchor': 'end' }, s).textContent = (spec.y.format || fmt)(t);
    }
    svg('line', { x1: m.l, x2: W - m.r, y1: H - m.b, y2: H - m.b, class: 'axis' }, s);
    const xt = thin(spec.x.ticks || niceTicks(xd[0], xd[1], Math.max(3, Math.floor(W / 90))), X, 34);
    for (const t of xt) {
      svg('line', { x1: X(t), x2: X(t), y1: H - m.b, y2: H - m.b + 4, class: 'axis' }, s);
      const xf = W < 520 && spec.x.formatNarrow ? spec.x.formatNarrow : spec.x.format || fmt;
      svg('text', { x: X(t), y: H - m.b + 17, class: 'tick', 'text-anchor': 'middle' }, s).textContent = xf(t);
    }
    // markers
    for (const mk of spec.markers || []) {
      svg('line', { x1: X(mk.x), x2: X(mk.x), y1: m.t, y2: H - m.b, class: 'marker' }, s);
      if (mk.label) svg('text', { x: X(mk.x), y: m.t - 7, class: 'marker-label', 'text-anchor': 'middle' }, s).textContent = mk.label;
    }
    // bands, then lines
    for (const se of spec.series) {
      if (!se.band?.length) continue;
      const top = se.band.map(b => `${X(b[0])},${Y(b[2])}`);
      const bot = se.band.slice().reverse().map(b => `${X(b[0])},${Y(b[1])}`);
      svg('polygon', { points: [...top, ...bot].join(' '), class: 'band', style: `--c:${se.color}` }, s);
    }
    for (const se of spec.series) {
      for (const w of se.whiskers || []) {
        svg('line', { x1: X(w[0]), x2: X(w[0]), y1: Y(w[1]), y2: Y(w[2]), class: 'range-line thin', style: `--c:${se.color}` }, s);
        for (const v of [w[1], w[2]]) svg('line', { x1: X(w[0]) - 5, x2: X(w[0]) + 5, y1: Y(v), y2: Y(v), class: 'range-cap', style: `--c:${se.color}` }, s);
      }
      if (!se.points?.length) continue;
      if (se.line !== false) {
      const d = se.points.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
      svg('path', { d, class: 'line' + (se.dashed ? ' dashed' : ''), style: `--c:${se.color}` }, s);
      }
      if (se.showDots !== false && se.points.length <= 40)
        for (const p of se.points) svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3.5, class: 'dot', style: `--c:${se.color}` }, s);
    }
    // crosshair
    const ch = svg('line', { y1: m.t, y2: H - m.b, class: 'crosshair', visibility: 'hidden' }, s);
    const hit = svg('rect', { x: m.l, y: 0, width: W - m.l - m.r, height: H, fill: 'transparent' }, s);
    let idx = -1;
    function show(i) {
      if (i < 0 || i >= xs.length) return;
      idx = i;
      const x = xs[i];
      ch.setAttribute('x1', X(x)); ch.setAttribute('x2', X(x)); ch.setAttribute('visibility', 'visible');
      tip.replaceChildren(html('div', { class: 'tip-head', text: (spec.xLabel || (v => (spec.x.format || fmt)(v)))(x) }));
      for (const se of spec.series) {
        const exact = (se.points || []).some(p => Math.abs(p[0] - x) < 1e-9);
        const v = interp(se.points, x);
        const wk = (se.whiskers || []).find(w => Math.abs(w[0] - x) < 1e-9);
        const bLo = wk ? wk[1] : interp((se.band || []).map(b => [b[0], b[1]]), x);
        const bHi = wk ? wk[2] : interp((se.band || []).map(b => [b[0], b[2]]), x);
        if (se.line === false && !exact && !wk) continue;
        if (v == null && bLo == null) continue;
        const vf = spec.y.valueFormat || fmt;
        const valText = v != null ? (exact ? '' : '≈') + vf(v) : `${vf(bLo)}–${vf(bHi)}`;
        const rangeText = v != null && bLo != null ? ` (${se.bandName || 'range'} ${vf(bLo)}–${vf(bHi)})` : '';
        tip.appendChild(html('div', { class: 'tip-row' }, [
          html('span', { class: 'key key-line', style: `--c:${se.color}` }),
          html('strong', { text: valText + (spec.unit ? ' ' + spec.unit : '') }),
          html('span', { class: 'tip-sub', text: ' ' + (se.name || '') + rangeText }),
        ]));
      }
      tip.style.visibility = 'visible';
      const px = X(x);
      const tw = tip.offsetWidth;
      let left = px + 12;
      if (left + tw > W) left = Math.max(0, px - tw - 12);
      tip.style.left = left + 'px';
      tip.style.top = m.t + 'px';
    }
    function hide() { ch.setAttribute('visibility', 'hidden'); tip.style.visibility = 'hidden'; }
    function nearest(px) {
      const xv = X.invert(px);
      let best = 0;
      for (let i = 1; i < xs.length; i++) if (Math.abs(xs[i] - xv) < Math.abs(xs[best] - xv)) best = i;
      return best;
    }
    hit.addEventListener('pointermove', e => {
      const r = s.getBoundingClientRect();
      show(nearest(e.clientX - r.left));
    });
    hit.addEventListener('pointerleave', hide);
    plotWrap.onfocus = () => show(idx < 0 ? 0 : idx);
    plotWrap.onblur = hide;
    plotWrap.onkeydown = e => {
      if (e.key === 'ArrowRight') { show(Math.min(xs.length - 1, idx + 1)); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { show(Math.max(0, idx - 1)); e.preventDefault(); }
    };
  }
  observe(plotWrap, draw);
}

function dataTable(spec) {
  const rows = [];
  const xs = [...new Set(spec.series.flatMap(s => [...(s.points || []), ...(s.band || [])].map(p => p[0])))].sort((a, b) => a - b);
  const head = [spec.table?.xHeader || 'x'];
  for (const s of spec.series) {
    if (s.points?.length) head.push(`${s.name || 'value'}${spec.unit ? ' (' + spec.unit + ')' : ''}`);
    if (s.band?.length) head.push(`${s.name || ''} ${s.bandName || 'range'}`.trim());
  }
  for (const x of xs) {
    const r = [(spec.xLabel || (v => (spec.x.format || fmt)(v)))(x)];
    for (const s of spec.series) {
      if (s.points?.length) { const p = s.points.find(p => Math.abs(p[0] - x) < 1e-9); r.push(p ? fmt(p[1]) : ''); }
      if (s.band?.length) { const b = s.band.find(b => Math.abs(b[0] - x) < 1e-9); r.push(b ? `${fmt(b[1])}–${fmt(b[2])}` : ''); }
    }
    rows.push(r);
  }
  return tableDetails(head, rows, spec.table?.caption);
}

export function tableDetails(head, rows, caption) {
  const t = html('table', { class: 'data-table' }, [
    caption ? html('caption', { text: caption }) : null,
    html('thead', {}, html('tr', {}, head.map(h => html('th', { text: h })))),
    html('tbody', {}, rows.map(r => html('tr', {}, r.map(c => html('td', { text: c == null ? '' : String(c) }))))),
  ]);
  return html('details', { class: 'table-view' }, [html('summary', { text: 'Data table' }), html('div', { class: 'table-scroll' }, t)]);
}

// ---------------------------------------------------------------- range chart
// Horizontal dot-interval rows on one (optionally log) axis.
// spec: { rows:[{label, sub, lo, hi, mid, color, note}], x:{domain, log, format, label}, unit }
export function rangeChart(root, spec) {
  root.classList.add('chart');
  root.replaceChildren();
  if (spec.legendItems) root.appendChild(legend(spec.legendItems));
  const plotWrap = html('div', { class: 'plot' });
  const tip = html('div', { class: 'tooltip', 'aria-hidden': 'true' });
  plotWrap.appendChild(tip);
  root.appendChild(plotWrap);
  if (spec.note) root.appendChild(html('p', { class: 'chart-note', text: spec.note }));
  root.appendChild(tableDetails(spec.tableHead || ['Row', 'Low', 'Typical', 'High', 'Note'],
    spec.rows.map(r => spec.tableRow ? spec.tableRow(r) : [r.label + (r.sub ? ' — ' + r.sub : ''), fmt(r.lo), r.mid != null ? fmt(r.mid) : '', fmt(r.hi), r.note || ''])));
  const rowH = 38;
  const labelW = spec.labelWidth || 210;
  function draw(W) {
    plotWrap.querySelector('svg')?.remove();
    const compact = W < labelW + 300;
    const lw = compact ? 0 : labelW;
    const per = compact ? rowH + 30 : rowH;
    const H = spec.rows.length * per + 34;
    const s = svg('svg', { width: W, height: H, class: 'plot-svg' });
    plotWrap.insertBefore(s, tip);
    const [d0, d1] = spec.x.domain;
    const rp = spec.rightPad || 18;
    const X = spec.x.log ? logScale(d0, d1, lw + 10, W - rp) : linScale(d0, d1, lw + 10, W - rp);
    const ticks = thin(spec.x.ticks || (spec.x.log ? logTicks(d0, d1) : niceTicks(d0, d1, 5)), X, 40);
    for (const t of ticks) {
      svg('line', { x1: X(t), x2: X(t), y1: 4, y2: H - 26, class: 'grid' }, s);
      svg('text', { x: X(t), y: H - 10, class: 'tick', 'text-anchor': 'middle' }, s).textContent = (spec.x.format || fmt)(t);
    }
    if (spec.x.ref != null) svg('line', { x1: X(spec.x.ref), x2: X(spec.x.ref), y1: 4, y2: H - 26, class: 'axis' }, s);
    spec.rows.forEach((r, i) => {
      const yb = i * per + 6;
      const yc = yb + (compact ? 44 : per / 2);
      const g = svg('g', { class: 'row', tabindex: '0' }, s);
      svg('rect', { x: 0, y: yb, width: W, height: per, fill: 'transparent' }, g);
      if (compact) {
        svg('text', { x: 2, y: yb + 12, class: 'row-label' }, g).textContent = r.label;
        if (r.sub) svg('text', { x: 2, y: yb + 26, class: 'row-sub' }, g).textContent = r.sub;
      } else {
        svg('text', { x: 0, y: yc - 2, class: 'row-label' }, g).textContent = r.label;
        if (r.sub) svg('text', { x: 0, y: yc + 12, class: 'row-sub' }, g).textContent = r.sub;
      }
      const c = r.color || 'var(--series-1)';
      if (spec.stemFrom != null) {
        const end = r.lo ?? r.mid;
        if (end != null) svg('line', { x1: X(spec.stemFrom), x2: X(end), y1: yc, y2: yc, class: 'stem', style: `--c:${c}` }, g);
      }
      if (r.openLow && r.hi != null)
        svg('line', { x1: X(d0), x2: X(r.hi), y1: yc, y2: yc, class: 'range-line open', style: `--c:${c}` }, g);
      if (r.lo != null && r.hi != null)
        svg('line', { x1: X(r.lo), x2: X(r.hi), y1: yc, y2: yc, class: 'range-line', style: `--c:${c}` }, g);
      for (const v of [r.lo, r.hi]) if (v != null) svg('line', { x1: X(v), x2: X(v), y1: yc - 5, y2: yc + 5, class: 'range-cap', style: `--c:${c}` }, g);
      if (r.mid != null) svg('circle', { cx: X(r.mid), cy: yc, r: 5, class: 'dot', style: `--c:${c}` }, g);
      if (r.atLeast) {
        const ax = X(r.mid ?? r.hi) + 9;
        svg('path', { d: `M${ax},${yc - 5}L${ax + 6},${yc}L${ax},${yc + 5}`, class: 'atleast', style: `--c:${c}` }, g);
      }
      if (spec.valueLabel) svg('text', { x: X(r.hi ?? r.mid) + (r.atLeast ? 20 : 9), y: yc + 4, class: 'bar-label' }, g).textContent = spec.valueLabel(r);
      const showTip = () => {
        tip.replaceChildren(
          html('div', { class: 'tip-head', text: r.label + (r.sub ? ' — ' + r.sub : '') }),
          html('div', { class: 'tip-row' }, [html('strong', { text: (spec.tipValue ? spec.tipValue(r) : `${fmt(r.lo)}–${fmt(r.hi)}`) })]),
          r.note ? html('div', { class: 'tip-sub', text: r.note }) : null,
        );
        tip.style.visibility = 'visible';
        const tw = tip.offsetWidth;
        tip.style.left = Math.min(W - tw - 4, Math.max(0, X(r.hi ?? r.mid) + 10)) + 'px';
        tip.style.top = Math.max(0, yb - 4) + 'px';
      };
      g.addEventListener('pointerenter', showTip);
      g.addEventListener('focus', showTip);
      g.addEventListener('pointerleave', () => (tip.style.visibility = 'hidden'));
      g.addEventListener('blur', () => (tip.style.visibility = 'hidden'));
    });
  }
  observe(plotWrap, draw);
}

// ---------------------------------------------------------------- bar chart
// Horizontal bars (supports negative values) with optional whiskers.
// spec: { rows:[{label, sub, value, lo, hi, color, note}], x:{domain, format}, unit }
export function barChart(root, spec) {
  root.classList.add('chart');
  root.replaceChildren();
  if (spec.legendItems) root.appendChild(legend(spec.legendItems));
  const plotWrap = html('div', { class: 'plot' });
  const tip = html('div', { class: 'tooltip', 'aria-hidden': 'true' });
  plotWrap.appendChild(tip);
  root.appendChild(plotWrap);
  if (spec.note) root.appendChild(html('p', { class: 'chart-note', text: spec.note }));
  root.appendChild(tableDetails(spec.tableHead || ['Row', 'Value', 'Note'],
    spec.rows.map(r => spec.tableRow ? spec.tableRow(r) : [r.label + (r.sub ? ' — ' + r.sub : ''), fmt(r.value), r.note || ''])));
  const labelW = spec.labelWidth || 220;
  function draw(W) {
    plotWrap.querySelector('svg')?.remove();
    const compact = W < labelW + 280;
    const lw = compact ? 0 : labelW;
    const per = compact ? 50 : 36;
    const H = spec.rows.length * per + 30;
    const s = svg('svg', { width: W, height: H, class: 'plot-svg' });
    plotWrap.insertBefore(s, tip);
    const [d0, d1] = spec.x.domain;
    const X = linScale(d0, d1, lw + (compact && d0 < 0 ? 70 : 10), W - (compact ? 60 : spec.rightPad || 50));
    for (const t of thin(spec.x.ticks || niceTicks(d0, d1, 5), X, 44)) {
      svg('line', { x1: X(t), x2: X(t), y1: 2, y2: H - 24, class: t === 0 ? 'axis' : 'grid' }, s);
      svg('text', { x: X(t), y: H - 8, class: 'tick', 'text-anchor': 'middle' }, s).textContent = (spec.x.format || fmt)(t);
    }
    spec.rows.forEach((r, i) => {
      const yb = i * per + 4;
      const yc = yb + (compact ? 32 : per / 2);
      const g = svg('g', { class: 'row', tabindex: '0' }, s);
      svg('rect', { x: 0, y: yb, width: W, height: per, fill: 'transparent' }, g);
      if (compact) svg('text', { x: 2, y: yb + 12, class: 'row-label' }, g).textContent = r.label + (r.subShort ? ' · ' + r.subShort : '');
      else {
        svg('text', { x: 0, y: yc - (r.sub ? 2 : -4), class: 'row-label' }, g).textContent = r.label;
        if (r.sub) svg('text', { x: 0, y: yc + 12, class: 'row-sub' }, g).textContent = r.sub;
      }
      const c = r.color || 'var(--series-1)';
      const x0 = X(0), x1 = X(r.value);
      const bh = 14;
      const left = Math.min(x0, x1), w = Math.abs(x1 - x0);
      // rounded data-end, square at baseline
      const rr = Math.min(4, w);
      let d;
      if (r.value >= 0) d = `M${left},${yc - bh / 2}h${w - rr}q${rr},0 ${rr},${rr}v${bh - 2 * rr}q0,${rr} ${-rr},${rr}h${-(w - rr)}z`;
      else d = `M${left + w},${yc - bh / 2}h${-(w - rr)}q${-rr},0 ${-rr},${rr}v${bh - 2 * rr}q0,${rr} ${rr},${rr}h${w - rr}z`;
      svg('path', { d, class: 'bar' + (r.pattern ? ' bar-light' : ''), style: `--c:${c}` }, g);
      if (r.lo != null && r.hi != null) {
        svg('line', { x1: X(r.lo), x2: X(r.hi), y1: yc, y2: yc, class: 'whisker' }, g);
        for (const v of [r.lo, r.hi]) svg('line', { x1: X(v), x2: X(v), y1: yc - 4, y2: yc + 4, class: 'whisker' }, g);
      }
      const lx = r.value >= 0 ? Math.max(x1, r.hi != null ? X(r.hi) : x1) + 6 : Math.min(x1, r.lo != null ? X(r.lo) : x1) - 6;
      svg('text', { x: lx, y: yc + 4, class: 'bar-label', 'text-anchor': r.value >= 0 ? 'start' : 'end' }, g).textContent = r.text ?? (spec.x.valueFormat || spec.x.format || fmt)(r.value);
      const showTip = () => {
        tip.replaceChildren(
          html('div', { class: 'tip-head', text: r.label + (r.sub ? ' — ' + r.sub : '') }),
          html('div', { class: 'tip-row' }, [html('strong', { text: (spec.tipValue ? spec.tipValue(r) : fmt(r.value)) })]),
          r.note ? html('div', { class: 'tip-sub', text: r.note }) : null,
        );
        tip.style.visibility = 'visible';
        const tw = tip.offsetWidth;
        tip.style.left = Math.min(W - tw - 4, Math.max(0, Math.max(x0, x1) + 30)) + 'px';
        tip.style.top = Math.max(0, yb - 4) + 'px';
      };
      g.addEventListener('pointerenter', showTip);
      g.addEventListener('focus', showTip);
      g.addEventListener('pointerleave', () => (tip.style.visibility = 'hidden'));
      g.addEventListener('blur', () => (tip.style.visibility = 'hidden'));
    });
  }
  observe(plotWrap, draw);
}
