# CTO decision: direction, spec and build split

> **Historical record (release, 2026-12-20).** The review demos, chooser and `site/` folder described below were removed at release. The production site now builds to the repo root (`node build.mjs`); see `README.md` for the current layout.

Status: APPROVED by CTO, 2026-12-20. Supersedes the open questions in the four proposals.

## 1. Direction
Build ONE production site on **demo-2 "Index"** (warm paper, editorial), rebuilt as a new template.
All three designers and the ATS expert agreed. The black footer/contact block is the only dark surface.

Sources of truth, in this order when they conflict:
1. designer-3.md §3 (accessibility, responsive, performance rules): hard pass/fail gates.
2. ats.md (content, resume page, metadata, semantics).
3. designer-2.md (site map, page order, case-study template, contact flow).
4. designer-1.md (tokens, type scale, layout, components, motion), with Designer 3's fixes:
   clamps written in rem, `--focus` = `#2f5d50` on light, `#8fc7b4` inside the black footer.

## 2. Resolved decisions
- **URLs:** clean folders. `/`, `/work/digilogbook/`, `/work/loi-hub/`, `/work/salon/`, `/resume/`,
  PDF at `/Sheida-Rahmani-Resume.pdf`. Trailing slash everywhere (canonical, sitemap, links).
- **Nav:** name (home) · Work · About · Resume · Contact. Must fit at 360px with no hamburger. Under 400px the name shows as "Sheida R."; if it still does not fit,
  About is dropped from the header first (it stays reachable from the home page).
- **Home order:** hero (name h1, role, value line, status, "View work" + "Download resume (PDF)") →
  Selected work (Digilogbook, Loi Hub, salón; 4:3 image cards, text below) → About → Experience →
  Skills (grouped) → black Contact block → footer.
- **Case studies:** Designer 2 §5 template with the "At a glance" box (Designer 1 component). Rows with no
  fact are omitted. Copy cuts are the ATS expert's call; devs never invent facts or numbers.
- **Contact:** visible email + Copy button (live region) + mailto link, LinkedIn, Instagram. The mailto form is
  removed. No form backend (no new dependency).
- **Resume:** HTML `/resume/` per ats.md §2, print stylesheet per ats.md §2.3 and Designer 1. The PDF is
  generated from `/resume/` with the pre-installed Playwright/Chromium by a dev-only script
  (`scripts/resume-pdf.mjs`), and the PDF is committed. Playwright is NOT a site dependency.
- **Dropped:** hero light sweep, cursor-follow preview, stacking cards, demo switcher, chooser (prod only).
- **Wording "Resume"** (no accents) everywhere.
- **Job vs freelance, domain, education etc.:** waiting on Mohsen (asked). Until then: build with
  `SITE_URL` unset-safe code, write status/CTA copy from ats.md defaults, leave unknown fields out.

## 3. Build layout
- New template: `src/site.mjs` (Dev 1) + `src/site.css` (Dev 2). Do not edit the demo templates.
- `node build.mjs` keeps building the demos as today AND builds production into `site/`
  (preview: `python3 -m http.server` then `/site/`). Asset paths must work from `site/` now and from the
  root at release (use a base-path variable in config.mjs).
- Release (Phase 4) moves production output to the Pages root; the demos are removed then, with Mohsen's OK.

## 4. Work split and milestones
**M1 (start now, in parallel)**
- Dev 1 FIRST writes `/mnt/project-files/team/markup-contract.md`: page skeletons and class names for
  home, case study and resume. Dev 2 and Designer 3 review it before Dev 2 styles against it.
- Dev 1: `src/site.mjs`, build to `site/`, semantics per designer-3 §3.4 and ats.md §3.4, JSON-LD,
  robots.txt, sitemap.xml, content.mjs changes from ats.md §1 that need nothing from Mohsen.
- Dev 2: `src/site.css` (tokens, type, layout, components, focus, print), `<picture>` AVIF/WebP + srcset
  helper agreed with Dev 1, trimmed `site.js` (reveal outside first viewport, copy email, active nav,
  reduced motion). JS ≤ 5 KB.

**M2:** Mohsen's answers into content.mjs (Dev 1, ATS review), PDF script, final copy polish.
**M3:** full QA pass, release PR to the default branch, Mohsen approves the merge.

## 5. PR gate (every PR into `claude/project-thread-whyuc9`)
1. Small and single-purpose; screenshots at 360, 375 and 1280 in the description.
2. Designer sign-off: Designer 1 for visuals, Designer 2 for structure/flow, Designer 3 for a11y/responsive
   (Designer 3 reviews every PR that changes markup or CSS).
3. ATS sign-off for anything touching content, resume or metadata.
4. QA PASS.
5. CTO approval and merge. Reviewers post their verdict in their own thread AND message the CTO thread.
