// Profile model for the dashboard's main chart: hormone levels hour by hour
// across one cycle-length window.
//
// - Reference levels come from healthy-population studies (data.js REFS + REFS below).
// - Profile settings multiply the reference by published AVERAGE effects.
// - Daily (circadian) rhythms are drawn only where a size is published:
//   cortisol (both sexes) and testosterone (men). Other hormones are drawn flat
//   within a day and the legend says so.
// - Effects without a verified size are listed as notes and NOT applied.

import { CYCLE, CYCLE_LENGTH_BINS } from './data.js';

export const STEP_H = 0.5; // sampling step, hours

export const REFS = {
  yeung2013: { cite: 'Yeung et al. Int J Obes 2013;37:237–43 (BioCycle)', pmid: '22310471', doi: '10.1038/ijo.2012.9', what: 'Adiposity and sex hormones across the cycle, 239 women' },
  ahrens2014: { cite: 'Ahrens et al. Ann Epidemiol 2014;24:127–34 (BioCycle)', pmid: '24345590', doi: '10.1016/j.annepidem.2013.11.002', what: 'Physical activity and reproductive hormones, 259 women' },
  desouza2010: { cite: 'De Souza et al. Hum Reprod 2010', pmid: '19945961', doi: null, what: 'Menstrual disturbances in exercising women (urinary hormones)' },
  klein1996: { cite: 'Klein et al. J Clin Endocrinol Metab 1996;81:1946–51', pmid: '8626862', doi: '10.1210/jcem.81.5.8626862', what: 'Ovulatory women aged 40–45 vs 20–25, n=41' },
  aribas2022: { cite: 'Aribas et al. Eur J Clin Invest 2022;52:e13866 (Rotterdam Study)', pmid: '36038500', doi: '10.1111/eci.13866', what: 'Sex steroids by age, 1,490 men 45–79 y; testosterone by LC-MS/MS' },
  wu2008: { cite: 'Wu et al. J Clin Endocrinol Metab 2008;93:2737–45 (EMAS)', pmid: '18270261', doi: '10.1210/jc.2007-1972', what: 'Age, obesity and testosterone, 3,200 men 40–79 y' },
  camacho2013: { cite: 'Camacho et al. Eur J Endocrinol 2013;168:445–55 (EMAS)', pmid: '23425925', doi: '10.1530/EJE-12-0890', what: 'Longitudinal hormone changes in ageing men' },
  yu2018: { cite: 'Yu et al. Clin Chem Lab Med 2018', pmid: '29729137', doi: '10.1515/cclm-2017-0749', what: 'Reference intervals in 1,043 healthy men (immunoassay)' },
  hackney2018: { cite: 'Hackney & Aggon. J Biochem Physiol 2018;1(1)', pmid: '29882545', doi: null, what: 'Narrative review: endurance training and male reproductive hormones' },
  harrison2019: { cite: 'Harrison et al. J Clin Endocrinol Metab 2019', pmid: '30285244', doi: '10.1210/jc.2018-01172', what: 'Hourly 24-h steroid profiles (LC-MS/MS)' },
  bao2003: { cite: 'Bao et al. Eur J Endocrinol 2003;148:227', pmid: '12590642', doi: '10.1530/eje.0.1480227', what: 'Diurnal rhythm of salivary free estradiol across the cycle, 15 women' },
  rothman2011: { cite: 'Rothman et al. Steroids 2011;76:177–82', pmid: '21070796', doi: '10.1016/j.steroids.2010.10.010', what: 'Testosterone across the cycle by LC-MS/MS, 31 women' },
};

export const HORMONES = {
  E2: { name: 'Estradiol', unitKey: 'E2' },
  P4: { name: 'Progesterone', unitKey: 'P4' },
  T: { name: 'Testosterone', unitKey: 'T' },
  LH: { name: 'LH', unitKey: 'LH' },
  CORT: { name: 'Cortisol', unitKey: 'CORT' },
};

