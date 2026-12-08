# Hormones fluctuate in everyone

An evidence-based, interactive dashboard of hormone fluctuations in women and men, built as a response to unlabeled charts that show a woman's month as a "hormonal rollercoaster" next to a man's flat line.

It shows:

1. **Like with like**: the same hormone (estradiol, testosterone) in both sexes, with real units.
2. **Daily clocks**: cortisol and testosterone rhythms that everyone has.
3. **The menstrual cycle with its real spread**: medians and 5th–95th percentiles, cycle-length variability, and where ovulation falls for a given cycle length.
4. **Within-person swings vs between-person differences**, as unit-free ratios.
5. **Everyday events**: sleep loss, exercise, sex, food, alcohol, stress and the pill, with evidence-strength ratings.
6. **From level to experience**: what prospective and experimental studies say about hormones and mood or behaviour, including common claims.

Every number links to its source (PubMed / DOI). Nothing is simulated or smoothed.

## Viewing

The site is static (plain HTML, CSS and ES modules, no build step, no external scripts). Open it via GitHub Pages, or locally:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000/`. (Opening `index.html` directly from disk does not work, because browsers block ES modules on `file://`.)

## Structure

| Path | Content |
|---|---|
| `index.html` | Page text and layout |
| `assets/data.js` | **All numbers**, each with a reference key; the reference list |
| `assets/app.js` | Builds the charts, unit conversion (SI / US), toggles |
| `assets/charts.js` | Small dependency-free SVG chart library (line + band, range, bar) |
| `assets/style.css` | Styles, light/dark themes |
| `research/00-summary.md` | What is known and what can be shown |
| `research/01`–`05` | Extraction notes per topic, with verification tags and unverified items |

## Method in brief

Values come from PubMed abstracts or PubMed Central full texts and were cross-checked; anything that could not be verified is listed as such in `research/` and is not charted. Unit conversions use standard molar factors. Evidence badges (strong / moderate / weak / contested / gap) are an editorial rating described on the page. The review was compiled with AI assistance; corrections are welcome as issues or pull requests.

Not medical advice.
