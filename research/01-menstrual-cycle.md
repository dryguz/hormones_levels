# 01 - Menstrual cycle hormones and variability (research notes)

Tags: [FT] full text read, [ABS] PubMed abstract read, [WEB] other page. All sources retrieved via PubMed MCP (PubMed/PMC) in this task.
Environment note: WebFetch/curl to degruyterbrill.com, core.ac.uk, pmc.ncbi.nlm.nih.gov, wikiversity were blocked (not on the session allow-list). Stricker 2006 tables could therefore NOT be read (only abstract). A comparable full phase table (Anckaert 2021) was obtained instead.

---
## 1. Phase-wise reference values (E2, P4, LH; serum)

### 1a. Anckaert et al. 2021 (best available table) [FT]
Anckaert E, Jank A, Petzold J, ... Kriner M. Extensive monitoring of the natural menstrual cycle using the serum biomarkers estradiol, luteinizing hormone and progesterone. Pract Lab Med 2021;25:e00211. PMID 33869706, DOI 10.1016/j.plabm.2021.e00211 (PMC8042396).
- Population: n=85 apparently healthy women (of 208 enrolled) aged 22-37 (US) / 18-37 (EU); median age 25, median BMI 23; 82.4% white. One natural cycle each, blood ~3x/week (7-15 samples). Cycle length/ovulation day were mathematically standardized to a 29-day cycle with LH peak on day 15. Roche Elecsys immunoassays (Estradiol III, LH, Progesterone III) on cobas e801. Industry (Roche) sponsored.
- Selection caveat: most exclusions were "no LH peak and/or low mid-luteal progesterone" -> this is a *clearly ovulatory, selected* reference set, not all "regular" women. Standardization to a 29-day cycle blurs real timing variability. Follow-up with ~4-day sampling, so peaks of individual women can be missed (peak values likely underestimated).
- Values are median (5th-95th percentile). N = women contributing to the phase.

| Phase | N | E2 pmol/L | LH IU/L | Progesterone nmol/L |
|---|---|---|---|---|
| Early follicular | 78 | 125 (75.5-231) | 6.41 (3.12-9.79) | 0.380 (0.159-1.03) |
| Intermediate follicular | 83 | 172 (95.6-294) | 7.36 (4.36-13.2) | 0.210 (0.159-0.700) |
| Late follicular | 84 | 464 (182-858) | 8.52 (5.12-16.3) | 0.188 (0.159-0.688) |
| Ovulation (periovulatory) | 79 | 817 (222-2212) | 24.0 (7.66-71.1) | 1.59 (0.159-7.49) |
| Early luteal | 85 | 390 (188-658) | 9.66 (4.90-16.1) | 22.6 (7.53-48.0) |
| Intermediate (mid) luteal | 81 | 505 (244-1123) | 5.36 (1.97-11.6) | 39.2 (15.2-66.5) |
| Late luteal | 84 | 396 (111-815) | 5.00 (1.86-11.7) | 18.2 (1.71-43.1) |

Main phases (median, 5th-95th): E2 follicular 198 (114-332), ovulation 757 (222-1959), luteal 412 (222-854) pmol/L; LH 7.14 (4.78-13.2), 22.6 (8.11-72.7), 6.24 (2.73-13.1) IU/L; P4 0.212 (0.159-0.616), 1.81 (0.175-13.2), 28.8 (13.1-46.3) nmol/L.
- Progesterone floor: values reported as 0.159 are at the assay limit of quantification (lower bound of measuring range).
- Conversions (standard factors, not from the paper): E2 pmol/L / 3.671 = pg/mL (e.g. 817 pmol/L ~ 223 pg/mL; 125 ~ 34 pg/mL). P4 nmol/L / 3.18 = ng/mL (39.2 nmol/L ~ 12.3 ng/mL).
- FSH not reported in this paper.

