// All numbers on the dashboard come from this file. Every value carries a
// reference key (see REFS). Values were checked against PubMed abstracts or
// PMC full texts; see /research/*.md for the extraction notes.

// ---------------------------------------------------------------- units
// Conversion factors (SI per conventional unit), from molar masses:
// estradiol 272.4 g/mol, progesterone 314.5, testosterone 288.4, cortisol 362.5.
export const UNITS = {
  E2: { si: 'pmol/L', conv: 'pg/mL', factor: 3.671 },
  P4: { si: 'nmol/L', conv: 'ng/mL', factor: 3.18 },
  T: { si: 'nmol/L', conv: 'ng/dL', factor: 0.0347 },
  CORT: { si: 'nmol/L', conv: 'µg/dL', factor: 27.59 },
  LH: { si: 'IU/L', conv: 'IU/L', factor: 1 },
};

// ---------------------------------------------------------------- references
export const REFS = {
  anckaert2021: { cite: 'Anckaert et al. Pract Lab Med 2021;25:e00211', pmid: '33869706', doi: '10.1016/j.plabm.2021.e00211', what: 'Serum E2, LH and progesterone across one natural cycle, 85 women, Roche Elecsys immunoassays' },
  verdonk2019: { cite: 'Verdonk et al. Clin Chim Acta 2019;495:198–204', pmid: '30981845', doi: '10.1016/j.cca.2019.04.062', what: 'Estradiol reference intervals (LC-MS/MS) in cycling women (n=30, daily samples), men (n=64) and postmenopausal women (n=33)' },
  bull2019: { cite: 'Bull et al. npj Digit Med 2019;2:83', pmid: '31482137', doi: '10.1038/s41746-019-0152-7', what: '612,613 ovulatory cycles from 124,648 app users; ovulation from basal body temperature' },
  fehring2006: { cite: 'Fehring et al. J Obstet Gynecol Neonatal Nurs 2006;35:376–84', pmid: '16700687', doi: '10.1111/j.1552-6909.2006.00051.x', what: '141 women, 1,060 cycles, urinary LH monitor' },
  mumford2013: { cite: 'Mumford et al. Hum Reprod 2013;28:1853–62 (BioCycle)', pmid: '23562957', doi: '10.1093/humrep/det085', what: '259 regularly cycling women, 509 cycles' },
  li2014: { cite: 'Li et al. Epidemiol Rev 2014;36:137–47', pmid: '24275546', doi: '10.1093/epirev/mxt012', what: 'Meta-analysis of subclinical ovulatory disturbances, 6 studies' },
  braunstein2011: { cite: 'Braunstein et al. J Sex Med 2011;8:2924–34', pmid: '21771278', doi: '10.1111/j.1743-6109.2011.02380.x', what: 'Testosterone in 161 normally cycling women (immunoassay)' },
  bui2013: { cite: 'Bui et al. Steroids 2013;78:96–101', pmid: '23127814', doi: '10.1016/j.steroids.2012.10.010', what: 'Daily testosterone across the cycle, 25 women, LC-MS/MS' },
  stern2024: { cite: 'Stern & Casto. Horm Behav 2024;164:105608', pmid: '39053138', doi: '10.1016/j.yhbeh.2024.105608', what: 'Salivary testosterone across the cycle, 339 women' },
  zimmerman2014: { cite: 'Zimmerman et al. Hum Reprod Update 2014;20:76–105', pmid: '24082040', doi: '10.1093/humupd/dmt038', what: 'Meta-analysis: combined oral contraceptives and androgens/SHBG, 42 studies' },
  frederiksen2020: { cite: 'Frederiksen et al. J Clin Endocrinol Metab 2020;105:754–68', pmid: '31720688', doi: '10.1210/clinem/dgz196', what: 'Sex steroids by LC-MS/MS across ages, both sexes' },
  travison2017: { cite: 'Travison et al. J Clin Endocrinol Metab 2017;102:1161–73', pmid: '28324103', doi: '10.1210/jc.2016-2935', what: 'Harmonized testosterone reference ranges, 9,054 men in 4 cohorts' },
  brambilla2009: { cite: 'Brambilla et al. J Clin Endocrinol Metab 2009;94:907–13', pmid: '19088162', doi: '10.1210/jc.2008-1902', what: 'Diurnal variation of testosterone over clinic hours, 66 men aged 30–80' },
  diver2003: { cite: 'Diver et al. Clin Endocrinol 2003;58:710–7', pmid: '12780747', doi: '10.1046/j.1365-2265.2003.01772.x', what: '24-h testosterone profiles every 30 min, 18 men' },
  bremner1983: { cite: 'Bremner et al. J Clin Endocrinol Metab 1983;56:1278–81', pmid: '6841562', doi: '10.1210/jcem-56-6-1278', what: '24-h testosterone in 17 young and 12 old men' },
  brambilla2007: { cite: 'Brambilla et al. Clin Endocrinol 2007;67:853–62', pmid: '18052942', doi: '10.1111/j.1365-2265.2007.02976.x', what: 'Within-person variation of reproductive hormones in 132 men over 6 months' },
  brambilla2007s: { cite: 'Brambilla et al. J Clin Endocrinol Metab 2007;92:4224–9', pmid: '17684044', doi: '10.1210/jc.2007-1303', what: 'Seasonal variation, 121 men over 6 months' },
  doering1975: { cite: 'Doering et al. J Clin Endocrinol Metab 1975;40:492–500', pmid: '1117056', doi: '10.1210/jcem-40-3-492', what: 'Testosterone every 2nd day for 2 months, 20 men' },
  hirschenhauser2002: { cite: 'Hirschenhauser et al. Horm Behav 2002;42:172–81', pmid: '12367570', doi: '10.1006/hbeh.2002.1815', what: 'Daily salivary testosterone for 90 days, 27 men' },
  gross1985: { cite: 'Gross et al. J Clin Endocrinol Metab 1985;60:197–202', pmid: '3917266', doi: '10.1210/jcem-60-1-197', what: 'LH pulses sampled every 10 min, 7 men' },
  santi2019: { cite: 'Santi et al. Front Endocrinol 2019;10:914', pmid: '31998242', doi: '10.3389/fendo.2019.00914', what: 'Seasonality of testosterone, 7,491 men' },
  miller2023: { cite: 'Miller et al. Urol Res Pract 2023;49:307–11', pmid: '37877878', doi: '10.5152/tud.2023.23077', what: 'Seasonality of morning testosterone (LC-MS/MS), ~25,700 values' },
  feldman2002: { cite: 'Feldman et al. J Clin Endocrinol Metab 2002;87:589–98', pmid: '11836290', doi: '10.1210/jcem.87.2.8201', what: 'Massachusetts Male Aging Study, 1,709 men' },
  harman2001: { cite: 'Harman et al. J Clin Endocrinol Metab 2001;86:724–31', pmid: '11158037', doi: '10.1210/jcem.86.2.7219', what: 'Baltimore Longitudinal Study of Aging, 890 men' },
  snyder2016: { cite: 'Snyder et al. N Engl J Med 2016;374:611–24', pmid: '26886521', doi: '10.1056/NEJMoa1506119', what: 'Testosterone Trials, 790 men ≥65 with low testosterone' },
  walther2019: { cite: 'Walther et al. JAMA Psychiatry 2019;76:31–40', pmid: '30427999', doi: '10.1001/jamapsychiatry.2018.2734', what: 'Meta-analysis of 27 RCTs of testosterone and depressive symptoms' },
  debono2009: { cite: 'Debono et al. J Clin Endocrinol Metab 2009;94:1548–54', pmid: '19223520', doi: '10.1210/jc.2008-2380', what: 'Circadian cortisol parameters in 33 healthy adults' },
  pruessner1997: { cite: 'Pruessner et al. Life Sci 1997;61:2539–49', pmid: '9416776', doi: '10.1016/s0024-3205(97)01008-4', what: 'Cortisol awakening response, 3 studies, n=152' },
  hellhammer2007: { cite: 'Hellhammer et al. Psychoneuroendocrinology 2007;32:80–6', pmid: '17127010', doi: '10.1016/j.psyneuen.2006.10.005', what: 'State vs trait components of the awakening response over 6 days' },
  stalder2016: { cite: 'Stalder et al. Psychoneuroendocrinology 2016;63:414–32', pmid: '26563991', doi: '10.1016/j.psyneuen.2015.10.010', what: 'Expert consensus guidelines on the awakening response' },
  kirschbaum1999: { cite: 'Kirschbaum et al. Psychosom Med 1999;61:154–62', pmid: '10204967', doi: '10.1097/00006842-199903000-00006', what: 'Stress cortisol by sex, cycle phase and pill use, n=81' },
  klusmann2022: { cite: 'Klusmann et al. Front Neuroendocrinol 2022;66:100998', pmid: '35597328', doi: '10.1016/j.yfrne.2022.100998', what: 'Meta-analysis of cortisol across the menstrual cycle, 121 studies' },
  perogamvros2011: { cite: 'Perogamvros et al. Clin Endocrinol 2011;74:30–6', pmid: '21054475', doi: '10.1111/j.1365-2265.2010.03897.x', what: 'CBG, oestrogen and total vs free cortisol' },
  gu2022: { cite: 'Gu et al. Compr Psychoneuroendocrinol 2022;10:100125', pmid: '35755200', doi: '10.1016/j.cpnec.2022.100125', what: 'Meta-analysis of salivary cortisol in the Trier Social Stress Test, 5,171 adults' },
  millerk2019: { cite: 'Miller & Kirschbaum. Psychoneuroendocrinology 2019;105:147–54', pmid: '30611610', doi: '10.1016/j.psyneuen.2018.12.236', what: '237 TSST studies, n=8,487' },
  dickerson2004: { cite: 'Dickerson & Kemeny. Psychol Bull 2004;130:355–91', pmid: '15122924', doi: '10.1037/0033-2909.130.3.355', what: 'Meta-analysis of 208 laboratory stressor studies' },
  zeitzer1999: { cite: 'Zeitzer et al. Am J Med 1999;107:432–6', pmid: '10569297', doi: '10.1016/s0002-9343(99)00266-1', what: 'Melatonin in 98 young men and older adults' },
  luboshitzky1996: { cite: 'Luboshitzky et al. J Pineal Res 1996;20:72–8', pmid: '8815190', doi: '10.1111/j.1600-079x.1996.tb00242.x', what: 'Night-time melatonin sampling, control women n=6' },
  tortosa1989: { cite: 'Tortosa et al. Acta Endocrinol 1989;120:574–8', pmid: '2728803', doi: null, what: 'Day/night melatonin, 4 women' },
  ho1987: { cite: 'Ho et al. J Clin Endocrinol Metab 1987;64:51–8', pmid: '3782436', doi: '10.1210/jcem-64-1-51', what: '24-h growth hormone by sex and age' },
  spiegel1995: { cite: 'Spiegel et al. Sleep 1995;18:543–8', pmid: '8552924', doi: null, what: 'Prolactin and sleep, 10 men' },
  leproult2011: { cite: 'Leproult & Van Cauter. JAMA 2011;305:2173–4', pmid: '21632481', doi: '10.1001/jama.2011.710', what: '1 week of 5-h sleep, 10 young men' },
  su2021: { cite: 'Su et al. Sleep Med 2021', pmid: '34801825', doi: '10.1016/j.sleep.2021.10.031', what: 'Meta-analysis: sleep deprivation and testosterone, 18 studies, 252 men' },
  leproult1997: { cite: 'Leproult et al. Sleep 1997', pmid: '9415946', doi: null, what: 'Evening cortisol after partial and total sleep loss, young men' },
  spiegel1999: { cite: 'Spiegel et al. Lancet 1999', pmid: '10543671', doi: '10.1016/S0140-6736(99)01376-8', what: '6 nights of 4 h in bed, 11 young men' },
  hill2008: { cite: 'Hill et al. J Endocrinol Invest 2008;31:587–91', pmid: '18787373', doi: '10.1007/BF03345606', what: 'Cortisol after 30 min at 40/60/80% VO₂max, 12 men' },
  kraemer2005: { cite: 'Kraemer & Ratamess. Sports Med 2005', pmid: '15831061', doi: null, what: 'Review: hormonal responses to resistance exercise' },
  vingren2010: { cite: 'Vingren et al. Sports Med 2010', pmid: '21058750', doi: null, what: 'Review: testosterone and resistance exercise' },
  west2010: { cite: 'West et al. J Appl Physiol 2010', pmid: '19910330', doi: '10.1152/japplphysiol.01147.2009', what: 'Exercise-induced hormone rises vs muscle growth, 12 men' },
  morton2018: { cite: 'Morton et al. Front Physiol 2018', pmid: '30356739', doi: '10.3389/fphys.2018.01373', what: 'Hormones vs hypertrophy, 49 trained men' },
  hackney2005: { cite: 'Hackney et al. Acta Physiol Hung 2005', pmid: '16268050', doi: null, what: 'Review: exercise-hypogonadal male condition' },
  loucks2003: { cite: 'Loucks & Thuma. J Clin Endocrinol Metab 2003', pmid: '12519869', doi: '10.1210/jc.2002-020369', what: 'Energy availability and LH pulsatility, 29 women' },
  kruger1998: { cite: 'Krüger et al. Psychoneuroendocrinology 1998', pmid: '9695139', doi: null, what: 'Hormones around orgasm, 10 men' },
  exton1999: { cite: 'Exton et al. Psychosom Med 1999', pmid: '10367606', doi: null, what: 'Hormones around orgasm, 10 women' },
  exton2001c: { cite: 'Exton et al. Psychoneuroendocrinology 2001', pmid: '11166491', doi: null, what: 'Coitus and prolactin, 10 couples' },
  exton2000: { cite: 'Exton et al. 2000', pmid: '10674282', doi: null, what: 'Sexual arousal without orgasm, 9 men + 9 women' },
  kruger2003: { cite: 'Krüger et al. J Endocrinol 2003', pmid: '12697037', doi: null, what: 'Orgasm with 2-min sampling, 10 men' },
  brody2006: { cite: 'Brody & Krüger. Biol Psychol 2006', pmid: '16095799', doi: null, what: 'Prolactin after intercourse vs masturbation, pooled 3 studies' },
  exton2001a: { cite: 'Exton et al. World J Urol 2001', pmid: '11760788', doi: null, what: '3-week abstinence, 10 men' },
  vananders2007: { cite: 'van Anders et al. Horm Behav 2007', pmid: '17320881', doi: null, what: 'Salivary testosterone in women around intercourse, n=16' },
  escasa2011: { cite: 'Escasa et al. Arch Sex Behav 2011', pmid: '21165688', doi: null, what: 'Salivary testosterone in men at a sex club (naturalistic)' },
  szeto2011: { cite: 'Szeto et al. Psychosom Med 2011', pmid: '21636661', doi: '10.1097/PSY.0b013e31821df0c2', what: 'Oxytocin assay validity' },
  caronia2013: { cite: 'Caronia et al. Clin Endocrinol 2013;78:291–6', pmid: '22804876', doi: '10.1111/j.1365-2265.2012.04486.x', what: '75 g glucose drink and testosterone, 74 men' },
  valimaki1990: { cite: 'Välimäki et al. Alcohol Clin Exp Res 1990', pmid: '2128439', doi: null, what: '1.5 g/kg ethanol, 8 men' },
  valimaki1984: { cite: 'Välimäki et al. Alcohol 1984', pmid: '6443186', doi: null, what: '1.75 g/kg ethanol, 8 men' },
  rojdmark2001: { cite: 'Röjdmark et al. Clin Endocrinol 2001', pmid: '11894976', doi: null, what: 'Moderate alcohol, 7 women + 7 men' },
  romans2012: { cite: 'Romans et al. Gend Med 2012;9:361–84', pmid: '23036262', doi: '10.1016/j.genm.2012.07.003', what: 'Systematic review of 47 prospective daily-mood studies' },
  ruble1977: { cite: 'Ruble. Science 1977;197:291–2', pmid: '560058', doi: '10.1126/science.560058', what: 'Expectancy and premenstrual symptom reports' },
  schmidt1998: { cite: 'Schmidt et al. N Engl J Med 1998;338:209–16', pmid: '9435325', doi: '10.1056/NEJM199801223380401', what: 'Hormone suppression and add-back in women with and without PMS' },
  dubey2017: { cite: 'Dubey et al. Mol Psychiatry 2017;22:1172–84', pmid: '28044059', doi: '10.1038/mp.2016.229', what: 'Cellular differences in women with PMDD' },
  freeman2003: { cite: 'Freeman. Psychoneuroendocrinology 2003;28 Suppl 3:25–37', pmid: '12892988', doi: null, what: 'Review: PMS diagnosis and treatment' },
  reilly2024: { cite: 'Reilly et al. J Affect Disord 2024;349:534–40', pmid: '38199397', doi: '10.1016/j.jad.2024.01.066', what: 'Meta-analysis of PMDD prevalence, 50,659 participants' },
  bloch2000: { cite: 'Bloch et al. Am J Psychiatry 2000;157:924–30', pmid: '10831472', doi: '10.1176/appi.ajp.157.6.924', what: 'Simulated pregnancy and withdrawal, women with vs without past postpartum depression' },
  schmidt2015: { cite: 'Schmidt et al. JAMA Psychiatry 2015;72:714–26', pmid: '26018333', doi: '10.1001/jamapsychiatry.2015.0111', what: 'Estradiol withdrawal in women with vs without past perimenopausal depression' },
  gordon2016: { cite: 'Gordon et al. Menopause 2016;23:257–66', pmid: '26529616', doi: '10.1097/GME.0000000000000528', what: 'Estradiol variability and depressive symptoms in the menopause transition, n=52' },
  geniole2020: { cite: 'Geniole et al. Horm Behav 2020;123:104644', pmid: '31785281', doi: '10.1016/j.yhbeh.2019.104644', what: 'Meta-analysis: testosterone and human aggression' },
  dekkers2019: { cite: 'Dekkers et al. Neurosci Biobehav Rev 2019;96:250–71', pmid: '30529754', doi: '10.1016/j.neubiorev.2018.12.004', what: 'Meta-analysis of the dual-hormone hypothesis, n=8,538' },
  gildersleeve2014: { cite: 'Gildersleeve et al. Psychol Bull 2014;140:1205–59', pmid: '24564172', doi: '10.1037/a0035438', what: 'Meta-analysis: ovulatory shifts in mate preferences' },
  wood2014: { cite: 'Wood et al. Emotion Rev 2014;6:229–49', pmid: null, doi: '10.1177/1754073914523073', what: 'Meta-analysis: cycle effects on mate preferences' },
  jones2018: { cite: 'Jones et al. Psychol Sci 2018;29:996–1005', pmid: '29708849', doi: '10.1177/0956797618760197', what: 'Hormones and facial-masculinity preference, 584 women, longitudinal' },
  skovlund2016: { cite: 'Skovlund et al. JAMA Psychiatry 2016;73:1154–62', pmid: '27680324', doi: '10.1001/jamapsychiatry.2016.2387', what: 'Danish registry, 1,061,997 women' },
  zethraeus2017: { cite: 'Zethraeus et al. Fertil Steril 2017;107:1238–45', pmid: '28433366', doi: '10.1016/j.fertnstert.2017.02.120', what: 'RCT of a combined pill vs placebo, 340 women' },
  freehormone2021: { cite: 'The free hormone hypothesis (review). JBMR Plus 2021', pmid: '33553985', doi: '10.1002/jbm4.10418', what: 'Binding of steroid hormones in blood (review table)' },
  goldman2017: { cite: 'Goldman et al. Endocr Rev 2017;38:302–24', pmid: '28673039', doi: '10.1210/er.2017-00025', what: 'Review: SHBG and free testosterone' },
};

