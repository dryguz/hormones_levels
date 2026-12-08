// Profile model for the dashboard's monthly chart.
// Reference curves come from healthy-population studies (see data.js REFS and
// below). Profile settings multiply the reference by published AVERAGE effects.
// Every effect carries its source and an evidence rating; effects without a
// verified size are listed as notes and NOT applied.

import { CYCLE, CYCLE_LENGTH_BINS } from './data.js';

export const DAYS = 35;

// Extra references used only by the dashboard model.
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
  rothman2011: { cite: 'Rothman et al. Steroids 2011;76:177–82', pmid: '21070796', doi: '10.1016/j.steroids.2010.10.010', what: 'Testosterone across the cycle by LC-MS/MS, 31 women' },
};

export const HORMONES = {
  E2: { name: 'Estradiol', unitKey: 'E2' },
  P4: { name: 'Progesterone', unitKey: 'P4' },
  T: { name: 'Testosterone', unitKey: 'T' },
  LH: { name: 'LH', unitKey: 'LH' },
};

// ---------------------------------------------------------------- profiles
export function defaultProfiles() {
  return [
    { slot: 0, sex: 'F', age: 30, bmi: 'normal', cycleLen: 28, pill: 'none', activity: 'typical', sleep: 'normal', sample: 'am' },
    { slot: 1, sex: 'M', age: 30, bmi: 'normal', cycleLen: 28, pill: 'none', activity: 'typical', sleep: 'normal', sample: 'am' },
  ];
}
export function newProfile(slot) {
  return { slot, sex: 'M', age: 60, bmi: 'obese', cycleLen: 28, pill: 'none', activity: 'typical', sleep: 'normal', sample: 'am' };
}
const BMI_LABEL = { normal: 'BMI <25', over: 'BMI 25–30', obese: 'BMI 30+' };
export function summary(p) {
  const parts = [`${p.age} y`, BMI_LABEL[p.bmi]];
  if (p.sex === 'F') parts.splice(1, 0, p.pill === 'pill' ? 'combined pill' : `${p.cycleLen}-day cycle`);
  else parts.push(p.sample === 'pm' ? 'afternoon sample' : 'morning sample');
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
    { key: 'pill', label: 'Contraception', options: [['none', 'None'], ['pill', 'Combined pill']] },
    { key: 'cycleLen', label: 'Cycle length', type: 'range', min: 21, max: 35, unit: 'd', hideIf: p => p.pill === 'pill' },
    { key: 'bmi', label: 'BMI', options: BMI_OPTS },
    { key: 'activity', label: 'Activity', options: [['typical', 'Typical'], ['high', 'Very high']] },
    { key: 'sleep', label: 'Last week', options: [['normal', 'Normal sleep'], ['short', '5 h/night']] },
  ],
  M: [
    { key: 'age', label: 'Age', type: 'range', min: 18, max: 80, unit: 'y' },
    { key: 'bmi', label: 'BMI', options: BMI_OPTS },
    { key: 'activity', label: 'Activity', options: [['typical', 'Typical'], ['high', 'Endurance']] },
    { key: 'sample', label: 'Blood drawn', options: [['am', '8–10 am'], ['pm', 'Afternoon']] },
    { key: 'sleep', label: 'Last week', options: [['normal', 'Normal sleep'], ['short', '5 h/night']] },
  ],
};

// ---------------------------------------------------------------- references for levels
// Men: total testosterone, healthy non-obese 19–39 y (2.5th / 50th / 97.5th pct).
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
// Women: testosterone by LC-MS/MS. Medians at early follicular, mid-cycle and
// mid-luteal (Rothman 2011; mid-luteal ≈ +25% vs early follicular), range from
// daily LC-MS/MS sampling (Bui 2013).
const WOMEN_T = { unit: 'ng/dL', ef: 15.4, mid: 22.7, ml: 15.4 * 1.25, lo: 8.7, hi: 48.7, bandName: 'reference interval', refs: ['rothman2011', 'bui2013'] };

