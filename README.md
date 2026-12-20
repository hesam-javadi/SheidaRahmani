# Sheida Rahmani — portfolio and resume

UI/UX & Product Designer portfolio: home, three case studies, an HTML resume and a generated PDF.
Live at https://hesam-javadi.github.io/SheidaRahmani/ (GitHub Pages serves the repo root).

Plain static HTML, CSS and a little vanilla JS. No runtime dependencies.

## Where things live

| Path | What |
| --- | --- |
| `src/content.mjs` | All copy: profile, roles, skills, education, case studies. Edit text here. |
| `src/site.mjs` | Page templates (markup, metadata, JSON-LD, robots, sitemap) |
| `src/site.css`, `src/site.js` | Styles (incl. print) and behaviour |
| `src/picture.mjs`, `src/images.json` | Responsive `<picture>` helper and image manifest |
| `src/config.mjs` | `SITE_URL` (defaults to the Pages URL) |
| `assets/` | Fonts, images, favicons, the resume PDF (served as is) |
| `scripts/resume-pdf.mjs` | Renders `/resume/` to `assets/Sheida-Rahmani-Resume.pdf` |
| `tools/optimize_images.py` | Image variants (AVIF/WebP, 600/900/full) |

Generated and committed (do not edit by hand): `index.html`, `work/`, `resume/`, `robots.txt`,
`sitemap.xml`, `Sheida-Rahmani-Resume.pdf`, `assets/site.css`, `assets/site.js`.

## Build

```sh
node build.mjs                 # regenerate the site at the repo root
node scripts/resume-pdf.mjs    # after a resume change: regenerate the PDF (uses the pre-installed Playwright)
node build.mjs                 # again, so the PDF copy and its size label update
python3 -m http.server         # preview at http://localhost:8000/
```

`SITE_URL=https://example.com node build.mjs` builds for another origin; `SITE_URL= node build.mjs`
builds without absolute URLs (no canonical, no sitemap).

## Rules

- Never publish phone number, date of birth, country or city.
- Facts come from Sheida's own resume or her published case studies; nothing invented.
- The PDF must stay at most 2 pages with no Type 3 fonts (the script checks both).