// ---------------------------------------------------------------- 1. Estradiol: women vs men, same assay
// Verdonk 2019, LC-MS/MS. Reference intervals as reported (pmol/L).
export const E2_SAME_ASSAY = [
  { group: 'women', label: 'Early follicular', sub: 'days −15 to −6 from LH peak', lo: 31, hi: 771 },
  { group: 'women', label: 'Late follicular', sub: 'days −5 to −1', lo: 104, hi: 1742 },
  { group: 'women', label: 'LH-peak day', sub: 'day 0', lo: 275, hi: 2864 },
  { group: 'women', label: 'Early luteal', sub: 'days +1 to +4', lo: 95, hi: 1188 },
  { group: 'women', label: 'Mid-luteal', sub: 'days +5 to +9', lo: 151, hi: 1941 },
  { group: 'women', label: 'Late luteal', sub: 'days +10 to +14', lo: 39, hi: 1769 },
  { group: 'men', label: 'Men', sub: 'n = 64', lo: 12, hi: 136 },
  { group: 'post', label: 'Postmenopausal women', sub: 'n = 33', lo: null, hi: 26, openLow: true },
];

// ---------------------------------------------------------------- 2. Testosterone: women vs men
export const T_RANGES = [
  { group: 'men', label: 'Men 19–39 y, non-obese', sub: '2.5th–97.5th pct, harmonized assays', lo: 264, mid: 531, hi: 916, ref: 'travison2017' },
  { group: 'women', label: 'Women, ~30 y', sub: '5th–95th pct, immunoassay', lo: 15, hi: 46, ref: 'braunstein2011' },
  { group: 'women', label: 'Women, cycling', sub: 'reference interval, LC-MS/MS', lo: 8.7, hi: 48.7, ref: 'bui2013' },
];