### 1b. Stricker et al. 2006 [ABS only]
Stricker R, Eberhart R, Chevailler MC, Quinn FA, Bischof P, Stricker R. Clin Chem Lab Med 2006;44(7):883-7. PMID 16776638, DOI 10.1515/CCLM.2006.160.
- n=20 volunteers aged 20-36, normal cycles, no oral contraceptives; daily samples; ultrasound at days 10, 13 and 1-2 d post-ovulation; Abbott ARCHITECT assays; synchronized to LH peak; median/5th/95th per day and for early follicular (-15 to -6), late follicular (-5 to -1), LH peak (0), early luteal (+1 to +4), mid-luteal (+5 to +9), late luteal (+10 to +14).
- Abstract states hormone levels "can vary widely between cycles for the same woman, as well as between different women".
- NO numeric table seen (full text not accessible). A web-search snippet quoted whole-cycle pooled medians (LH ~5.68 IU/L, FSH ~4.66 IU/L, E2 ~450 pmol/L) but from a garbled excerpt - treated as UNVERIFIED. Do not chart Stricker numbers unless the table is read directly (DOI above; Tables are in the paper).

### 1c. Frederiksen et al. 2020 (LC-MS/MS, E2 by cycle group) [FT, figure only]
J Clin Endocrinol Metab 2020;105(3):754-68. PMID 31720688, DOI 10.1210/clinem/dgz196 (PMC7007877). 194 women aged 24.7-43.9 with regular cycles, single sample each, grouped days 1-7 (n=46), 8-14 (n=53), 15+ (n=89). E2 and E1, progesterone and E1-S increased significantly early follicular -> late follicular -> luteal; luteal ovulation confirmed by P4 >10 nmol/L. Numeric medians only in figure (not extracted). Lab is LC-MS/MS (more specific than immunoassay; immunoassays at low E2 are biased).

### 1d. BioCycle (NICHD, Buffalo 2005-2007)
259 healthy premenopausal women, 18-44, not on hormonal contraception, up to 2 cycles (509 cycles), serum up to 8x/cycle timed to cycle phase. Hormone *absolute* tables not obtained here (only abstracts via PubMed). Useful as design reference; see sections 3-4.

---
## 2. Cycle and phase length variability

