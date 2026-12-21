// SITE_URL sets the absolute origin used for canonical, Open Graph, JSON-LD and sitemap URLs
// (no trailing slash). Default: the GitHub Pages project site. The site lives under /SheidaRahmani/,
// which is why every internal link in site.mjs is relative. SITE_URL= (empty) disables absolute URLs.
export const DEFAULT_SITE_URL = 'https://hesam-javadi.github.io/SheidaRahmani';
export const siteUrl = (process.env.SITE_URL ?? DEFAULT_SITE_URL).replace(/\/+$/, '');

/** Absolute URL for a site path, or '' when no SITE_URL is set. */
export const absUrl = (path = '/') => (siteUrl ? siteUrl + (path.startsWith('/') ? path : `/${path}`) : '');
