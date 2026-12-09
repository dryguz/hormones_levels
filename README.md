# Hormones fluctuate in everyone

An evidence-based, interactive dashboard of hormone levels in women and men: how they change over a day and over a menstrual cycle, how much healthy people differ, what age, body weight, activity, contraception and sleep do to them, and what is known about hormones and mood.

The main page (`index.html`) is a compact dashboard: key numbers, an **hour-by-hour chart over one cycle that compares up to three people** (woman/man, age, BMI, activity, contraception, sleep), with daily rhythms where their size is published and a zoom from 1 day to the whole cycle, and short panels on within- vs between-person variation, everyday events and hormones vs mood. The full evidence page (`details.html`) has every section in depth:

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
| `index.html` | Dashboard |
| `details.html` | Full evidence page |
| `assets/data.js` | **All numbers**, each with a reference key; the reference list |
| `assets/model.js` | Profile model for the dashboard's monthly chart: reference levels and published average effects of age, BMI, activity, contraception, sleep and sampling time |
| `assets/dashboard.js` | Builds the dashboard |
| `assets/app.js` | Builds the full evidence page |
| `assets/charts.js` | Small dependency-free SVG chart library (line + band, range, bar) |
| `assets/style.css` | Styles, light/dark themes |
| `research/00-summary.md` | What is known and what can be shown |
| `research/01`–`08` | Extraction notes per topic (including profile modifiers), with verification tags and unverified items |

## Method in brief

Values come from PubMed abstracts or PubMed Central full texts and were cross-checked; anything that could not be verified is listed as such in `research/` and is not charted. Unit conversions use standard molar factors. Evidence badges (strong / moderate / weak / contested / gap) are an editorial rating described on the page. The review was compiled with AI assistance; corrections are welcome as issues or pull requests.

Not medical advice.