### 2a. Bull et al. 2019 (Natural Cycles app) [FT]
Bull JR, Rowland SP, Scherwitzl EB, Scherwitzl R, Danielsson KG, Harper J. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. npj Digit Med 2019;2:83. PMID 31482137, DOI 10.1038/s41746-019-0152-7 (PMC6710244).
- 612,613 ovulatory cycles from 124,648 app users (age 18-45, mean 30.3; BMI mean 23.6), no hormonal contraception in prior 12 months; ovulation inferred from basal body temperature +/- urinary LH test (so phase lengths carry measurement error; 24 h resolution). Excluded cycles without detected ovulation (48% of 1.4 M cycles, mostly insufficient temperature data). Users self-selected (8% obese vs 15% general population).
- All ovulatory cycles: cycle length 29.3 +/- 5.2 d (mean +/- SD); follicular 16.9 +/- 5.3 d (95% CI of distribution 10-30); luteal 12.4 +/- 2.4 d (95% range 7-17); bleed 4.0 +/- 1.5 d.
- Only 13% of cycles (81,605) were exactly 28 d (mean follicular 15.4, luteal 12.6 d).
- 18% of cycles had luteal phase <11 d (paper's discussion; cites Vollman ~15%).
- By cycle length (mean +/- SD, days): 21-24 d (8% of cycles): foll 12.4 +/- 2.2, lut 11.0 +/- 2.2; 25-30 d (65%): foll 15.2 +/- 2.5, lut 12.4 +/- 2.2; 31-35 d (19%): foll 19.5 +/- 2.7, lut 12.9 +/- 2.3; 36-50 d (7%): foll 26.8 +/- 4.5, lut 12.9 +/- 2.8; 15-20 d (<1%): foll 10.4, lut 8.0.
- 21-35 d ("normal") cycles = 560,078 of 612,613 = ~91% (8+65+19; paper text quotes counts).
- By age (cycle length mean +/- SD): 18-24: 30.3 +/- 5.7; 25-29: 29.9; 30-34: 29.2; 35-39: 28.2; 40-45: 27.4 +/- 4.3. Luteal phase ~constant (12.2-12.5 d); follicular shortens (18.0 -> 14.8 d).
- Within-woman variability: mean per-user SD of cycle length = 2.6 +/- 2.5 d overall (2.9 at 18-24, 2.3 at 35-39, highest 3.1 d at age 45); BMI>35: +0.4 d (14%) higher.
- Message: ovulation on "day 14" is not typical; variability is mostly in follicular phase.

### 2b. Fehring, Schneider, Raviele 2006 [ABS]
J Obstet Gynecol Neonatal Nurs 2006;35(3):376-84. PMID 16700687, DOI 10.1111/j.1552-6909.2006.00051.x. 141 healthy regularly cycling women (mean age 29), 1,060 usable cycles, electronic fertility monitor (urinary LH surge). Mean cycle length 28.9 d (SD 3.4); 95% of cycles 22-36 d; >7 d intra-woman cycle-length variability observed in 42.5% of women; 25% of women had all fertile-window days within days 10-17.

---
## 3. Anovulation and short luteal phases in "regular" cycles

- BioCycle: 42 of 509 cycles anovulatory = 8.3% (Mumford 2013, Hum Reprod 28(7):1853-62, PMID 23562957, DOI 10.1093/humrep/det085) [ABS]. Same "42 cycles" in Ahrens 2014 Am J Obstet Gynecol 210:248.e1 (PMID 24215851) [ABS]. Population: 259 healthy, regularly cycling women (reported self-regular 21-35 d cycles in sub-study), 18-44 y, no hormonal contraception. Per-woman proportion with >=1 anovulatory cycle not obtained (UNVERIFIED).
- Prior et al., HUNT3 Norway, PLoS One 2015;10(8):e0134473, PMID 26291617, DOI 10.1371/journal.pone.0134473 [ABS]: 3,168 women with spontaneous normal-length cycles (mean age 41.7; 20-49.9); among 1,545 with a single random progesterone drawn on cycle days 14 to -3 before usual CL, 63.3% ovulatory (P4 >=9.54 nmol/L), 37% "anovulatory". Caveats: single random P4 sample, mean age ~42 (perimenopausal transition), threshold-based, timing misclassification possible -> likely overestimates; treat as outlier/upper bound, not typical.
- Li D, Hitchcock CL, Barr SI, Yu T, Prior JC. Epidemiol Rev 2014;36:137-47, PMID 24275546, DOI 10.1093/epirev/mxt012 [ABS]: meta-analysis of 6 prospective studies (436 women): proportion of women with subclinical ovulatory disturbances (anovulation or short luteal phase in normal-length cycles) ranged 13% to 82% across studies (I2=80%). Definitions and populations differ widely.
- Bull 2019: 18% of ovulatory cycles had luteal phase <11 d (BBT-based).
- Chart-safe statement: "In a prospective study of healthy regularly cycling women, ~8% of cycles were anovulatory; other studies report much higher rates of subtle ovulatory disturbances depending on method (13-82% of women in 6 studies; wide range)".

---
## 4. Between-woman (and cycle-to-cycle) variability of hormones

From the Anckaert 2021 table above (all [FT]; 5th-95th percentile, immunoassay, n~80 women):
- Periovulatory E2: median 817 pmol/L, 5th-95th 222-2212 pmol/L (~10-fold range); ~60-600 pg/mL after conversion.
- Late follicular E2: 464 (182-858).
- Mid-luteal (intermediate luteal) progesterone: median 39.2 nmol/L, 5th-95th 15.2-66.5 nmol/L (~4-fold range; ~4.8-20.9 ng/mL by conversion).
- Periovulatory LH: median 24.0 IU/L, 5th-95th 7.7-71.1 IU/L (~9-fold range; timing of single samples relative to the surge contributes).
- Early follicular E2 (5th-95th) 75.5-231 pmol/L.
- Note: 5th-95th across women at a given phase includes both true between-person differences and the effect of sampling day within the phase/standardization.
- Stricker 2006 abstract (qualitative): levels "vary widely between cycles for the same woman, as well as between different women" [ABS].
- BioCycle sub-study (Harmon 2020, Hum Reprod 35:413-23, PMID 32068843) [ABS]: women with 25(OH)D <30 ng/mL had 13.8% lower mean E2 (95% CI -22.0 to -4.7) than >=30 -> illustrates between-woman variation correlates (observational).
- No ICC/within- vs between-woman variance decomposition for E2/P4 was retrieved (UNVERIFIED / not found).

---
## 5. Testosterone in women; E2 in men

### Testosterone across the cycle (women)
- Huang G, Bhasin S, ... Jasuja R. Fertil Steril 2022;118(6):1150-58. PMID 36371319, DOI 10.1016/j.fertnstert.2022.09.011 [ABS]: n=21 healthy premenopausal women 19-40 y, regular cycles; LC-MS/MS total T, free T by equilibrium dialysis. Total and free T rose across follicular phase, peaked mid-cycle (total T 43.6 +/- 16.2 ng/dL [~1.51 nmol/L]; free T 15.6 +/- 11.9 pg/mL) and declined in luteal phase; DHT unchanged. Baseline (early follicular) values not in abstract -> size of rise (% or ng/dL) not verifiable here. Authors: mid-cycle peak "higher than previously reported". Small n.
- Bui HN et al. Steroids 2013;78(1):96-101. PMID 23127814, DOI 10.1016/j.steroids.2012.10.010 [ABS]: n=25 women, daily serum samples, ID-LC-MS/MS: T higher mid-cycle but a peak was not discernible in each individual; day-to-day variation larger than and independent of cycle; reference interval in women 0.30-1.69 nmol/L (8.7-48.7 ng/dL) by LC-MS/MS; 0.50-2.00 nmol/L (14.4-57.7 ng/dL) by ARCHITECT immunoassay.
- Braunstein GD et al. J Sex Med 2011;8(10):2924-34. PMID 21771278, DOI 10.1111/j.1743-6109.2011.02380.x [ABS]: n=161 normally cycling women 18-49 (immunoassay): estimated 5th-95th percentiles for a 30-year-old: total T 15-46 ng/dL (520-1595 pmol/L); free T 1.2-6.4 pg/mL; SHBG 18-86 nmol/L. "The increase in testosterone in the mid-cycle period is relatively small compared with the overall variability" -> single reference range irrespective of cycle day.
- Stern J, Casto K. Horm Behav 2024;164:105608. PMID 39053138, DOI 10.1016/j.yhbeh.2024.105608 [ABS]: n=339 women with LH-confirmed ovulation, SALIVARY T by LC-MS/MS sampled 4x: significant but small aggregate mid-cycle peak and luteal decrease; substantial individual variability in direction and magnitude of pattern.
- BioCycle (Schliep 2016, PMID 27225433) [ABS]: geometric mean total T ~27.9-29.1 ng/dL across caffeine tertiles (n=259; adjusted means), i.e. typical BioCycle total T ~28 ng/dL. Free T units inconsistent in abstract; not used..

### Estradiol in adult men
- Frederiksen 2020 (PMID 31720688) [FT]: Health2008 cohort, n=157 men aged 31.4-60.9, LC-MS/MS: "circulating E2 concentrations ranged from 50 to 150 pmol/L, with no changes across adult ages" (approx. 14-41 pg/mL by conversion). Their E1 was higher than E2 in men. E2 detectable in 63% of male samples overall (includes children). Compare with Anckaert early follicular E2 median 125 pmol/L (5th-95th 75.5-231; immunoassay): men's typical E2 (~50-150 pmol/L, LC-MS/MS) overlaps with women's early follicular range. Note: different assay methods (LC-MS/MS vs immunoassay) and populations -> overlap is indicative, not a like-for-like comparison. Wording in paper is a range ("ranged from"), not stated as percentiles - do not label as 5th-95th.
- Same paper: women's E2 across ages 20-40 median "relatively constant" with large interindividual variation (cycle day).

---
## 6. Combined hormonal contraception

- Frederiksen 2020 [FT]: in 62 OC users vs 603 nonusers (girls/young women 14.8-19.4 y subset; Copenhagen Puberty Study), "use of oral contraceptives was significantly associated with increased SHBG, very low total and free E2 as well as lower total and free E1 than nonusers" (Fig. 8; numbers only in figure). LC-MS/MS does not cross-react with ethinylestradiol, so the E2 measured is endogenous -> shows suppression of endogenous ovarian E2. Cohort of adolescents (age limit).
- Zimmerman Y et al. Hum Reprod Update 2014;20(1):76-105. PMID 24082040, DOI 10.1093/humupd/dmt038 [ABS]: systematic review and meta-analysis; 42 studies, 1,495 healthy women 18-40: COC use lowers total T by mean difference -0.49 nmol/L (95% CI -0.55 to -0.42); free T decreases by mean 61% (relative change 0.39); SHBG increases by mean +99.08 nmol/L (95% CI 86.43-111.73). Lower-EE (20-25 ug) / 2nd-generation progestin COCs raise SHBG less. Most studies were non-comparative (21/42).
- Amiri 2018 (PMID 29457756) [ABS]: in PCOS, COC for 3-12 months increased SHBG and decreased T, free T, A4, DHEAS (PCOS population - not for general chart).
- No direct numeric values for endogenous progesterone/E2 suppression during COC use were obtained (UNVERIFIED; mechanism = ovulation suppression, widely known, but no number seen in this task).
- Hua 2022 J Med Microbiol (PMID 35452382) [ABS] n=10 pre/post OC: measured E2, P4, SHBG, T but abstract gives no values - not usable.

---
## UNVERIFIED (do not chart without checking)
- Stricker 2006 numeric tables (not accessible); the quoted whole-cycle medians from a search snippet.
- Typical textbook values (e.g. E2 peak ~200-500 pg/mL, mid-luteal progesterone >10 ng/mL ovulation threshold, FSH ranges) were not verified in this task. Anckaert uses 9.54 nmol/L (HUNT3) and 10 nmol/L (Frederiksen) as ovulation confirmation thresholds, i.e. ~3 ng/mL.
- FSH phase values: no source read with numbers.
- Percentage rise of T at mid-cycle vs follicular baseline: no number seen.
- Quantitative suppression of E2/P4 by COC (pmol/L) - not seen.
- Within-woman vs between-woman variance components (ICC) of E2/P4.
- Per-woman proportion with >=1 anovulatory cycle in BioCycle.
- Prior et al. "~30% of cycles with short luteal phase / anovulation" claims from memory - not verified; only HUNT3 and Li 2014 abstracts seen.

## What can safely be charted
1. Cycle-aligned E2/LH/P4 curves from Anckaert 2021 (7 sub-phases, median + 5th-95th band), labelled: serum, immunoassay (Roche Elecsys), n=85 selected clearly ovulatory women, standardized 29-day cycle, ~4-day sampling. Show the band, not only the median, to convey between-woman range (e.g. periovulatory E2 222-2212 pmol/L).
2. Cycle/phase length distributions from Bull 2019 (mean +/- SD; luteal 12.4 +/- 2.4, follicular 16.9 +/- 5.3; only 13% exactly 28 d; per-woman SD 2.6 d).
3. Men's E2 ~50-150 pmol/L (Frederiksen LC-MS/MS) vs women's early follicular E2 median 125 pmol/L (Anckaert) - flag different assays.
4. Women's testosterone: mid-cycle rise exists but small relative to between-person spread (Braunstein, Bui, Stern); 5th-95th total T 15-46 ng/dL (30-y-old, immunoassay).
5. COC: SHBG up ~+99 nmol/L, total T -0.49 nmol/L, free T -61% (Zimmerman 2014); endogenous E2 "very low" (qualitative).
6. Anovulation: 8.3% of cycles in BioCycle; state other estimates are higher/method-dependent.
Caveats to print: assays differ (immunoassay vs LC-MS/MS), serum not saliva, total not free (except where stated), selected healthy reference populations, sparse sampling.