// ---------------------------------------------------------------- cycle placement
function lutealFor(L) {
  const b = CYCLE_LENGTH_BINS;
  return (L <= 24 ? b[1] : L <= 30 ? b[2] : L <= 35 ? b[3] : b[4]).lut;
}
// Approximate day of each of the 7 Anckaert sub-phases for a cycle of length L.
function phaseDays(L) {
  const lut = lutealFor(L);
  const F = L - lut; // approximate ovulation day
  return [2.5, F * 0.5, F - 2, F, F + 0.25 * lut, F + 0.55 * lut, F + 0.9 * lut];
}
function cycleSeries(L, h, factors) {
  const d = CYCLE[h];
  const days = phaseDays(L);
  const points = [], band = [];
  for (let k = 0; k * L < DAYS; k++) {
    days.forEach((x0, i) => {
      const x = x0 + k * L;
      if (x > DAYS) return;
      const f = factors(i);
      points.push([x, d.med[i] * f]);
      band.push([x, d.lo[i] * f, d.hi[i] * f]);
    });
  }
  return { points, band, unit: d.unit, bandName: '5th–95th pct' };
}
function womenTSeries(L, f) {
  const days = phaseDays(L);
  const pts = [], band = [];
  for (let k = 0; k * L < DAYS; k++) {
    [[days[0], WOMEN_T.ef], [days[3], WOMEN_T.mid], [days[5], WOMEN_T.ml]].forEach(([x0, v]) => {
      const x = x0 + k * L;
      if (x > DAYS) return;
      pts.push([x, v * f]);
      band.push([x, WOMEN_T.lo * f, WOMEN_T.hi * f]);
    });
  }
  return { points: pts, band, unit: WOMEN_T.unit, bandName: WOMEN_T.bandName };
}
function flatSeries(ref, f) {
  const xs = [1, 7, 14, 21, 28, 35];
  return {
    points: ref.med == null ? [] : xs.map(x => [x, ref.med * f]),
    band: xs.map(x => [x, ref.lo * f, ref.hi * f]),
    unit: ref.unit, bandName: ref.bandName,
  };
}

// ---------------------------------------------------------------- modifiers
const lerp = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));
const pct = f => `${f >= 1 ? '+' : '−'}${Math.round(Math.abs(f - 1) * 100)}%`;

function menT(p) {
  const [lo, med, hi] = menTRef(p.age);
  const adj = [];
  const notes = [];
  if (p.age <= 39) adj.push({ text: 'Reference: healthy non-obese men 19–39 y (harmonized assays, 2.5th–97.5th pct)', strength: 'strong', refs: ['travison2017'] });
  else if (p.age < 45) adj.push({ text: `Age ${p.age}: between the 19–39 y reference and the 45–49 y band (interpolated)`, strength: 'moderate', refs: ['travison2017', 'aribas2022'] });
  else adj.push({ text: `Age ${p.age}: population reference for this age (LC-MS/MS, 5th–95th pct); median ${med.toFixed(1)} nmol/L vs 18.4 at 19–39 y`, strength: 'moderate', refs: ['aribas2022'] });
  let f = 1;
  if (p.bmi !== 'normal') {
    const d = p.bmi === 'obese' ? 5.09 : 2.32;
    const a = (med - d) / med;
    f *= a;
    adj.push({ text: `BMI ${p.bmi === 'obese' ? '30+' : '25–30'}: total testosterone −${d} nmol/L on average vs BMI < 25 (${pct(a)} here; measured in men 40–79)`, strength: 'strong', refs: ['wu2008'] });
  }
  if (p.sample === 'pm') {
    const a = lerp(0.775, 0.90, (p.age - 35) / 35);
    f *= a;
    adj.push({ text: `Afternoon blood draw: ${pct(a)} vs 8 am (20–25% at age 30–40, ~10% at 70)`, strength: 'moderate', refs: ['brambilla2009'] });
  }
  if (p.sleep === 'short') {
    f *= 0.88;
    adj.push({ text: '1 week of 5-h nights: −10 to −15% (shown as −12%; 10 young men)', strength: 'moderate', refs: ['leproult2011'] });
  }
  if (p.activity === 'high') notes.push({ text: 'Endurance training: some heavily trained men have 50–75% of sedentary levels, but there is no reliable average effect, so nothing is applied.', strength: 'weak', refs: ['hackney2018'] });
  return { ref: { unit: 'nmol/L', med, lo, hi, bandName: p.age <= 39 ? '2.5th–97.5th pct' : '5th–95th pct' }, f, adj, notes };
}

