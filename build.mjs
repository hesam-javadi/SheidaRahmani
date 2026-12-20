// Static site generator: `node build.mjs` writes the review demos and the production site.
// No dependencies. Copy lives in src/content.mjs.
//   demo-1/ demo-2/ demo-3/ + index.html  review scaffolding (noindex), one template + stylesheet per demo
//   site/                                  production site (src/site.mjs + src/site.css), clean URLs
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { projects, site } from './src/content.mjs';
import * as demo1 from './src/demo1.mjs';
import * as demo2 from './src/demo2.mjs';
import * as demo3 from './src/demo3.mjs';
import { chooser } from './src/chooser.mjs';
import * as prod from './src/site.mjs';
import { prod as prodMode } from './src/config.mjs';
import { imageFiles } from './src/picture.mjs';

const root = new URL('./', import.meta.url);
const out = (path, text) => {
  const url = new URL(path, root);
  mkdirSync(new URL('./', url), { recursive: true });
  writeFileSync(url, text);
};
const copy = (from, to) => {
  mkdirSync(new URL('./', new URL(to, root)), { recursive: true });
  copyFileSync(new URL(from, root), new URL(to, root));
};

// Review demos. A production build (--prod / SITE_MODE=production) writes only site/, so it can
// never leave modified demo files to be committed by accident.
if (!prodMode) [demo1, demo2, demo3].forEach((demo, i) => {
  const dir = `demo-${i + 1}/`;
  out(`${dir}index.html`, demo.home());
  for (const p of projects) out(`${dir}${p.slug}.html`, demo.work(p));
  copy(`src/demo${i + 1}.css`, `${dir}style.css`);
});
if (!prodMode) {
  out('index.html', chooser());
  out('.nojekyll', '');
}

// Production site. Rebuilt from scratch so removed pages and images do not linger.
rmSync(new URL('site/', root), { recursive: true, force: true });
out('site/index.html', prod.home());
for (const p of prod.projects) out(`site/work/${p.slug}/index.html`, prod.work(p));
out('site/resume/index.html', prod.resume());
out('site/robots.txt', prod.robots());
const sitemap = prod.sitemap();
if (sitemap) out('site/sitemap.xml', sitemap);

// Assets: only what the site can request.
for (const f of ['site.css', 'site.js']) if (existsSync(new URL(`src/${f}`, root))) copy(`src/${f}`, `site/assets/${f}`);
for (const f of readdirSync(new URL('assets/fonts/', root))) copy(`assets/fonts/${f}`, `site/assets/fonts/${f}`);
const images = [site.portrait, ...projects.flatMap((p) => [p.cover, ...p.images])].map((im) => im.name);
for (const name of images) for (const f of imageFiles(name)) copy(`assets/img/${f}`, `site/assets/img/${f}`);
for (const f of prod.ICONS) if (existsSync(new URL(`assets/${f}`, root))) copy(`assets/${f}`, `site/assets/${f}`);
if (existsSync(prod.OG_JPG)) copy('assets/img/og.jpg', 'site/assets/img/og.jpg');
if (existsSync(prod.PDF_SOURCE)) copy(`assets/${prod.PDF_NAME}`, `site/${prod.PDF_NAME}`);

console.log(`Built ${prodMode ? 'production only: ' : `3 demos × ${projects.length + 1} pages + index, and `}site/ (${prod.paths().length} pages${sitemap ? ' + sitemap' : ', no sitemap: SITE_URL unset'}).`);
