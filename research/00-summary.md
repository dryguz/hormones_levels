# What is known, and what can be shown

Summary of the evidence review behind the dashboard. Detailed extraction notes, with every number's source and verification status, are in the files `01`–`05` of this folder. Tags used there: **[FT]** full text read, **[ABS]** PubMed abstract read, **[WEB]** second-hand web source. Items the reviewers could not verify are listed under "UNVERIFIED" in each file and are **not** used on the dashboard.

## 1. Established and shown with real numbers

| Topic | What the data show | Main sources |
|---|---|---|
| Menstrual cycle hormones | Median and 5th–95th percentile of estradiol, progesterone and LH in 7 sub-phases (85 women). Between-woman spread at the same phase is large: ~10-fold for estradiol at ovulation, ~4-fold for mid-luteal progesterone. | Anckaert 2021 |
| Same hormone in both sexes | Estradiol reference intervals by cycle phase, in men and after menopause, all with one LC-MS/MS method. Men's range (12–136 pmol/L) overlaps the low end of women's early-follicular range. | Verdonk 2019 |
| Testosterone ranges | Men 19–39 y: 264–916 ng/dL (2.5th–97.5th). Women: ~15–46 ng/dL. The mid-cycle rise in women is small relative to the spread. | Travison 2017; Braunstein 2011; Bui 2013 |
| Cycle length | Mean 29.3 ± 5.2 d; only 13% of cycles are exactly 28 d; follicular phase varies far more (16.9 ± 5.3 d) than luteal (12.4 ± 2.4 d). | Bull 2019 (612,613 cycles) |
| Daily cortisol rhythm | Peak ~08:30, 15.5 µg/dL (11.7–20.6); nadir ~00:20, < 2 µg/dL. A roughly 8-fold daily swing in healthy adults of both sexes. Waking adds +50–75% within 30 min. | Debono 2009; Pruessner 1997 |
| Daily testosterone rhythm in men | 20–25% lower at 16:00 than 08:00 (age 30–40), ~10% at 70; ≥43% peak-to-trough fall over 24 h in all of 18 men. | Brambilla 2009; Diver 2003 |
| Events | Sleep restriction (testosterone −10 to −13%; next-evening cortisol +37–45%), glucose (testosterone −25%), exercise intensity (cortisol +6% / +40% / +83% at 40/60/80% VO₂max), psychosocial stress (salivary cortisol +54% to +99%), heavy alcohol (testosterone −23%, cortisol +36%). | see `04-event-effects.md` |
| Mood and the cycle | Of 47 prospective daily-mood studies, 18 found no link with any phase, 7 a premenstrual-only link. Confirmed PMDD: ~1.6–3.2%. | Romans 2012; Reilly 2024 |
| Sensitivity, not level | Normal hormone add-back provoked symptoms only in women with PMS; estradiol withdrawal provoked symptoms only in women with past reproductive-related depression (small samples). | Schmidt 1998; Bloch 2000; Schmidt 2015 |
| Testosterone and aggression | Baseline r = 0.05; changes r = 0.11; causal manipulation r = 0.05 (n.s.). | Geniole 2020 |

## 2. Shown only in words (direction known, size not reliably quantified)

- Resistance exercise: short (15–30 min) rises in testosterone, GH and cortisol; they do not predict muscle growth.
- Prolactin after orgasm: rises in both sexes and stays raised 30–60+ min (one research group, ~10 people per study).
- Low energy availability disrupts LH pulsatility in women below ~30 kcal/kg lean mass/day.
- Combined pill: ovulation suppressed, endogenous estradiol "very low", SHBG +99 nmol/L, free testosterone −61%.
- Melatonin, prolactin and growth hormone have strong daily/sleep-linked patterns in both sexes.

## 3. Not established, so not shown as fact

- **A "monthly cycle" in men**: one 1975 study (12 of 20 men, irregular 8–30-day rhythms) and one context-dependent saliva study; no replication.
- **Seasonal testosterone changes**: large datasets disagree.
- **Direct comparison of day-to-day mood variability between women and men** attributing differences to the cycle: no verified study found. The claim "men are steadier because they have no cycle" is therefore untested rather than supported.
- **Oxytocin "love hormone" curves**: blood assays are unreliable (unextracted vs extracted values differ >100-fold and do not correlate).
- **Most event effects in women** (sleep loss, alcohol, glucose): data were not found. This is a gap, not evidence of no effect.