// ---------------------------------------------------------------- 3. Menstrual cycle (Anckaert 2021)
// Median (5th–95th percentile) by sub-phase. Sub-phase day boundaries are in the
// paper's supplement (not verified here), so phases are plotted as ordered
// categories, not as days.
export const CYCLE_PHASES = ['Early follicular', 'Mid follicular', 'Late follicular', 'Ovulation', 'Early luteal', 'Mid luteal', 'Late luteal'];
export const CYCLE_SHORT = ['Early fol.', 'Mid fol.', 'Late fol.', 'Ovulation', 'Early lut.', 'Mid lut.', 'Late lut.'];
export const CYCLE = {
  n: [78, 83, 84, 79, 85, 81, 84],
  E2: { unit: 'pmol/L', med: [125, 172, 464, 817, 390, 505, 396], lo: [75.5, 95.6, 182, 222, 188, 244, 111], hi: [231, 294, 858, 2212, 658, 1123, 815] },
  LH: { unit: 'IU/L', med: [6.41, 7.36, 8.52, 24.0, 9.66, 5.36, 5.00], lo: [3.12, 4.36, 5.12, 7.66, 4.90, 1.97, 1.86], hi: [9.79, 13.2, 16.3, 71.1, 16.1, 11.6, 11.7] },
  P4: { unit: 'nmol/L', med: [0.380, 0.210, 0.188, 1.59, 22.6, 39.2, 18.2], lo: [0.159, 0.159, 0.159, 0.159, 7.53, 15.2, 1.71], hi: [1.03, 0.700, 0.688, 7.49, 48.0, 66.5, 43.1] },
};

