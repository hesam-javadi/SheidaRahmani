// Small helpers for the site template.
import { site } from './content.mjs';
import { absUrl } from './config.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** JSON for a <script type="application/ld+json">, safe against `</script>` in strings. */
const ldJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/**
 * SEO and social tags for a page. Options:
 *  - path: site path of the page (e.g. '/', '/work/loi-hub/'); with SITE_URL set it adds
 *    canonical and og:url.
 *  - image: { src, w, h, alt } for og:image (needs SITE_URL for an absolute URL).
 *  - jsonLd: object or array of objects, each written as its own JSON-LD script.
 *  - extra: raw HTML appended.
 */
export const metaTags = ({ title, description, path, image, ogType = 'website', jsonLd, extra = '' }) => {
  const url = path ? absUrl(path) : '';
  const imgUrl = image && absUrl(image.src.replace(/^(\.\.\/)+/, '/'));
  return [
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

export const paras = (arr, cls = '') => arr.map((t) => `<p${cls ? ` class="${cls}"` : ''}>${esc(t)}</p>`).join('\n');
