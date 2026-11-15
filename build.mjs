// Static site generator: `node build.mjs` writes the demos next to this file.
// No dependencies. Copy lives in src/content.mjs, one template + stylesheet per demo.
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { projects } from './src/content.mjs';
import * as demo1 from './src/demo1.mjs';
import * as demo2 from './src/demo2.mjs';
import * as demo3 from './src/demo3.mjs';
import { chooser } from './src/chooser.mjs';

const root = new URL('./', import.meta.url);
const out = (path, text) => writeFileSync(new URL(path, root), text);

[demo1, demo2, demo3].forEach((demo, i) => {
  const dir = `demo-${i + 1}/`;
  mkdirSync(new URL(dir, root), { recursive: true });
  out(`${dir}index.html`, demo.home());
  for (const p of projects) out(`${dir}${p.slug}.html`, demo.work(p));
  copyFileSync(new URL(`src/demo${i + 1}.css`, root), new URL(`${dir}style.css`, root));
});

out('index.html', chooser());
out('.nojekyll', '');
console.log('Built 3 demos ×', projects.length + 1, 'pages + index.');