// Bull 2019: share of ovulatory cycles by length, with mean phase lengths (days).
export const CYCLE_LENGTH_BINS = [
  { label: '15–20 days', share: 0.5, shareText: '<1%', fol: 10.4, lut: 8.0 },
  { label: '21–24 days', share: 8, fol: 12.4, folSd: 2.2, lut: 11.0, lutSd: 2.2 },
  { label: '25–30 days', share: 65, fol: 15.2, folSd: 2.5, lut: 12.4, lutSd: 2.2 },
  { label: '31–35 days', share: 19, fol: 19.5, folSd: 2.7, lut: 12.9, lutSd: 2.3 },
  { label: '36–50 days', share: 7, fol: 26.8, folSd: 4.5, lut: 12.9, lutSd: 2.8 },
];
export const CYCLE_BY_AGE = [
  { age: '18–24', len: 30.3 }, { age: '25–29', len: 29.9 }, { age: '30–34', len: 29.2 }, { age: '35–39', len: 28.2 }, { age: '40–45', len: 27.4 },
];

// ---------------------------------------------------------------- 4. Daily rhythms
export const CORTISOL_DAY = {
  unit: 'µg/dL',
  // hours on a 18:00 -> 18:00 axis (24 = midnight, 32.53 = 08:32 next morning)
  nadir: { x: 24.3, v: 2.0, lo: 1.5, hi: 2.5, label: 'Nadir ~00:18 (<2 µg/dL)' },
  peak: { x: 32.53, v: 15.5, lo: 11.7, hi: 20.6, label: 'Peak ~08:32' },
  quiescent: [19 + 43 / 60, 29 + 31 / 60],
};

