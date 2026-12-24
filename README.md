# Sanjeet Kumar Sangam · Portfolio

Source for [sanjeetapp.com](https://www.sanjeetapp.com/): a single-page portfolio for a software engineer working on accessible React products, plus the generated résumé PDF.

## What's on the page

- **Hero**: a magazine-style layout where the name sits on depth layers behind and in front of a cut-out portrait. The layers tilt with the cursor, the same depth idea VellaMotion uses.
- **At a glance**: the current role and four short facts.
- **Work**: two case studies.
  - **VellaMotion**: a Premiere-style window playing the app's real output clips.
  - **Thekedar**: an interactive replica of the dashboard, where you can log an expense or mark attendance.
- **Experience**, **Toolkit** and **Contact**, plus a sticky section bar that appears after the hero.

## Run it locally

```bash
npm install
npm start          # http://localhost:3000
npm run build      # production build in build/
```

## Editing content

All site content lives in [`src/data/portfolio.js`](src/data/portfolio.js): roles, case-study text, toolkit and contact details.

- **Experience never goes stale.** Each role has a `start` and `end` (`'YYYY-MM'`, `end: null` for the current one). The "4+ years" figures and each role's duration are calculated from those dates in [`src/lib/experience.js`](src/lib/experience.js).
- **Look:** `theme.palette` (`sun`, `night`, `studio`) and `theme.font` (`editorial`, `grotesk`, `condensed`, `poster`) switch the colour palette and font pairing defined in [`src/styles/site.css`](src/styles/site.css). Fonts other than `editorial` also need their Google Fonts family added to `public/index.html`.

## Résumé

The résumé is generated from Markdown, so the PDF on the site always matches one source file.

1. Edit [`resume/resume.md`](resume/resume.md). Contact details and links are in the front matter, and `{{years}}` is filled in from `careerStart`. Print styles are in [`resume/resume.css`](resume/resume.css).
2. Run `npm run resume` to build `public/Sanjeet-Kumar-Sangam-Resume.pdf` with your local Chrome (set `CHROME_PATH` if Chrome isn't in the usual place). It skips the build when nothing changed; add `-- --force` to rebuild anyway.
3. Or just push: the [Build résumé PDF](.github/workflows/resume.yml) workflow runs whenever `resume/` changes, on the 1st of each month (so the years stay current), and on demand from the Actions tab. If the content changed, it commits the new PDF to your branch; on `main`, which only accepts pull requests, it opens one for you to merge.

Every Résumé button on the site links to that PDF.

## Project layout

```text
public/
  media/vellamotion/        VellaMotion demo clips, posters and panel screenshot
  Sanjeet-Kumar-Sangam-Resume.pdf   generated résumé
resume/                     résumé source (Markdown) and print styles
scripts/build-resume.mjs    Markdown → PDF via headless Chrome
src/
  assets/hero/              pre-rendered portrait cut-outs (yellow and dark palettes)
  components/               page sections (Hero, TopBar, Glance, Work, Experience, Toolkit, Contact)
  data/portfolio.js         all site content
  lib/                      experience maths and motion hooks
  styles/site.css           all styles, palettes and font pairings
```

## Stack

React 18 (Create React App) with plain CSS. No UI or animation libraries; the motion is small hand-written hooks that respect `prefers-reduced-motion`.

## Links

- [LinkedIn](https://www.linkedin.com/in/sanjeet-kumar-sangam-09097421a/)
- [GitHub](https://github.com/sanjeetSangam)
- [VellaMotion](https://vellamotion.com)