export function seriesFor(p, h) {
  if (p.sex === 'M') {
    if (h === 'T') {
      const { ref, f, adj, notes } = menT(p);
      return { ...flatSeries(ref, f), adjustments: adj, notes };
    }
    const notes = [];
    if (p.bmi !== 'normal' || p.activity === 'high' || p.sleep === 'short' || p.sample === 'pm') notes.push({ text: `Profile effects on ${HORMONES[h].name.toLowerCase()} in men are not modelled (no verified average sizes).`, strength: 'gap' });
    if (h === 'E2') {
      return { ...flatSeries(MEN.E2, 1), short: 'range only', adjustments: [{ text: 'Reference interval for men (LC-MS/MS); no median reported, so only the range is drawn. Studies disagree on whether it rises or falls with age.', strength: 'moderate', refs: ['verdonk2019', 'aribas2022'] }], notes };
    }
    if (h === 'LH') {
      let add = p.age > 40 ? 0.08 * (p.age - 40) : 0;
      const f = (MEN.LH.med + add) / MEN.LH.med;
      const adj = [{ text: 'Reference: 1,043 healthy men (immunoassay)', strength: 'moderate', refs: ['yu2018'] }];
      if (add) adj.push({ text: `Age ${p.age}: LH +0.08 IU/L per year after 40 (+${add.toFixed(1)} IU/L)`, strength: 'moderate', refs: ['camacho2013'] });
      return { ...flatSeries(MEN.LH, f), adjustments: adj, notes };
    }
    return { unavailable: 'No verified reference value for progesterone in men was found, so none is drawn.', adjustments: [], notes: [] };
  }
  // women
  const notes = [];
  if (p.sleep === 'short') notes.push({ text: 'Sleep restriction: no verified data in women, so not applied', strength: 'gap' });
  if (h === 'T') {
    let f = 1;
    const adj = [{ text: 'Reference: LC-MS/MS, early follicular → mid-cycle (+50%) → mid-luteal (≈ +25%); range from daily sampling', strength: 'moderate', refs: WOMEN_T.refs }];
    if (p.pill === 'pill') {
      return { unavailable: 'Combined pill: total testosterone is 0.49 nmol/L lower on average, free testosterone 61% lower and SHBG 99 nmol/L higher (meta-analysis of 42 studies). Not drawn: those studies used different assays from the reference curve, so the absolute shift cannot be transferred to it.', adjustments: [{ text: 'Source of the pill effects', strength: 'strong', refs: ['zimmerman2014'] }], notes };
    }
    if (p.bmi !== 'normal' || p.activity === 'high' || p.age >= 40) notes.push({ text: 'Effects of BMI, activity and age on women\'s testosterone: no verified size, not applied', strength: 'gap' });
    return { ...womenTSeries(p.cycleLen, f), adjustments: adj, notes };
  }
  if (p.pill === 'pill') {
    return { unavailable: 'Combined pill: ovulation is suppressed, so the body\'s own estradiol, progesterone and LH stay low without a monthly peak. We found no verified pooled values to draw.', adjustments: [], notes };
  }
  const adj = [{ text: `Natural cycle of ${p.cycleLen} days; phase values (85 women) placed on approximate days; luteal phase ≈ ${lutealFor(p.cycleLen)} d`, strength: 'moderate', refs: ['anckaert2021', 'bull2019'] }];
  const phaseF = [1, 1, 1, 1, 1, 1, 1];
  // BMI (BioCycle, cycle-mean differences vs BMI < 25, adjusted)
  if (p.bmi === 'obese') {
    const e = { P4: 0.85, LH: 0.83, E2: 1 }[h];
    for (let i = 0; i < 7; i++) phaseF[i] *= e;
    adj.push({ text: h === 'E2' ? 'BMI 30+: total estradiol unchanged on average (free estradiol +22%)' : `BMI 30+: ${h === 'P4' ? 'progesterone' : 'LH'} ${pct(e)} on average across the cycle`, strength: 'moderate', refs: ['yeung2013'] });
  } else if (p.bmi === 'over') {
    const e = { P4: 1, LH: 0.9, E2: 1 }[h];
    for (let i = 0; i < 7; i++) phaseF[i] *= e;
    adj.push({ text: h === 'LH' ? 'BMI 25–30: LH −10% on average' : 'BMI 25–30: no significant change in this hormone', strength: 'weak', refs: ['yeung2013'] });
  }
  // Physical activity (BioCycle): luteal progesterone
  if (p.activity === 'high') {
    if (h === 'P4') {
      for (const i of [4, 5, 6]) phaseF[i] *= 0.78;
      adj.push({ text: 'Very high past-week activity (top third, > 36 MET-h/week): luteal progesterone −22%', strength: 'moderate', refs: ['ahrens2014'] });
    } else adj.push({ text: 'Very high activity: no significant change in this hormone in BioCycle', strength: 'moderate', refs: ['ahrens2014'] });
    notes.push({ text: 'In a study of exercising women, only 50% of cycles were ovulatory (vs 96% in sedentary women); an anovulatory cycle has no progesterone rise. Not drawn.', strength: 'moderate', refs: ['desouza2010'] });
  }
  // Age (only 40–45 vs 20–25 is measured)
  if (p.age >= 40) {
    if (h === 'E2') {
      phaseF[0] *= 1.91;
      adj.push({ text: 'Age 40–45 vs 20–25: early-follicular estradiol +91% (305 vs 160 pmol/L); later phases not different', strength: 'weak', refs: ['klein1996'] });
    } else adj.push({ text: 'Age 40–45 vs 20–25: no difference in this hormone once cycles are aligned to the LH surge', strength: 'weak', refs: ['klein1996'] });
    notes.push({ text: 'Cycles shorten with age (average 27.4 d at 40–45 vs 30.3 d at 18–24); set the cycle length to see the timing shift.', strength: 'strong', refs: ['bull2019'] });
  }
  return { ...cycleSeries(p.cycleLen, h, i => phaseF[i]), adjustments: adj, notes };
}