// ---------------------------------------------------------------- 5. Within-person swing vs between-person spread
// fold = high ÷ low. `atLeast` marks lower bounds.
export const FOLD_WITHIN = [
  { label: 'Progesterone', sub: 'cycle: late follicular → mid-luteal median', v: 208, atLeast: true, note: '0.188 → 39.2 nmol/L. Follicular values sit at the assay floor, so the true ratio is likely larger.', ref: 'anckaert2021' },
  { label: 'Cortisol', sub: '24 h: night nadir → morning peak', v: 7.75, atLeast: true, note: '<2 → 15.5 µg/dL (n = 33). Same rhythm in women and men.', ref: 'debono2009' },
  { label: 'Estradiol', sub: 'cycle: early follicular → ovulation median', v: 6.5, note: '125 → 817 pmol/L (median across women).', ref: 'anckaert2021' },
  { label: 'LH', sub: 'cycle: late luteal → ovulation median', v: 4.8, note: '5.0 → 24.0 IU/L. Single samples miss the true surge peak, so this understates it.', ref: 'anckaert2021' },
  { label: 'Melatonin', sub: '24 h: day → night', lo: 2.1, v: 4.3, note: 'Two very small studies in women (n = 6: 79 → 165 pmol/L; n = 4: 25 → 108 pmol/L).', ref: 'luboshitzky1996' },
  { label: 'Testosterone (men)', sub: '24 h: peak → trough', v: 1.75, atLeast: true, note: 'Every one of 18 men sampled every 30 min fell by ≥43% from peak to trough.', ref: 'diver2003' },
  { label: 'Cortisol (saliva)', sub: 'first 30 min after waking', lo: 1.5, v: 1.75, note: '+50–75% within 30 min of waking (n = 152).', ref: 'pruessner1997' },
  { label: 'Testosterone (men 30–40)', sub: '08:00 → 16:00', lo: 1.25, v: 1.33, note: '20–25% lower at 16:00 than at 08:00 (n = 66; ~10% at age 70).', ref: 'brambilla2009' },
];
export const FOLD_BETWEEN = [
  { label: 'Estradiol (men)', sub: 'reference interval, LC-MS/MS', v: 11.3, note: '12–136 pmol/L, n = 64.', ref: 'verdonk2019' },
  { label: 'Estradiol (women)', sub: 'at ovulation, 5th–95th pct', v: 10.0, note: '222–2212 pmol/L.', ref: 'anckaert2021' },
  { label: 'LH (women)', sub: 'at ovulation, 5th–95th pct', v: 9.3, note: '7.66–71.1 IU/L.', ref: 'anckaert2021' },
  { label: 'Progesterone (women)', sub: 'mid-luteal, 5th–95th pct', v: 4.4, note: '15.2–66.5 nmol/L.', ref: 'anckaert2021' },
  { label: 'Testosterone (men 19–39)', sub: '2.5th–97.5th pct', v: 3.5, note: '264–916 ng/dL, healthy non-obese men.', ref: 'travison2017' },
  { label: 'Testosterone (women ~30)', sub: '5th–95th pct', v: 3.1, note: '15–46 ng/dL (immunoassay).', ref: 'braunstein2011' },
  { label: 'Cortisol', sub: 'morning peak, 95% reference range', v: 1.8, note: '11.7–20.6 µg/dL.', ref: 'debono2009' },
];

