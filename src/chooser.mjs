// Landing page that presents the three directions side by side.
import { site, projects } from './content.mjs';
import { arrow } from './shared.mjs';

const demos = [
  {
    n: 1,
    name: 'Tiles',
    mood: 'Closest to the current site',
    text: 'Rounded tiles on a tight 8px grid, a black hero with the name set as wide as the screen, and the floating nav pill. Every project is now labelled and readable without hovering.',
  },
  {
    n: 2,
    name: 'Index',
    mood: 'Editorial and typographic',
    text: 'Warm paper, hairlines and a statement headline. The works become a large type index with an image preview that follows the cursor. The quietest of the three.',
  },
  {
    n: 3,
    name: 'Gallery',
    mood: 'Dark and image-led',
    text: 'Full-screen project cards that stack as you scroll, a centred reading column for the case studies, and a dock for navigation. The most immersive of the three.',
  },
];

export const chooser = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${site.name} — Portfolio redesign, three directions</title>
<meta name="description" content="Three design directions for the ${site.name} portfolio redesign.">
<meta name="robots" content="noindex">
<link rel="preload" href="assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/base.css">
<style>
body{background:#fff;color:#000}
.wrap{display:grid;gap:clamp(40px,6vw,88px);padding:clamp(16px,2.2vw,32px)}
.bar{display:flex;justify-content:space-between;gap:16px;font-size:14px}
.bar span:last-child,.mute{color:#8a8a8a}
h1{max-width:12em;font-size:clamp(44px,8vw,128px);line-height:.95;letter-spacing:-.06em}
.intro{max-width:36em;margin-top:24px;font-size:clamp(17px,1.6vw,22px)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.card{display:grid;align-content:start;gap:16px;padding-bottom:16px}
.thumb{overflow:hidden;border-radius:8px;background:#f4f4f4;aspect-ratio:16/10}
.thumb img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform 1.1s cubic-bezier(.2,.7,.2,1)}
.card:hover .thumb img{transform:scale(1.03)}
.card h2{display:flex;align-items:baseline;gap:.35em;font-size:clamp(28px,3vw,44px);line-height:1;letter-spacing:-.06em}
.card h2 span{font-size:14px;letter-spacing:-.04em;color:#8a8a8a}
.card p{max-width:34em}
.card .open{display:inline-flex;align-items:center;gap:6px}
.card .arrow{transition:transform .3s}
.card:hover .arrow{transform:translateX(4px)}
.notes{display:grid;grid-template-columns:1fr 3fr;gap:16px 8px;padding-top:16px;border-top:1px solid #e6e6e6}
.notes ul{display:grid;gap:8px;max-width:44em}
.notes li{padding-left:1.2em;text-indent:-1.2em}
.notes li::before{content:'— ';color:#8a8a8a}
footer{color:#8a8a8a;font-size:14px}
@media (max-width:860px){.grid,.notes{grid-template-columns:1fr}.grid{gap:32px}}
</style>
</head>
<body>
<main class="wrap">
<div class="bar"><span>${site.name}</span><span>Portfolio redesign — ${site.year}</span></div>
<header>
<h1>Three directions, one portfolio.</h1>
<p class="intro">The same content and the same minimalist language as the current site — Inter, tight tracking, black and white, 8px corners — taken three different ways. Each demo has the home page and all ${projects.length} case studies. Pick one and it gets built out in full.</p>
</header>
<section class="grid" aria-label="Demos">
${demos
  .map(
    (d) => `<a class="card" href="demo-${d.n}/">
<div class="thumb"><img src="assets/img/thumb-demo-${d.n}.webp" width="1200" height="750" alt="Screenshot of demo ${d.n}, ${d.name}"${d.n > 1 ? ' loading="lazy"' : ''}></div>
<h2><span>0${d.n}</span>${d.name}</h2>
<p><span class="mute">${d.mood}.</span> ${d.text}</p>
<span class="open">Open demo ${arrow()}</span>
</a>`
  )
  .join('\n')}
</section>
<section class="notes">
<h2 class="mute" style="font-size:16px;letter-spacing:-.04em">Same in all three</h2>
<ul>
<li>All copy and images come from the current site; nothing depends on Framer any more.</li>
<li>Works on phones, tablets and desktops; respects reduced-motion settings; readable without JavaScript.</li>
<li>The email link and contact form open the visitor’s mail app (the current site’s email link points at a Gmail inbox).</li>
<li>The small 1 · 2 · 3 chip on the right edge of each demo is only there to switch between demos while reviewing.</li>
</ul>
</section>
<footer>© ${site.year} ${site.name}</footer>
</main>
</body>
</html>
`;