// ---------------------------------------------------------------- profiles
export function defaultProfiles() {
  return [
    { slot: 0, sex: 'F', age: 30, bmi: 'normal', cycleLen: 28, pill: 'none', activity: 'typical', sleep: 'normal' },
    { slot: 1, sex: 'M', age: 30, bmi: 'normal', cycleLen: 28, pill: 'none', activity: 'typical', sleep: 'normal' },
  ];
}
export function newProfile(slot) {
  return { slot, sex: 'M', age: 60, bmi: 'obese', cycleLen: 28, pill: 'none', activity: 'typical', sleep: 'normal' };
}
const BMI_LABEL = { normal: 'BMI <25', over: 'BMI 25–30', obese: 'BMI 30+' };
export function summary(p) {
  const parts = [`${p.age} y`, BMI_LABEL[p.bmi]];
  if (p.sex === 'F') parts.splice(1, 0, p.pill === 'pill' ? 'combined pill' : `${p.cycleLen}-day cycle`);
  if (p.activity === 'high') parts.push(p.sex === 'F' ? 'very active' : 'endurance');
  if (p.sleep === 'short') parts.push('5 h sleep');
  return parts.join(' · ');
}
export function resetForSex(p) {
  return p.sex === 'F' ? { age: Math.min(Math.max(p.age, 18), 45) } : {};
}

const BMI_OPTS = [['normal', '<25'], ['over', '25–30'], ['obese', '30+']];
export const CONTROLS = {
  F: [
    { key: 'age', label: 'Age', type: 'range', min: 18, max: 45, unit: 'y' },
    { key: 'cycleLen', label: 'Cycle length', type: 'range', min: 21, max: 35, unit: 'days', hideIf: p => p.pill === 'pill' },
    { key: 'pill', label: 'Contraception', options: [['none', 'None'], ['pill', 'Combined pill']] },
    { key: 'bmi', label: 'BMI', options: BMI_OPTS },
    { key: 'activity', label: 'Physical activity', options: [['typical', 'Typical'], ['high', 'Very high']] },
    { key: 'sleep', label: 'Sleep last week', options: [['normal', 'Normal'], ['short', '5 h/night']] },
  ],
  M: [
    { key: 'age', label: 'Age', type: 'range', min: 18, max: 80, unit: 'y' },
    { key: 'bmi', label: 'BMI', options: BMI_OPTS },
    { key: 'activity', label: 'Physical activity', options: [['typical', 'Typical'], ['high', 'Endurance athlete']] },
    { key: 'sleep', label: 'Sleep last week', options: [['normal', 'Normal'], ['short', '5 h/night']] },
  ],
};

// Length of the chart window: one cycle (28 days, or the longest cycle among the women shown).
export function chartDays(profiles) {
  return Math.max(28, ...profiles.filter(p => p.sex === 'F' && p.pill !== 'pill').map(p => p.cycleLen));
}

// ---------------------------------------------------------------- helpers
const lerp = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));
const pct = f => `${f >= 1 ? '+' : '−'}${Math.round(Math.abs(f - 1) * 100)}%`;
const geo = (a, b, t) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * t);
const W = (2 * Math.PI) / 24;