// ---------------------------------------------------------------- 6. Events
// pct = mean % change vs the person's own baseline/control. hormone: 'T' | 'CORT'
export const EVENT_BARS = [
  { event: 'Waking up', label: 'Waking up', sub: 'cortisol, saliva, first 30 min', hormone: 'CORT', v: 50, lo: 50, hi: 75, text: '+50 to +75%', who: 'women & men, n = 152', ref: 'pruessner1997' },
  { event: 'Stress', label: 'Public-speaking stress test', sub: 'cortisol, saliva, men', hormone: 'CORT', v: 99, text: '+99%', who: 'pooled studies of men', ref: 'gu2022' },
  { event: 'Stress', label: 'Public-speaking stress test', sub: 'cortisol, saliva, women', hormone: 'CORT', v: 54, text: '+54%', who: 'pooled studies of women', ref: 'gu2022' },
  { event: 'Exercise', label: 'Exercise 30 min, 80% VO₂max', sub: 'cortisol, serum', hormone: 'CORT', v: 83.1, lo: 64.6, hi: 101.6, text: '+83%', who: 'men, n = 12', ref: 'hill2008' },
  { event: 'Exercise', label: 'Exercise 30 min, 60% VO₂max', sub: 'cortisol, serum', hormone: 'CORT', v: 39.9, lo: 28.1, hi: 51.7, text: '+40%', who: 'men, n = 12', ref: 'hill2008' },
  { event: 'Exercise', label: 'Exercise 30 min, 40% VO₂max', sub: 'cortisol, serum', hormone: 'CORT', v: 5.7, lo: -5.3, hi: 16.7, text: '+6% (n.s.)', who: 'men, n = 12', ref: 'hill2008' },
  { event: 'Sleep', label: 'Next evening after a night of sleep loss', sub: 'cortisol, serum, 18:00–23:00', hormone: 'CORT', v: 37, lo: 37, hi: 45, text: '+37 to +45%', who: 'young men', ref: 'leproult1997' },
  { event: 'Alcohol', label: 'Heavy alcohol dose (1.5 g/kg)', sub: 'cortisol, 11–14 h later', hormone: 'CORT', v: 36, text: '+36%', who: 'men, n = 8', ref: 'valimaki1990' },
  { event: 'Sleep', label: '1 week of 5 h sleep per night', sub: 'testosterone, daytime mean', hormone: 'T', v: -10.3, lo: -13.4, hi: -10.3, text: '−10 to −13%', who: 'young men, n = 10', ref: 'leproult2011' },
  { event: 'Food', label: '75 g glucose drink', sub: 'testosterone, serum', hormone: 'T', v: -25, text: '−25%', who: 'men, n = 74', ref: 'caronia2013' },
  { event: 'Alcohol', label: 'Heavy alcohol dose (1.5 g/kg)', sub: 'testosterone, 10–16 h later', hormone: 'T', v: -23, text: '−23%', who: 'men, n = 8', ref: 'valimaki1990' },
];

