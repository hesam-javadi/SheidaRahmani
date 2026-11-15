# Sheida Rahmani — portfolio redesign

Three demo directions for the portfolio redesign. Same content, same minimalist language
(Inter, tight tracking, black and white, 8px corners), three different takes:

| Demo | Name | In short |
| --- | --- | --- |
| `demo-1/` | Tiles | Closest to the current site: rounded tiles, black hero, floating nav pill |
| `demo-2/` | Index | Editorial: warm paper, hairlines, works as a large type index |
| `demo-3/` | Gallery | Dark and image-led: stacking full-screen project cards, nav dock |

`index.html` at the root links to all three. Each demo has a home page and the three case studies.

## How it is built

Plain static HTML/CSS with a little vanilla JS, no dependencies.

- `src/content.mjs` — all copy and image references (edit text here)
- `src/demo1.mjs`, `src/demo1.css` (and 2, 3) — one template and stylesheet per demo
- `src/chooser.mjs` — the landing page
- `assets/` — shared CSS and JS, the Inter font, optimised images
- `build.mjs` — writes the pages

```sh
node build.mjs            # regenerate index.html and demo-*/
python3 -m http.server    # preview at http://localhost:8000
```

The generated files are committed so GitHub Pages can serve the branch root as is.