// ---------------------------------------------------------------- daily rhythms
// Testosterone (men): cosine with peak at 07:15 (Diver 2003: peak 07:00–07:30),
// amplitude chosen so that 16:00 is 20–25% below 08:00 at age 30–40 and ~10% below
// at 70 (Brambilla 2009, who also used cosinor models). Scaled to equal 1 at 08:00,
// because reference ranges come from morning samples.
export const T_PEAK_H = 7.25;
function tAmp(age) {
  const r = lerp(0.775, 0.90, (age - 35) / 35); // ratio 16:00 / 08:00
  const c8 = Math.cos(W * (8 - T_PEAK_H)), c16 = Math.cos(W * (16 - T_PEAK_H));
  return (1 - r) / (r * c8 - c16);
}
function tDaily(age, hour) {
  const A = tAmp(age);
  return (1 + A * Math.cos(W * (hour - T_PEAK_H))) / (1 + A * Math.cos(W * (8 - T_PEAK_H)));
}
// Cortisol (both sexes): piecewise-linear through published rhythm parameters
// (Debono 2009, n = 33): nadir 00:18 (< 2 µg/dL), peak 08:32 (15.5 µg/dL), below the
// 24-h mean 19:43–05:31; the rise starts between 02:00 and 04:00 (Harrison 2019).
// The 24-h mean level is not given in the abstract; the midpoint of peak and nadir
// is used for the two crossing points.
export const CORT = { nadirH: 0.3, nadir: 2.0, peakH: 8 + 32 / 60, peak: 15.5, up: 5 + 31 / 60, down: 19 + 43 / 60, loF: 0.75, hiF: 1.3 };
function cortisol(hour) {
  const c = CORT, mid = (c.peak + c.nadir) / 2;
  const P = [[c.nadirH, c.nadir], [3, c.nadir], [c.up, mid], [c.peakH, c.peak], [c.down, mid], [c.nadirH + 24, c.nadir]];
  let h = hour < c.nadirH ? hour + 24 : hour;
  for (let i = 1; i < P.length; i++) if (h <= P[i][0]) {
    const t = (h - P[i - 1][0]) / (P[i][0] - P[i - 1][0]);
    return P[i - 1][1] + t * (P[i][1] - P[i - 1][1]);
  }
  return c.nadir;
}

// ---------------------------------------------------------------- reference levels
const MEN = {
  E2: { unit: 'pmol/L', med: null, lo: 12, hi: 136, bandName: 'reference interval', refs: ['verdonk2019'] },
  LH: { unit: 'IU/L', med: 4.2, lo: 1.6, hi: 10.0, bandName: 'reference interval', refs: ['yu2018'] },
};
// Men's total testosterone by age, nmol/L [age, low, median, high].
// ≤39 y: healthy non-obese men 19–39, 2.5th/50th/97.5th (Travison 2017, 264/531/916 ng/dL).
// 45–79 y: general population, LC-MS/MS, 5th/50th/95th by 5-year band (Rotterdam, Aribas 2022).
const MEN_T_AGE = [
  [39, 264 * 0.0347, 531 * 0.0347, 916 * 0.0347],
  [47, 10.05, 17.98, 28.00],
  [62, 9.25, 16.31, 26.95],
  [72, 9.61, 15.77, 24.08],
  [77, 10.34, 13.46, 22.84],
];
function menTRef(age) {
  const A = MEN_T_AGE;
  if (age <= A[0][0]) return A[0].slice(1);
  if (age >= A[A.length - 1][0]) return A[A.length - 1].slice(1);
  for (let i = 1; i < A.length; i++) if (age <= A[i][0]) {
    const t = (age - A[i - 1][0]) / (A[i][0] - A[i - 1][0]);
    return [1, 2, 3].map(j => A[i - 1][j] + t * (A[i][j] - A[i - 1][j]));
  }
}
// Women's testosterone by LC-MS/MS: early follicular 15.4, mid-cycle 22.7 ng/dL,
// mid-luteal ≈ +25% vs early follicular (Rothman 2011); range from daily LC-MS/MS (Bui 2013).
const WOMEN_T = { unit: 'ng/dL', anchors: [[0, 15.4], [3, 22.7], [5, 15.4 * 1.25]], lo: 8.7, hi: 48.7, refs: ['rothman2011', 'bui2013'] };