// Qualitative / non-percentage findings, grouped by event.
// strength: strong | moderate | weak | contested
export const EVENT_CARDS = {
  Sleep: [
    { what: 'Testosterone after 1 week of 5-h nights', detail: 'Daytime mean fell from 18.4 to 16.5 nmol/L (08:00–22:00) and from 17.9 to 15.5 nmol/L (14:00–22:00). The authors compare this with the ~1–2% per year decline of ageing. Daytime cortisol did not change.', who: '10 healthy men, mean age 24; lab study', strength: 'moderate', refs: ['leproult2011'] },
    { what: 'Total vs partial sleep deprivation (meta-analysis)', detail: 'Total sleep deprivation (≥24 h) lowered testosterone (standardized mean difference −0.64; 95% CI −0.87 to −0.42). Short-term partial restriction did not reach significance (−0.22; −0.50 to 0.06).', who: '18 studies, 252 men', strength: 'moderate', refs: ['su2021'] },
    { what: 'Evening cortisol the day after sleep loss', detail: 'Cortisol between 18:00 and 23:00 was 37% (partial) to 45% (total sleep deprivation) higher than the evening before, and the nightly quiet period started at least 1 h later. 6 nights of 4 h in bed also raised evening cortisol.', who: 'young men', strength: 'moderate', refs: ['leproult1997', 'spiegel1999'] },
    { what: 'Women', detail: 'We found no verified study of sleep restriction and reproductive hormones in women. This is a gap in the evidence, not evidence of no effect.', who: '—', strength: 'gap', refs: [] },
  ],
  Exercise: [
    { what: 'Cortisol depends on intensity', detail: 'After 30 min of exercise, cortisol changed −6.6% (rest), +5.7% (40% VO₂max), +39.9% (60%) and +83.1% (80%). Plasma volume fell 10–17%, so part of the rise is concentration of the blood. Low-intensity exercise did not raise cortisol.', who: '12 trained men, time of day controlled', strength: 'moderate', refs: ['hill2008'] },
    { what: 'Heavy resistance exercise', detail: 'Testosterone, growth hormone and cortisol are elevated for roughly 15–30 min afterwards, most with high volume and short rests. In women the testosterone response is inconsistent. These short rises do not predict muscle growth.', who: 'reviews; trials in men (n = 12, n = 49)', strength: 'moderate', refs: ['kraemer2005', 'vingren2010', 'west2010', 'morton2018'] },
    { what: 'Years of high-volume endurance training (men)', detail: 'Persistently lower resting total and free testosterone has been described ("exercise-hypogonadal male condition"). The abstracts we checked give no reliable size.', who: 'narrative review', strength: 'weak', refs: ['hackney2005'] },
    { what: 'Low energy availability (women)', detail: 'In a randomized design, LH pulsatility was unaffected at 30 kcal per kg lean mass per day; below that threshold pulse frequency fell. It is a key experiment behind the idea that too little energy, not exercise as such, disrupts the cycle.', who: '29 regularly cycling women, 5 days', strength: 'strong', refs: ['loucks2003'] },
  ],
  Sex: [
    { what: 'Prolactin after orgasm', detail: 'Prolactin rises at orgasm and stays raised for 30–60 min or more, in women and men, after masturbation or intercourse. Sexual arousal without orgasm does not raise it. The rise after intercourse was about 400% larger than after masturbation.', who: '~10 people per study, one research group', strength: 'moderate', refs: ['kruger1998', 'exton1999', 'exton2001c', 'exton2000', 'kruger2003', 'brody2006'] },
    { what: 'Testosterone and orgasm', detail: 'No significant change around orgasm in the lab studies of men. Higher testosterone after 3 weeks of abstinence was reported in one study of 10 men. Large salivary rises reported in naturalistic settings (e.g. +72% in men at a sex club) are confounded by time of night and context.', who: 'n = 10–44', strength: 'weak', refs: ['kruger1998', 'kruger2003', 'exton2001a', 'escasa2011', 'vananders2007'] },
    { what: 'Oxytocin ("love hormone")', detail: 'Blood oxytocin measurements are unreliable: unextracted immunoassays gave values over 100× higher than extracted samples, and the two did not correlate (ρ = −0.10). The post-orgasm rise in men was inconsistent. We do not chart oxytocin.', who: 'methods study, 39 samples', strength: 'weak', refs: ['szeto2011', 'kruger2003'] },
  ],
  Food: [
    { what: '75 g glucose drink', detail: 'Mean testosterone fell 25% and was still lower at 120 min (13.7 vs 16.5 nmol/L). 10 of 66 men with normal baseline values dropped into the low range at some point. LH, SHBG and cortisol did not change. This is why testosterone is tested fasting.', who: '74 men, 19–74 y', strength: 'moderate', refs: ['caronia2013'] },
  ],
  Alcohol: [
    { what: 'Heavy single dose', detail: '1.5 g ethanol/kg (≈105 g of ethanol for a 70 kg person, i.e. about 7–10 standard drinks depending on the national definition) lowered testosterone by 23% 10–16 h later and raised cortisol by 36%. With 1.75 g/kg the testosterone drop lasted at least 24 h.', who: '8 men per study, 1980s–90s', strength: 'weak', refs: ['valimaki1990', 'valimaki1984'] },
    { what: 'Moderate dose', detail: 'Three drinks of 0.45 g/kg did not change testosterone or cortisol compared with water.', who: '7 women + 7 men', strength: 'weak', refs: ['rojdmark2001'] },
  ],
  Stress: [
    { what: 'Public speaking + mental arithmetic (TSST)', detail: 'Salivary cortisol rose from 8.6 to 17.2 nmol/L in pooled studies of men and from 7.1 to 10.9 nmol/L in studies of women. Most of this comparison is between studies, not within one study.', who: '65 papers, 5,171 adults', strength: 'moderate', refs: ['gu2022'] },
    { what: 'Total vs free cortisol', detail: 'In one study with both sexes, total blood cortisol responses did not differ by sex, cycle phase or pill use; free (salivary) cortisol responses did: luteal-phase women ≈ men > follicular-phase women ≈ pill users. Part of the "sex difference" is binding proteins.', who: 'n = 81', strength: 'moderate', refs: ['kirschbaum1999'] },
    { what: 'Which stress matters', detail: 'Tasks that are uncontrollable and socially evaluative produce the largest cortisol responses; cortisol does not respond to every kind of stressor. Effect sizes vary strongly by country and lab.', who: '208 and 237 studies', strength: 'strong', refs: ['dickerson2004', 'millerk2019'] },
  ],
  Contraception: [
    { what: 'Combined oral contraceptives', detail: 'They suppress ovulation; endogenous estradiol measured by LC-MS/MS was "very low" in pill users. SHBG rises by ~99 nmol/L on average, total testosterone falls by 0.49 nmol/L and free testosterone by 61%. Total blood cortisol is higher because its binding protein rises; free cortisol is largely normal.', who: '42 studies, 1,495 women; other studies', strength: 'strong', refs: ['zimmerman2014', 'frederiksen2020', 'perogamvros2011'] },
  ],
};

// ---------------------------------------------------------------- 7. Behaviour
export const ROMANS = [
  { label: 'No link between mood and any phase', n: 18 },
  { label: 'Negative mood premenstrually and in another phase', n: 18 },
  { label: 'Negative mood premenstrually only', n: 7 },
  { label: 'Negative mood in a non-premenstrual phase', n: 4 },
];

