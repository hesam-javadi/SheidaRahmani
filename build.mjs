// Static site generator: `node build.mjs` writes the production site to the repo root, which
// GitHub Pages serves as is. No dependencies. Copy lives in src/content.mjs, markup in
// src/site.mjs, styles and behaviour in src/site.css and src/site.js.
//
// Output (generated, committed): index.html, work/, resume/, robots.txt, sitemap.xml,
// Sheida-Rahmani-Resume.pdf, assets/site.css, assets/site.js, .nojekyll.
// Source assets (fonts, images, favicons, the PDF) live in assets/ and are served from there.
import { mkdirSync, writeFileSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import * as site from './src/site.mjs';

const root = new URL('./', import.meta.url);
const out = (path, text) => {
  const url = new URL(path, root);
  mkdirSync(new URL('./', url), { recursive: true });
  writeFileSync(url, text);
};
const copy = (from, to) => copyFileSync(new URL(from, root), new URL(to, root));

// Generated page folders are rebuilt from scratch so removed pages do not linger.
for (const dir of ['work/', 'resume/']) rmSync(new URL(dir, root), { recursive: true, force: true });

out('index.html', site.home());
for (const p of site.projects) out(`work/${p.slug}/index.html`, site.work(p));
out('resume/index.html', site.resume());
out('robots.txt', site.robots());
const sitemap = site.sitemap();
if (sitemap) out('sitemap.xml', sitemap);
else rmSync(new URL('sitemap.xml', root), { force: true });
out('.nojekyll', '');

copy('src/site.css', 'assets/site.css');
copy('src/site.js', 'assets/site.js');
if (existsSync(site.PDF_SOURCE)) copy(`assets/${site.PDF_NAME}`, site.PDF_NAME);

console.log(`Built ${site.paths().length} pages${sitemap ? ' + sitemap' : ', no sitemap: SITE_URL unset'}.`);
