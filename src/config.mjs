// Build mode. Review builds (the default) keep the demo scaffolding and stay out of search.
// Production: `node build.mjs --prod`, or SITE_MODE=production. SITE_URL sets the absolute
// origin used for canonical, Open Graph and JSON-LD URLs (no trailing slash).
export const prod = process.argv.includes('--prod') || process.env.SITE_MODE === 'production';
// GitHub Pages project site (Mohsen, 2026-12-20). The site lives under /SheidaRahmani/, which is
// why every internal link in site.mjs is relative. Set SITE_URL= (empty) to build without absolute URLs.
export const DEFAULT_SITE_URL = 'https://hesam-javadi.github.io/SheidaRahmani';
export const siteUrl = (process.env.SITE_URL ?? DEFAULT_SITE_URL).replace(/\/+$/, '');

/** Absolute URL for a site path, or '' when no SITE_URL is set. */
export const absUrl = (path = '/') => (siteUrl ? siteUrl + (path.startsWith('/') ? path : `/${path}`) : '');