export const GENIOLE = [
  { label: 'Baseline level', sub: 'all', v: 0.054, lo: 0.028, hi: 0.080 },
  { label: 'Baseline level', sub: 'men', v: 0.071, lo: 0.041, hi: 0.101 },
  { label: 'Baseline level', sub: 'women', v: 0.002, lo: -0.041, hi: 0.044 },
  { label: 'Change in level', sub: 'all', v: 0.108, lo: 0.041, hi: 0.174 },
  { label: 'Change in level', sub: 'men', v: 0.162, lo: 0.076, hi: 0.246 },
  { label: 'Given testosterone (causal)', sub: 'all', v: 0.046, lo: -0.015, hi: 0.108 },
];

export const CLAIMS = [
  {
    claim: 'Men are emotionally steady because they have no monthly hormonal cycle.',
    verdict: 'Not established. Men have large daily hormone rhythms (in a 24-h sampling study every one of 18 men showed a ≥43% fall in testosterone from morning peak to trough; cortisol varies roughly 8-fold between night and morning in healthy adults of both sexes) and substantial day-to-day variation. We found no verified study that directly compares day-to-day emotional variability of women and men and attributes a difference to the menstrual cycle.',
    strength: 'gap', refs: ['diver2003', 'debono2009', 'brambilla2007'],
  },
  {
    claim: 'The menstrual cycle reliably makes women moody before their period.',
    verdict: 'In 47 prospective daily-mood studies of non-help-seeking women, 18 found no link with any phase and only 7 found negative mood specific to the premenstrual phase. The review concluded there was no clear evidence of a general premenstrual negative-mood syndrome.',
    strength: 'moderate', refs: ['romans2012'],
  },
  {
    claim: 'Premenstrual symptoms are purely hormonal.',
    verdict: 'Expectation matters too: women led to believe they were premenstrual reported more symptoms than women told they were mid-cycle (classic single experiment).',
    strength: 'moderate', refs: ['ruble1977'],
  },
  {
    claim: 'PMS/PMDD means abnormal hormone levels.',
    verdict: 'No hormone or laboratory test diagnoses PMS. When hormones were suppressed and then added back at normal levels, symptoms returned only in women with PMS, not in controls: an abnormal response to normal hormone changes. The key trial was small (10 women with PMS, 15 without).',
    strength: 'moderate', refs: ['freeman2003', 'schmidt1998', 'dubey2017'],
  },
  {
    claim: 'Severe premenstrual mood disorder is very common.',
    verdict: 'PMDD confirmed by prospective daily ratings affects about 3.2% (1.7–5.9%); community samples with confirmed diagnosis give 1.6%. Provisional (retrospective) diagnosis inflates the figure to 7.7%.',
    strength: 'moderate', refs: ['reilly2024'],
  },
  {
    claim: 'Mood follows the hormone level.',
    verdict: 'For vulnerable people, the change can matter more than the level: hormone withdrawal triggered mood symptoms in 5 of 8 women with past postpartum depression and 0 of 8 without; estradiol withdrawal raised depression scores only in women with past perimenopausal depression. Small samples.',
    strength: 'moderate', refs: ['bloch2000', 'schmidt2015', 'gordon2016'],
  },
  {
    claim: 'Testosterone makes men aggressive.',
    verdict: 'Baseline testosterone correlates with aggression at r = 0.05 (men 0.07); changes in testosterone at r = 0.11. Experimentally giving testosterone had no significant effect (r = 0.05, CI crosses zero).',
    strength: 'strong', refs: ['geniole2020'],
  },
  {
    claim: 'High testosterone + low cortisol explains dominance (dual-hormone hypothesis).',
    verdict: 'The pooled interaction is very small (r = −0.06) with signs of publication bias.',
    strength: 'weak', refs: ['dekkers2019'],
  },
  {
    claim: 'Ovulation shifts women\'s partner preferences.',
    verdict: 'Contested: one meta-analysis reported robust shifts, another found effects shrink to zero with precise cycle-phase methods, and the largest longitudinal study (584 women) found no hormone effect on preference for masculine faces.',
    strength: 'contested', refs: ['gildersleeve2014', 'wood2014', 'jones2018'],
  },
  {
    claim: 'The pill causes depression.',
    verdict: 'Mixed. A registry of over a million women found more first antidepressant prescriptions on the combined pill (relative risk 1.23). A randomized trial (n = 340) found slightly lower general well-being but no significant effect on depressive symptoms.',
    strength: 'contested', refs: ['skovlund2016', 'zethraeus2017'],
  },
  {
    claim: 'The number on a blood test is the amount of hormone acting on the body.',
    verdict: 'Most testosterone and cortisol in blood is bound to carrier proteins: roughly 2% of testosterone and ~4% of cortisol is free. Binding proteins change with the pill and with age, so the same total level can mean different free levels. How best to measure "free" hormone is itself debated.',
    strength: 'moderate', refs: ['freehormone2021', 'goldman2017', 'perogamvros2011'],
  },
  {
    claim: 'Men have a hidden monthly testosterone cycle.',
    verdict: 'Weak. One 1975 study found irregular rhythms of 8–30 days in 12 of 20 men (amplitude ~17%, similar to measurement-to-measurement variation); a 90-day saliva study found weekly and context-dependent patterns. No large replication.',
    strength: 'weak', refs: ['doering1975', 'hirschenhauser2002'],
  },
];