// ---------------------------------------------------------------- cycle placement
function lutealFor(L) {
  const b = CYCLE_LENGTH_BINS;
  return (L <= 24 ? b[1] : L <= 30 ? b[2] : L <= 35 ? b[3] : b[4]).lut;
}
// Approximate day (1 = start of cycle day 1) of the 7 Anckaert sub-phases for a cycle of length L.
export function phaseDays(L) {
  const lut = lutealFor(L);
  const F = L - lut; // approximate ovulation day
  return [2.5, F * 0.5, F - 2, F, F + 0.25 * lut, F + 0.55 * lut, F + 0.9 * lut];
}
export const ovulationDay = L => L - lutealFor(L);
// Cyclic geometric interpolation between anchors [[x, med, lo, hi], ...] (x in 1..L+1).
function cyclic(anchors, L, x) {
  const pos = ((x - 1) % L + L) % L + 1;
  const A = [[anchors[anchors.length - 1][0] - L, ...anchors[anchors.length - 1].slice(1)], ...anchors, [anchors[0][0] + L, ...anchors[0].slice(1)]];
  for (let i = 1; i < A.length; i++) if (pos <= A[i][0]) {
    const t = (pos - A[i - 1][0]) / (A[i][0] - A[i - 1][0]);
    return [1, 2, 3].map(j => geo(A[i - 1][j], A[i][j], t));
  }
  return A[1].slice(1);
}

// ---------------------------------------------------------------- series
function sample(D, fn) {
  const out = [];
  for (let t = 0; t <= D * 24 + 1e-9; t += STEP_H) {
    const x = 1 + t / 24;
    const [med, lo, hi] = fn(x, t % 24);
    out.push({ x, med, lo, hi });
  }
  return out;
}

function menT(p) {
  const [lo, med, hi] = menTRef(p.age);
  const adj = [], notes = [];
  if (p.age <= 39) adj.push({ text: 'Reference: healthy non-obese men 19–39 y, morning samples (shaded: 2.5th–97.5th pct between men)', strength: 'strong', refs: ['travison2017'] });
  else if (p.age < 45) adj.push({ text: `Age ${p.age}: between the 19–39 y reference and the 45–49 y band (interpolated)`, strength: 'moderate', refs: ['travison2017', 'aribas2022'] });
  else adj.push({ text: `Age ${p.age}: population reference for this age (LC-MS/MS; median ${med.toFixed(1)} nmol/L vs 18.4 at 19–39 y; shaded: 5th–95th pct between men)`, strength: 'moderate', refs: ['aribas2022'] });
  let f = 1;
  if (p.bmi !== 'normal') {
    const d = p.bmi === 'obese' ? 5.09 : 2.32;
    const a = (med - d) / med;
    f *= a;
    adj.push({ text: `BMI ${p.bmi === 'obese' ? '30+' : '25–30'}: −${d} nmol/L on average vs BMI < 25 (${pct(a)} here; measured in men 40–79)`, strength: 'strong', refs: ['wu2008'] });
  }
  if (p.sleep === 'short') {
    f *= 0.88;
    adj.push({ text: '1 week of 5-h nights: −10 to −15% during the day (drawn as −12%; 10 young men)', strength: 'moderate', refs: ['leproult2011'] });
  }
  adj.push({ text: `Daily rhythm: peak ~07:00–07:30, ${Math.round((1 - tDaily(p.age, 16)) * 100)}% lower at 16:00 than at 08:00 for this age (cosine fitted to published values)`, strength: 'moderate', refs: ['diver2003', 'brambilla2009'] });
  if (p.activity === 'high') notes.push({ text: 'Endurance training: some heavily trained men have 50–75% of sedentary levels, but there is no reliable average effect, so nothing is applied.', strength: 'weak', refs: ['hackney2018'] });
  return { samples: D => sample(D, (x, hour) => { const d = tDaily(p.age, hour) * f; return [med * d, lo * d, hi * d]; }), unit: 'nmol/L', adj, notes, rhythm: true };
}

