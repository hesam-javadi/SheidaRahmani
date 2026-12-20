// Dev-only: render resume/ (the built site at the repo root) to assets/Sheida-Rahmani-Resume.pdf with the pre-installed
// Playwright + Chromium (not a site dependency). Run `node build.mjs` first, then:
//   node scripts/resume-pdf.mjs            (then `node build.mjs` again to pick up the PDF)
// Uses the print stylesheet in site.css. Fails if the PDF is longer than 2 pages (ats.md §2.3).
// The site's variable Inter makes Chromium embed Type 3 fonts, which some ATS parsers cannot read,
// so the PDF uses static Inter cuts (scripts/fonts/, OFL, from @fontsource/inter 5.3.2) and the
// script fails if any Type 3 font remains.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { absUrl, siteUrl } = await import('../src/config.mjs');

const repo = fileURLToPath(new URL('../', import.meta.url));
const siteDir = repo;
const out = join(repo, 'assets', 'Sheida-Rahmani-Resume.pdf');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

// Tiny static server so relative URLs and fonts resolve exactly as on Pages.
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(siteDir, path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const { port } = server.address();

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/resume/`, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  // Links in the PDF must point at the public site, not this local server.
  if (!siteUrl) throw new Error('SITE_URL is empty: the PDF needs absolute links.');
  const local = `http://127.0.0.1:${port}`;
  for (const a of await page.locator('a[href]').all()) {
    const href = await a.evaluate((el) => el.href);
    if (href.startsWith(local)) {
      const url = absUrl(href.slice(local.length));
      await a.evaluate((el, u) => el.setAttribute('href', u), url);
    }
  }
  // Static Inter for the PDF only: 400 / 500 / 600, matched by weight range.
  const face = async (file, range) =>
    `@font-face{font-family:'Inter Static';font-style:normal;font-weight:${range};src:url(data:font/woff2;base64,${(
      await readFile(join(repo, 'scripts', 'fonts', file))
    ).toString('base64')}) format('woff2')}`;
  await page.addStyleTag({
    content: [
      await face('inter-latin-400-normal.woff2', '100 449'),
      await face('inter-latin-500-normal.woff2', '450 549'),
      await face('inter-latin-600-normal.woff2', '550 900'),
      `*{font-family:'Inter Static',Arial,sans-serif !important;font-variation-settings:normal !important}`,
    ].join('\n'),
  });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({
    path: out,
    format: 'A4',
    printBackground: false,
    margin: { top: '16mm', right: '16mm', bottom: '16mm', left: '16mm' },
    preferCSSPageSize: true,
    tagged: true,
    outline: true,
  });
  const raw = pdf.toString('latin1');
  const pages = (raw.match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (/\/Subtype\s*\/Type3/.test(raw)) {
    console.error('Resume PDF embeds Type 3 fonts; ATS parsers may not read them.');
    process.exitCode = 1;
  }
  console.log(`Wrote ${out} (${Math.round(pdf.length / 1024)} KB, ${pages} page${pages === 1 ? '' : 's'}).`);
  if (pages > 2) {
    console.error('Resume PDF is longer than 2 pages; tighten the print styles or copy.');
    process.exitCode = 1;
  }
} finally {
  await browser.close();
  server.close();
}
