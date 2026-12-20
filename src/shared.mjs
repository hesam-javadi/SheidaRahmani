// Small helpers shared by the three demo templates.
import { site, projects } from './content.mjs';
import { prod, absUrl } from './config.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const arrow = (cls = 'arrow') =>
  `<svg class="${cls}" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const arrowUpRight = (cls = 'arrow') =>
  `<svg class="${cls}" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** <img> with intrinsic size, lazy by default. */
export const picture = (im, { eager = false, cls = '', sizes = '100vw', small } = {}) => {
  const srcset = small ? ` srcset="${small.src} ${small.w}w, ${im.src} ${im.w}w" sizes="${sizes}"` : '';
  return `<img${cls ? ` class="${cls}"` : ''} src="${im.src}"${srcset} width="${im.w}" height="${im.h}" alt="${esc(im.alt)}"${
    eager ? ' fetchpriority="high"' : ' loading="lazy"'
  } decoding="async">`;
};

/** JSON for a <script type="application/ld+json">, safe against `</script>` in strings. */
const ldJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/**
 * SEO and social tags for a page. Options:
 *  - path: site path of the page (e.g. '/', '/work/loi-hub/'); with SITE_URL set it adds
 *    canonical and og:url.
 *  - image: { src, w, h, alt } for og:image (needs SITE_URL for an absolute URL).
 *  - jsonLd: object or array of objects, each written as its own JSON-LD script.
 *  - extra: raw HTML appended.
 *  - indexable: overrides the build mode (review builds are noindex, production is not).
 */
export const metaTags = ({ title, description, path, image, ogType = 'website', jsonLd, extra = '', indexable = prod }) => {
  const url = path ? absUrl(path) : '';
  const imgUrl = image && absUrl(image.src.replace(/^(\.\.\/)+/, '/'));
  return [
    indexable ? '' : '<meta name="robots" content="noindex">',
    url ? `<link rel="canonical" href="${esc(url)}">` : '',
    `<meta property="og:type" content="${esc(ogType)}">`,
    `<meta property="og:site_name" content="${esc(site.name)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    url ? `<meta property="og:url" content="${esc(url)}">` : '',
    imgUrl ? `<meta property="og:image" content="${esc(imgUrl)}">\n<meta property="og:image:width" content="${image.w}">\n<meta property="og:image:height" content="${image.h}">\n<meta property="og:image:alt" content="${esc(image.alt)}">` : '',
    `<meta name="twitter:card" content="${imgUrl ? 'summary_large_image' : 'summary'}">`,
    ...[].concat(jsonLd || []).map((d) => `<script type="application/ld+json">${ldJson(d)}</script>`),
    extra,
  ].filter(Boolean).join('\n');
};

/** Document head for the demo pages (always noindex). Takes the metaTags() options too. */
export const head = ({ title, description, demo, themeColor = '#ffffff', ...opts }) => {
  // Demos duplicate the production content, so they stay noindex in every build mode.
  const meta = metaTags({ title, description, ...opts, indexable: false });
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="${themeColor}">
${meta}
<link rel="preload" href="../assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/base.css">
<link rel="stylesheet" href="style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${demo}">
<a class="skip" href="#main">Skip to content</a>`;
};

export const foot = () => `<script src="../assets/site.js" defer></script>
</body>
</html>
`;

/** Little chip that lets the reviewer hop between the three demos. */
export const switcher = (n) => prod ? '' : `<aside class="switcher" aria-label="Demo switcher">
<a href="../" title="All demos" aria-label="All demos"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M1 1h4v4H1zM7 1h4v4H7zM1 7h4v4H1zM7 7h4v4H7z" fill="currentColor"/></svg></a>
${[1, 2, 3].map((i) => `<a href="../demo-${i}/"${i === n ? ' aria-current="true"' : ''} title="Demo ${i}">${i}</a>`).join('')}
</aside>`;

/** Contact form. Opens the visitor's mail app with the message filled in. */
export const contactForm = () => `<form class="form" data-contact action="mailto:${site.email}" method="post" enctype="text/plain">
<label><span>Name</span><input name="name" type="text" autocomplete="name" placeholder="Enter your name" required></label>
<label><span>Email</span><input name="email" type="email" autocomplete="email" placeholder="Enter your email" required></label>
<label><span>Message</span><textarea name="message" rows="6" placeholder="Type your message" required></textarea></label>
<button type="submit">Send message</button>
<p class="form-note" role="status" aria-live="polite"></p>
</form>`;

export const nextProject = (p) => projects[(projects.indexOf(p) + 1) % projects.length];

export const paras = (arr, cls = '') => arr.map((t) => `<p${cls ? ` class="${cls}"` : ''}>${esc(t)}</p>`).join('\n');

export const pageTitle = (p) => (p ? `${p.title} — ${site.name}` : `${site.name} — ${site.role}`);