function cortisolSeries(p) {
  const notes = [];
  if (p.sleep === 'short') notes.push({ text: 'Sleep loss raises evening cortisol (+37–45% the evening after one night of partial or total sleep loss); the effect of a week of 5-h nights is not quantified, so it is not drawn.', strength: 'moderate', refs: ['leproult1997', 'spiegel1999'] });
  if (p.sex === 'F' && p.pill === 'pill') notes.push({ text: 'The pill raises cortisol\'s binding protein, so total blood cortisol is higher while free cortisol is largely normal; no average size verified, not drawn.', strength: 'moderate', refs: ['perogamvros2011'] });
  if (p.sex === 'F' && p.pill !== 'pill') notes.push({ text: 'Across the menstrual cycle basal cortisol differs only slightly (follicular vs luteal d = 0.12); not drawn.', strength: 'strong', refs: ['klusmann2022'] });
  return {
    samples: D => sample(D, (x, hour) => { const m = cortisol(hour); return [m, m * CORT.loF, m * CORT.hiF]; }),
    unit: 'µg/dL', rhythm: true,
    adj: [{ text: 'Same daily rhythm for women and men: peak ~08:30 (15.5 µg/dL), nadir ~00:20 (< 2 µg/dL); shaded: 95% reference range between people at peak and nadir', strength: 'moderate', refs: ['debono2009', 'harrison2019', 'kirschbaum1999'] }],
    notes,
  };
}