## 4. Why charts of "hormone levels vs mood" mislead

1. Units differ between hormones, so a shared unlabeled axis is meaningless. Fold changes are unit-free and comparable as numbers, but not as effects.
2. Blood levels are mostly protein-bound (≈2% of testosterone, ≈4% of cortisol free) and binding proteins change with the pill and age.
3. People differ in sensitivity: identical hormone changes produce symptoms in some people and not in others.
4. Expectation affects symptom reports (Ruble 1977).
5. Sampling sparsity and averaging hide daily rhythms and individual timing.

## 5. Profile modifiers used on the dashboard

The dashboard's monthly chart shifts reference levels by published **average** effects. Only effects with a verified size are applied; the rest are shown as notes. Details: `06-modifiers-men.md`, `07-modifiers-women.md`.

| Profile setting | Hormone | Applied effect | Source | Strength |
|---|---|---|---|---|
| Man, age | Testosterone | Age-specific population medians and ranges: 18.4 nmol/L at 19–39 y; 18.0 (45–49), 16.3 (60–64), 15.8 (70–74), 13.5 (75–79), LC-MS/MS | Travison 2017; Aribas 2022 (Rotterdam) | moderate |
| Man, BMI 25–30 / 30+ | Testosterone | −2.32 / −5.09 nmol/L vs BMI < 25 (men 40–79) | Wu 2008 (EMAS) | strong |
| Man, 1 week of 5-h nights | Testosterone | −10 to −15% | Leproult 2011 | moderate |
| Man, age | LH | +0.08 IU/L per year after 40 | Camacho 2013 (EMAS) | moderate |
| Woman, BMI 30+ | Progesterone / LH / total E2 | −15% / −17% / no change (free E2 +22%) | Yeung 2013 (BioCycle) | moderate |
| Woman, BMI 25–30 | LH | −10% | Yeung 2013 | weak |
| Woman, very high activity | Luteal progesterone | −22% | Ahrens 2014 (BioCycle) | moderate |
| Woman, age 40–45 | Early-follicular E2 | +91% vs age 20–25; other phases not different | Klein 1996 (n = 41) | weak |
| Woman, combined pill | Testosterone | −0.49 nmol/L total; free −61% | Zimmerman 2014 | strong |

**Not applied (no verified average size):** endurance training in men (50–75% of sedentary levels in a subset of heavily trained men, narrative review), sleep loss in women, effects of BMI/activity/age on women's testosterone, endogenous estradiol and progesterone on the pill (strongly suppressed, but no pooled values found), progesterone in men.

**A premise worth checking.** "Differences between people are bigger than one person's fluctuations" holds for men's testosterone (≈3.5× between men vs ≈1.3× from 8 am to 4 pm), is roughly even for estradiol (≈10× between women at ovulation vs ≈6.5× within a cycle), and does not hold for progesterone (>100× within a cycle vs ≈4× between women at mid-luteal).

## 6. Daily rhythms on the dashboard's hour-by-hour chart

Notes: `08-daily-rhythms-gaps.md`. Hourly mean profiles could not be retrieved (full texts not available), so shapes are built from published parameters and labelled as such:

- **Cortisol (women and men alike):** nadir ~00:18 (< 2 µg/dL), rise starting 02:00–04:00, peak ~08:32 (15.5 µg/dL), below the 24-h mean 19:43–05:31 (Debono 2009; Harrison 2019). Between-person band: 95% reference range at peak (11.7–20.6) and nadir (1.5–2.5). The 24-h mean level is not published in the abstract; the peak–nadir midpoint is used for the two crossing points.
- **Testosterone (men):** cosine with peak at 07:15 (Diver 2003: 07:00–07:30), amplitude set so 16:00 is 20–25% below 08:00 at age 30–40 and ~10% at 70 (Brambilla 2009, who also used cosinor models). This gives a smaller swing than the ≥43% peak-to-trough fall in 30-min sampling (Diver 2003), which includes pulse-to-pulse variation.
- **Not drawn as rhythms:** women's estradiol, progesterone, LH and testosterone (a small early-morning peak in salivary free estradiol is reported, size unknown; Bao 2003), men's LH and estradiol (small within-day variation; Brambilla 2009).
- **Still no verified values:** men's progesterone, men's estradiol median (only reference intervals: 12–136 pmol/L LC-MS/MS; "50–150 pmol/L" in another LC-MS/MS cohort), endogenous estradiol/progesterone on the combined pill ("very low", values only in figures).
