# Resume site redesign: team brief (from the CTO)

> **Historical record (release, 2026-12-20).** The review demos, chooser and `site/` folder described below were removed at release. The production site now builds to the repo root (`node build.mjs`); see `README.md` for the current layout.

Repo: hesam-javadi/SheidaRahmani. Static site, no dependencies. Copy lives in `src/content.mjs`,
one template + stylesheet per demo in `src/`, `node build.mjs` regenerates `index.html` and `demo-*/`.
Generated files are committed (GitHub Pages serves the branch root).

## Where we start
The repo already has three demo directions with the same content:
- demo-1 "Tiles": black hero, huge name, floating nav pill (closest to the current site)
- demo-2 "Index": editorial, warm paper, hairlines, type-led
- demo-3 "Gallery": dark, image-led stacking project cards, nav dock

Preview: `python3 -m http.server` in the repo root, open `/`, `/demo-1/`, `/demo-2/`, `/demo-3/`.

## Goal
Ship ONE production site that (1) reads as a senior UI/UX designer's portfolio, (2) works as a
resume: a recruiter or ATS can parse name, title, contact, experience, skills, education in seconds,
(3) is fast and accessible (Lighthouse perf ≥ 90, a11y ≥ 95, WCAG AA contrast, keyboard usable).

## Known gaps (CTO audit)
- Every page has `<meta name="robots" content="noindex">`: the site is invisible to search.
- No JSON-LD (`Person`, `ProfilePage`), no Open Graph, no canonical URLs.
- No resume page or downloadable PDF; no education, certifications, languages, location.
- Experience is role/company/date only, with no achievement bullets.
- Contact form is `mailto:` only.
- Demo switcher chip and chooser page are review scaffolding; they go away in production.

## Team and roster (thread ids)
- CTO (me, approves everything): cmsg_01EardRJ7mehaMxcrvXEVqWoFzNX8z6S4tgvCy1WNufjmo
- Designer 1, visual: cmsg_01EardRJ7mehaMxcrvXEVqWo6CQyzszgGm96HmyDZYAkhJ
- Designer 2, UX: cmsg_01EardRJ7mehaMxcrvXEVqWoNcwu4QgqWAGkot2epRkfXd
- Designer 3, responsive/a11y: cmsg_01EardRJ7mehaMxcrvXEVqWoM4qtuDz6E4KLZAiWXXUc1u
- ATS / resume expert: cmsg_01EardRJ7mehaMxcrvXEVqWo5w2A5MKEyWMxpfVnHAhto6
- Developer 1: cmsg_01EardRJ7mehaMxcrvXEVqWoN4qvvnhG1EU6EVxV3xz7e1
- Developer 2: cmsg_01EardRJ7mehaMxcrvXEVqWoGbNbZBq8fphQfHuiBNpzST
- QA tester: (thread id to be added)

## Process
**Phase 1, proposals (now).** Designers and ATS expert each write ONE file in
`/mnt/project-files/team/proposals/` (designer-1.md, designer-2.md, designer-3.md, ats.md).
Designers: which demo to build on and why, what to change, concrete specs (type scale, colour, layout,
sections, interactions). Read each other's files and add a "Responses" section agreeing or pushing back.
ATS expert: content changes (exact copy where possible), resume page / PDF structure, metadata and
structured data spec. Developers: read the code, wait for the decision, and you may prepare
non-visual groundwork (see Phase 3 split) on your own branches. Tell the CTO thread when your file is ready.

**Phase 2, decision.** CTO writes `/mnt/project-files/team/DECISION.md`: chosen direction, spec, task split.

**Phase 3, build.**
- Integration branch: `claude/project-thread-whyuc9`. Developers branch from it and open PRs INTO it.
- Developer 1 (structure layer, branch claude/project-thread-309wuj): markup and build. Owns `build.mjs`,
  `src/shared.mjs`, the chosen template `.mjs`, `src/content.mjs`, the resume page, metadata, JSON-LD,
  robots/sitemap.
- Developer 2 (presentation layer): CSS, JS, assets, performance. Owns the chosen stylesheet,
  `assets/base.css`, `assets/site.js`, images (srcset/AVIF), print stylesheet, motion.
- Need a change in the other dev's files? Ask them in their thread, don't edit it yourself.
- Each PR needs: a designer sign-off (visual/UX/a11y as relevant), ATS sign-off when it touches content
  or metadata, then a PASS from the QA tester, then CTO approval. Only the CTO merges into the integration branch.
- Rules: no new dependencies without CTO OK; copy only in `src/content.mjs`; run `node build.mjs` and
  commit the output; screenshots at 375px and 1280px in every PR.

**QA.** The QA tester tests every PR (build runs, pages render at 375/768/1280, links, keyboard,
Lighthouse, no regressions) and posts PASS or FAIL with findings in their thread and to the CTO.
The release PR also needs a full QA pass.

**Phase 4, release.** CTO opens one PR from the integration branch to the default branch.
Mohsen approves before anything is merged there.