export function seriesFor(p, h) {
  if (h === 'CORT') return cortisolSeries(p);
  if (p.sex === 'M') {
    if (h === 'T') return menT(p);
    const notes = [];
    if (p.bmi !== 'normal' || p.activity === 'high' || p.sleep === 'short') notes.push({ text: `Profile effects on ${HORMONES[h].name.toLowerCase()} in men are not modelled (no verified average sizes).`, strength: 'gap' });
    const flatNote = { text: 'No daily rhythm drawn: within-day variation is small for this hormone in men', strength: 'moderate', refs: ['brambilla2009'] };
    if (h === 'E2') {
      return { samples: D => sample(D, () => [null, MEN.E2.lo, MEN.E2.hi]), unit: 'pmol/L', rangeOnly: true, dayNote: 'range between people only (no median published); flat within the day', adj: [{ text: 'Reference interval for men (LC-MS/MS); no median reported, so only the between-person range is shaded', strength: 'moderate', refs: ['verdonk2019'] }, flatNote], notes };
    }
    if (h === 'LH') {
      const add = p.age > 40 ? 0.08 * (p.age - 40) : 0;
      const f = (MEN.LH.med + add) / MEN.LH.med;
      const adj = [{ text: 'Reference: 1,043 healthy men (immunoassay); shaded: reference interval between men', strength: 'moderate', refs: ['yu2018'] }, flatNote];
      if (add) adj.push({ text: `Age ${p.age}: LH +0.08 IU/L per year after 40 (+${add.toFixed(1)} IU/L)`, strength: 'moderate', refs: ['camacho2013'] });
      return { samples: D => sample(D, () => [MEN.LH.med * f, MEN.LH.lo * f, MEN.LH.hi * f]), unit: 'IU/L', dayNote: 'flat within each day (within-day variation is small in men)', adj, notes };
    }
    return { unavailable: 'no verified value for men found', adj: [], notes: [{ text: 'Men do produce progesterone, but we found no verified reference value, so nothing is drawn (drawing zero would wrongly suggest none).', strength: 'gap' }] };
  }

  // ---------------- women
  const notes = [];
  const flat = { text: 'Drawn flat within each day: no published size of a daily rhythm in women\'s blood levels (a small early-morning peak was seen in salivary free estradiol)', strength: 'gap', refs: ['bao2003'] };
  if (p.sleep === 'short') notes.push({ text: 'Sleep restriction: no verified data in women, so not applied', strength: 'gap' });
  if (p.pill === 'pill') {
    if (h === 'T') return { unavailable: 'pill studies used different assays', adj: [], notes: [{ text: 'Combined pill: total testosterone 0.49 nmol/L lower on average, free testosterone 61% lower, SHBG 99 nmol/L higher. Not drawn: those studies used different assays from the reference curve.', strength: 'strong', refs: ['zimmerman2014'] }] };
    return { unavailable: 'no verified values on the pill', adj: [], notes: [{ text: 'Combined pill: ovulation is suppressed, so the body\'s own estradiol, progesterone and LH stay low without a monthly peak. We found no verified pooled values to draw.', strength: 'moderate', refs: ['frederiksen2020'] }, ...notes] };
  }
  const L = p.cycleLen;
  const days = phaseDays(L);
  if (h === 'T') {
    const anchors = WOMEN_T.anchors.map(([i, v]) => [days[i], v, WOMEN_T.lo, WOMEN_T.hi]);
    if (p.bmi !== 'normal' || p.activity === 'high' || p.age >= 40) notes.push({ text: 'Effects of BMI, activity and age on women\'s testosterone: no verified size, not applied', strength: 'gap' });
    return {
      samples: D => sample(D, x => cyclic(anchors, L, x)), unit: 'ng/dL',
      adj: [{ text: 'LC-MS/MS: early follicular → mid-cycle +50% → mid-luteal ≈ +25%; shaded: reference interval between women', strength: 'moderate', refs: WOMEN_T.refs }, flat],
      notes,
    };
  }
  const d = CYCLE[h];
  const adj = [{ text: `Cycle of ${L} days, ovulation ≈ day ${Math.round(ovulationDay(L))}; medians of 85 women placed on approximate days; shaded: 5th–95th pct between women`, strength: 'moderate', refs: ['anckaert2021', 'bull2019'] }];
  const F = [1, 1, 1, 1, 1, 1, 1];
  if (p.bmi === 'obese') {
    const e = { P4: 0.85, LH: 0.83, E2: 1 }[h];
    F.forEach((_, i) => { F[i] *= e; });
    adj.push({ text: h === 'E2' ? 'BMI 30+: total estradiol unchanged on average (free estradiol +22%)' : `BMI 30+: ${h === 'P4' ? 'progesterone' : 'LH'} ${pct(e)} on average across the cycle`, strength: 'moderate', refs: ['yeung2013'] });
  } else if (p.bmi === 'over') {
    const e = { P4: 1, LH: 0.9, E2: 1 }[h];
    F.forEach((_, i) => { F[i] *= e; });
    adj.push({ text: h === 'LH' ? 'BMI 25–30: LH −10% on average' : 'BMI 25–30: no significant change in this hormone', strength: 'weak', refs: ['yeung2013'] });
  }
  if (p.activity === 'high') {
    if (h === 'P4') {
      for (const i of [4, 5, 6]) F[i] *= 0.78;
      adj.push({ text: 'Very high past-week activity (top third, > 36 MET-h/week): luteal progesterone −22%', strength: 'moderate', refs: ['ahrens2014'] });
    } else adj.push({ text: 'Very high activity: no significant change in this hormone', strength: 'moderate', refs: ['ahrens2014'] });
    notes.push({ text: 'In a study of exercising women only 50% of cycles were ovulatory (96% in sedentary women); an anovulatory cycle has no progesterone rise. Not drawn.', strength: 'moderate', refs: ['desouza2010'] });
  }
  if (p.age >= 40) {
    if (h === 'E2') {
      F[0] *= 1.91;
      adj.push({ text: 'Age 40–45 vs 20–25: early-follicular estradiol +91% (305 vs 160 pmol/L); later phases not different', strength: 'weak', refs: ['klein1996'] });
    } else adj.push({ text: 'Age 40–45 vs 20–25: no difference in this hormone once cycles are aligned to the LH surge', strength: 'weak', refs: ['klein1996'] });
    notes.push({ text: 'Cycles shorten with age (average 27.4 d at 40–45 vs 30.3 d at 18–24); adjust the cycle length to see the timing shift.', strength: 'strong', refs: ['bull2019'] });
  }
  adj.push(flat);
  const anchors = days.map((x, i) => [x, d.med[i] * F[i], d.lo[i] * F[i], d.hi[i] * F[i]]);
  return { samples: D => sample(D, x => cyclic(anchors, L, x)), unit: d.unit, adj, notes, ovulation: ovulationDay(L) };
}
