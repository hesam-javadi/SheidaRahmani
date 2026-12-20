// Dev-only: render site/resume/ to assets/Sheida-Rahmani-Resume.pdf with the pre-installed
// Playwright + Chromium (not a site dependency). Run `node build.mjs` first, then:
//   node scripts/resume-pdf.mjs            (then `node build.mjs` again to pick up the PDF)
// Uses the print stylesheet in site.css. Fails if the PDF is longer than 2 pages (ats.md §2.3).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const repo = fileURLToPath(new URL('../', import.meta.url));
const siteDir = join(repo, 'site');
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
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`Wrote ${out} (${Math.round(pdf.length / 1024)} KB, ${pages} page${pages === 1 ? '' : 's'}).`);
  if (pages > 2) {
    console.error('Resume PDF is longer than 2 pages; tighten the print styles or copy.');
    process.exitCode = 1;
  }
} finally {
  await browser.close();
  server.close();
}
