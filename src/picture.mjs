// Responsive image helper for the production site (Developer 2).
// Emits <picture> with an AVIF source and a WebP <img>, both with a 600/900/full srcset.
// Image facts come from src/images.json, written by tools/optimize_images.py:
//   name -> [width, height, webp bytes, avif bytes, [variant widths]]
import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('./images.json', import.meta.url)));

/** `sizes` that match the layout in src/site.css. */
export const SIZES = {
  card: '(min-width: 82.5rem) 40rem, (min-width: 48rem) 50vw, 100vw',
  feature: 'min(100vw, 82.5rem)', // first work card, full row from 48rem
  cover: 'min(100vw, 82.5rem)',
  shot: '(min-width: 64rem) min(72vw, 62rem), 100vw',
  portrait: '(min-width: 48rem) min(33vw, 27rem), 100vw',
};

const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** Image facts for a manifest key; throws on a typo so a broken image never ships. */
export const imageInfo = (name) => {
  const m = manifest[name];
  if (!m) throw new Error(`picture(): no image "${name}" in src/images.json`);
  const [w, h, , avif, widths = []] = m;
  return { w, h, avif: Boolean(avif), widths };
};

/** Every file a picture() for `name` can request, relative to assets/img/ (for the build to copy). */
export const imageFiles = (name) => {
  const { avif, widths } = imageInfo(name);
  const stems = [name, ...widths.map((x) => `${name}-${x}`)];
  return stems.flatMap((s) => (avif ? [`${s}.webp`, `${s}.avif`] : [`${s}.webp`]));
};

/**
 * @param {string} name   key in src/images.json, e.g. 'loi-hub-cover'
 * @param {object} o
 * @param {string} o.base  relative prefix to the site root ('' home, '../' resume, '../../' case study)
 * @param {string} o.alt   describes the image (empty string for decorative)
 * @param {string} [o.sizes]  defaults to SIZES[o.kind] or 100vw
 * @param {'card'|'cover'|'shot'|'portrait'} [o.kind]
 * @param {boolean} [o.eager]  the page's one LCP image: fetchpriority=high, no lazy loading
 * @param {string} [o.cls]  class on the <picture>
 */
export const picture = (name, { base = '', alt = '', sizes, kind, eager = false, cls = '' } = {}) => {
  const { w, h, avif, widths } = imageInfo(name);
  const dir = `${base}assets/img/`;
  const set = (ext) => [...widths.map((x) => `${dir}${name}-${x}.${ext} ${x}w`), `${dir}${name}.${ext} ${w}w`].join(', ');
  const sz = sizes || SIZES[kind] || '100vw';
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<picture${cls ? ` class="${attr(cls)}"` : ''}>${
    avif ? `<source type="image/avif" srcset="${set('avif')}" sizes="${sz}">` : ''
  }<img src="${dir}${name}.webp" srcset="${set('webp')}" sizes="${sz}" width="${w}" height="${h}" alt="${attr(alt)}"${load} decoding="async"></picture>`;
};
