// Production site template (Developer 1). Builds into site/ with clean folder URLs:
//   /  ·  /work/{slug}/  ·  /resume/
// Markup follows team/markup-contract.md; styles are src/site.css (Developer 2).
// All internal links are relative, so site/ works from /site/ now and from the root at release.
import { existsSync, statSync } from 'node:fs';
import { site, projects as allProjects } from './content.mjs';
import { esc, metaTags, paras } from './shared.mjs';
import { picture, imageInfo } from './picture.mjs';
import { siteUrl, absUrl } from './config.mjs';

export const PDF_NAME = 'Sheida-Rahmani-Resume.pdf';
/** The committed PDF (M2). Until it exists, every PDF link falls back to the HTML resume. */
export const PDF_SOURCE = new URL(`../assets/${PDF_NAME}`, import.meta.url);

const pdf = () => {
  if (!existsSync(PDF_SOURCE)) return null;
  const kb = Math.max(1, Math.round(statSync(PDF_SOURCE).size / 1024));
  return { size: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB` };
};

/** Social preview image: the 1200×630 JPG when Dev 2 has made it (LinkedIn is unreliable with WebP), else a WebP. */
export const OG_JPG = new URL('../assets/img/og.jpg', import.meta.url);
const ogImage = (name, alt) => {
  if (existsSync(OG_JPG)) return { src: '/assets/img/og.jpg', w: 1200, h: 630, alt: `${site.name}, ${site.headline}` };
  const { w, h } = imageInfo(name);
  return { src: `/assets/img/${name}.webp`, w, h, alt };
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const month = (iso) => `<time datetime="${iso}">${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}</time>`;
const dates = (r) => `${month(r.start)} – ${r.end ? month(r.end) : 'Present'}`;
/** "2024–2026" → one <time> per year. */
const years = (y) => y.split(/[–-]/).map((v) => `<time datetime="${v.trim()}">${v.trim()}</time>`).join('–');

const ext = `<svg class="icon-ext" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const extLink = (href, label, cls = '') =>
  `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}" target="_blank" rel="noopener">${label}<span class="vh"> (opens in new tab)</span>${ext}</a>`;

const projectBySlug = (slug) => allProjects.find((p) => p.slug === slug);
/** Case studies in site order (site.workOrder), used for cards, prev/next, resume and sitemap. */
export const projects = site.workOrder.map(projectBySlug);
const workPath = (p) => `work/${p.slug}/`;

// ---------- head ----------

const person = () => {
  const home = absUrl('/');
  const knowsAbout = [...site.skills, ...site.tools].flatMap((g) => g.items);
  const p = {
    '@type': 'Person',
    ...(home ? { '@id': `${home}#person`, url: home } : {}),
    name: site.name,
    jobTitle: site.headline,
    description: site.bio,
    email: `mailto:${site.email}`,
    ...(home ? { image: absUrl('/assets/img/portrait.webp') } : {}),
    sameAs: [site.linkedin, site.instagram],
    knowsAbout,
    hasOccupation: { '@type': 'Occupation', name: site.headline, skills: knowsAbout.join(', ') },
  };
  if (site.languages.length) p.knowsLanguage = site.languages;
  if (site.education.length) p.alumniOf = site.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school }));
  if (site.education.length)
    p.hasCredential = site.education.map((e) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: e.degree,
      recognizedBy: { '@type': 'CollegeOrUniversity', name: e.school },
    }));
  return p;
};

const profilePage = (path) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  ...(absUrl(path) ? { url: absUrl(path) } : {}),
  mainEntity: person(),
});

/** Favicons from Dev 2 (assets/), linked only once the files exist. */
export const ICONS = ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png'];
const hasIcon = (f) => existsSync(new URL(`../assets/${f}`, import.meta.url));
const icons = (root) =>
  [
    hasIcon('favicon.svg') && `<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">`,
    hasIcon('favicon-32.png') && `<link rel="icon" href="${root}assets/favicon-32.png" type="image/png" sizes="32x32">`,
    hasIcon('apple-touch-icon.png') && `<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">`,
  ]
    .filter(Boolean)
    .join('\n');

const page = ({ root, kind, title, description, path, ogType, image, jsonLd, extra = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.name)}">
<meta name="theme-color" content="#f4f2ee">
${metaTags({ title, description, path, ogType, image, jsonLd, extra, indexable: true })}
${icons(root)}
<link rel="preload" href="${root}assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="site" data-page="${kind}">
<a class="skip" href="#main">Skip to content</a>`;

// ---------- chrome ----------

const header = (root, current) => `<header class="top">
<div class="wrap top-inner">
<a class="top-name" href="${root || './'}"><span class="top-name-full">${esc(site.name)}</span><span class="top-name-short" aria-hidden="true">Sheida R.</span></a>
<nav class="top-nav" aria-label="Primary">
<a href="${root}#work"${current === 'work' ? ' aria-current="page"' : ''}>Work</a>
<a class="top-nav-about" href="${root}#about">About</a>
<a href="${root}resume/"${current === 'resume' ? ' aria-current="page"' : ''}>Resume</a>
<a href="#contact">Contact</a>
</nav>
</div>
</header>`;

/** Second hero / contact action: the PDF when it exists, else the HTML resume. */
const resumeLink = (root, cls) => {
  const f = pdf();
  return f
    ? `<a class="${cls}" href="${root}${PDF_NAME}" download>Download resume (PDF, ${f.size})</a>`
    : `<a class="${cls}" href="${root}resume/">View resume</a>`;
};

const contact = (root, { onResume = false } = {}) => `<section class="contact" id="contact" aria-labelledby="contact-h" data-surface="dark">
<div class="wrap">
<h2 id="contact-h" class="contact-title">${esc(site.contactTitle)}</h2>
<p class="contact-lede">${esc(site.contactLede)}</p>
<p class="contact-email"><a class="contact-mail" href="mailto:${site.email}">${site.email}</a> <button class="btn btn-secondary" type="button" data-copy="${site.email}" hidden>Copy email</button></p>
<p class="contact-status vh" role="status" aria-live="polite" data-copy-status></p>
<ul class="contact-links">
<li>${extLink(site.linkedin, 'LinkedIn')}</li>
<li>${extLink(site.instagram, 'Instagram')}</li>
${onResume && !pdf() ? '' : `<li>${resumeLink(root, 'btn btn-secondary')}</li>`}
</ul>
</div>
</section>
<footer class="foot" data-surface="dark">
<div class="wrap foot-inner">
<p class="foot-copy">© ${site.year} ${esc(site.name)}</p>
<a class="foot-top" href="#main">Back to top</a>
</div>
</footer>
<script src="${root}assets/site.js" defer></script>
</body>
</html>
`;

// ---------- home ----------

const card = (p, i) => {
  const meta = [p.role, p.field].filter(Boolean).map(esc).join(' · ');
  return `<li class="card" data-reveal>
${picture(p.cover.name, { alt: p.cover.alt, kind: i === 0 ? 'feature' : 'card', cls: 'card-media' })}
<h3 class="card-title"><a class="card-link" href="${workPath(p)}">${esc(p.title)}</a></h3>
<p class="card-meta">${meta} · ${years(p.year)}</p>
<p class="card-summary">${esc(p.summary)}</p>
</li>`;
};

const roleItem = (r, root) => {
  const cases = (r.cases || []).map(projectBySlug);
  return `<li class="role" data-reveal>
<h3 class="role-title">${esc(r.role)}</h3>
<p class="role-org">${esc(r.company)}${r.type ? `<span class="role-type"> · ${esc(r.type)}</span>` : ''}</p>
<p class="role-dates">${dates(r)}</p>
${r.bullets.length ? `<ul class="role-points">${r.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
${cases.length ? `<p class="role-case">${cases.map((p) => `<a href="${root}${workPath(p)}">${esc(p.title)} case study</a>`).join(' · ')}</p>` : ''}
</li>`;
};

const skillGroups = () =>
  [
    ...site.skills,
    ...(site.tools.length ? [{ group: 'Tools', items: site.tools.flatMap((g) => g.items) }] : []),
    ...(site.languages.length ? [{ group: 'Languages', items: site.languages }] : []),
  ]
    .map(
      (g) => `<div class="skill-group" data-reveal><h3 class="skill-group-title">${esc(g.group)}</h3><ul class="skill-list">${g.items
        .map((s) => `<li>${esc(s)}</li>`)
        .join('')}</ul></div>`
    )
    .join('\n');

const yearSpan = (e) => `<time datetime="${e.start}">${e.start}</time> – <time datetime="${e.end}">${e.end}</time>`;

const degrees = () => `<ol class="degrees">
${site.education
  .map(
    (e) => `<li class="degree" data-reveal>
<h3 class="degree-title">${esc(e.degree)}</h3>
<p class="degree-school">${esc(e.school)}</p>
<p class="degree-dates">${yearSpan(e)}</p>
</li>`
  )
  .join('\n')}
</ol>`;

export const home = () => {
  const root = '';
  const title = `${site.name} — ${site.headline}`;
  const description =
    `${site.headline} with 4+ years designing web and mobile products for aviation, legal-tech and e-commerce. Portfolio, case studies and resume.`;
  const [first, ...last] = site.name.split(' ');
  const extra = `<meta property="profile:first_name" content="${esc(first)}">\n<meta property="profile:last_name" content="${esc(last.join(' '))}">`;
  return `${page({ root, kind: 'home', title, description, path: '/', ogType: 'profile', image: ogImage(site.portrait.name, site.portrait.alt), jsonLd: profilePage('/'), extra })}
${header(root)}
<main id="main">
<section class="hero" aria-labelledby="hero-h">
<div class="wrap">
<h1 id="hero-h" class="hero-name">${esc(site.name)}</h1>
<p class="hero-role">${esc(site.headline)}</p>
<p class="hero-value">${esc(site.valueLine)}</p>
<p class="hero-meta">${esc(site.blurb)}</p>
<p class="status"><span class="status-dot" aria-hidden="true"></span>${esc(site.status)}</p>
${site.workPrefs ? `<p class="hero-prefs">${esc(site.workPrefs)}</p>\n` : ''}<p class="hero-actions"><a class="btn btn-primary" href="#work">View work</a> ${resumeLink(root, 'btn btn-secondary')}</p>
</div>
</section>

<section class="section work" id="work" aria-labelledby="work-h">
<div class="wrap">
<h2 id="work-h" class="section-title label" data-reveal>Selected work</h2>
<ul class="cards">
${projects.map((p, i) => card(p, i)).join('\n')}
</ul>
</div>
</section>

<section class="section about" id="about" aria-labelledby="about-h">
<div class="wrap">
<h2 id="about-h" class="section-title label" data-reveal>About</h2>
<figure class="about-portrait">${picture(site.portrait.name, { alt: site.portrait.alt, kind: 'portrait' })}</figure>
<div class="about-text prose">
${paras(site.about)}
</div>
<dl class="stats">
${site.stats.map((s) => `<div class="stat"><dt>${esc(s.l)}</dt><dd>${esc(s.n)}</dd></div>`).join('\n')}
</dl>
</div>
</section>

<section class="section experience" id="experience" aria-labelledby="exp-h">
<div class="wrap">
<h2 id="exp-h" class="section-title label" data-reveal>Experience</h2>
<ol class="roles">
${site.roles.map((r) => roleItem(r, root)).join('\n')}
</ol>
</div>
</section>

<section class="section skills" id="skills" aria-labelledby="skills-h">
<div class="wrap">
<h2 id="skills-h" class="section-title label" data-reveal>Skills</h2>
<div class="skill-groups">
${skillGroups()}
</div>
</div>
</section>
${site.education.length ? `
<section class="section education" id="education" aria-labelledby="edu-h">
<div class="wrap">
<h2 id="edu-h" class="section-title label" data-reveal>Education</h2>
${degrees()}
</div>
</section>` : ''}
</main>
${contact(root)}`;
};

// ---------- case study ----------

const glanceRows = (p) =>
  [
    ['Role', p.role],
    ['Client', p.client],
    ['Year', p.year],
    ['Duration', p.duration],
    ['Team', p.team],
    ['Platforms', p.platforms],
    ['Field', p.field],
    ['Services', p.services && p.services.join(', ')],
    ['Outcome', p.outcome],
  ].filter(([, v]) => v);

const shot = (im, root) =>
  `<figure class="shot" data-reveal>${picture(im.name, { base: root, alt: '', kind: 'shot' })}<figcaption>${esc(im.alt)}</figcaption></figure>`;

export const work = (p) => {
  const root = '../../';
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const path = `/${workPath(p)}`;
  const sections = [
    { id: 'problem', title: 'Problem', body: `<div class="prose">${paras([...p.intro, ...p.challenge])}</div>` },
    { id: 'process', title: 'Process', body: `<div class="prose">${paras(p.approach)}</div>\n${p.images.slice(0, 2).map((im) => shot(im, root)).join('\n')}` },
    {
      id: 'solution',
      title: 'Solution',
      body: `<ol class="solutions">${p.solutions.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<dl class="features">${p.features.map((f) => `<div class="feature"><dt>${esc(f.t)}</dt><dd>${esc(f.d)}</dd></div>`).join('')}</dl>
${p.images.slice(2).map((im) => shot(im, root)).join('\n')}`,
    },
    // Outcome lives in the At a glance box only (ATS decision).
    { id: 'reflection', title: 'Reflection', body: `<div class="prose">${paras(p.reflection)}</div>` },
  ].filter(Boolean);

  const home = absUrl('/');
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.title,
      ...(p.aka ? { alternateName: p.aka } : {}),
      headline: p.headline,
      description: p.summary,
      ...(home ? { url: absUrl(path), image: absUrl(`/assets/img/${p.cover.name}.webp`) } : {}),
      dateCreated: p.year.slice(0, 4),
      genre: 'UI/UX case study',
      about: p.field,
      author: home ? { '@id': `${home}#person` } : { '@type': 'Person', name: site.name },
    },
    ...(home
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: home },
              { '@type': 'ListItem', position: 2, name: p.title, item: absUrl(path) },
            ],
          },
        ]
      : []),
  ];

  return `${page({
    root,
    kind: 'work',
    title: `${p.title}: ${p.headline} — ${site.name}`,
    description: `${p.summary} UI/UX case study by ${site.name} (${p.field}, ${p.year}).`,
    path,
    ogType: 'article',
    image: { src: `/assets/img/${p.cover.name}.webp`, ...imageInfo(p.cover.name), alt: p.cover.alt },
    jsonLd,
  })}
${header(root, 'work')}
<main id="main">
<article class="case" aria-labelledby="case-h">
<header class="case-head">
<div class="wrap">
<p class="crumb"><a href="${root}#work">Work</a> <span aria-hidden="true">/</span> <span>${esc(p.title)}</span></p>
<h1 id="case-h" class="case-title">${esc(p.title)}</h1>
<p class="case-headline">${esc(p.headline)}</p>
</div>
</header>

<div class="wrap case-body">
<div class="case-side">
<section class="glance" aria-labelledby="glance-h">
<h2 id="glance-h" class="glance-title label">At a glance</h2>
<dl class="glance-list">
${glanceRows(p).map(([k, v]) => `<div class="glance-row"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
</dl>
</section>
<nav class="toc" aria-labelledby="toc-h">
<h2 id="toc-h" class="toc-title label">On this page</h2>
<ol class="toc-list">${sections.map((s) => `<li><a href="#${s.id}">${s.title}</a></li>`).join('')}</ol>
</nav>
</div>

<figure class="case-cover">${picture(p.cover.name, { base: root, alt: p.cover.alt, kind: 'cover', eager: true })}</figure>

<div class="case-main">
${sections
  .map(
    (s) => `<section class="case-section" id="${s.id}" aria-labelledby="${s.id}-h">
<h2 id="${s.id}-h" class="case-section-title">${s.title}</h2>
${s.body}
</section>`
  )
  .join('\n\n')}
</div>
</div>
</article>

<nav class="case-next" aria-label="More work">
<div class="wrap case-next-inner">
<a class="case-next-link" href="../${prev.slug}/" rel="prev"><span class="case-next-label">Previous</span> <span class="case-next-title">${esc(prev.title)}</span></a>
<a class="case-next-link" href="../${next.slug}/" rel="next"><span class="case-next-label">Next</span> <span class="case-next-title">${esc(next.title)}</span></a>
</div>
</nav>
</main>
${contact(root)}`;
};

// ---------- resume ----------

const job = (r, root) => {
  const cases = (r.cases || []).map(projectBySlug);
  // Never a location (privacy rule): employment type only.
  const loc = r.type ? esc(r.type) : '';
  return `<article class="job">
<h3>${esc(r.role)}</h3>
<p class="job-org">${esc(r.company)}${loc ? ` — ${loc}` : ''}</p>
<p class="job-dates">${dates(r)}</p>
${r.bullets.length ? `<ul>${r.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
${cases.length ? `<p class="job-case">Case ${cases.length > 1 ? 'studies' : 'study'}: ${cases.map((p) => `<a href="${root}${workPath(p)}">${esc(p.title)}</a>`).join(', ')}</p>` : ''}
</article>`;
};

const rsec = (id, title, body) =>
  `<section class="resume-section" aria-labelledby="r-${id}">
<h2 id="r-${id}">${title}</h2>
${body}
</section>`;

export const resume = () => {
  const root = '../';
  const f = pdf();
  const home = absUrl('/');
  const contactBits = [
    site.workPrefs && esc(site.workPrefs),
    `<a href="mailto:${site.email}">${site.email}</a>`,
    `<a href="${site.linkedin}">${site.linkedin.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>`,
  ].filter(Boolean);
  // Portfolio URL on its own line so a wrapped line never starts with a separator.
  const portfolio = home ? `<br><a href="${home}">${home.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>` : '';
  const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  return `${page({
    root,
    kind: 'resume',
    title: `Resume — ${site.name}, ${site.headline}`,
    description: `Resume of ${site.name}, ${site.headline}: experience, skills, tools and education.`,
    path: '/resume/',
    ogType: 'website',
    image: ogImage(site.portrait.name, site.portrait.alt),
    jsonLd: profilePage('/resume/'),
  })}
${header(root, 'resume')}
<main id="main">
<article class="resume" aria-labelledby="resume-h">
<div class="wrap">
<header class="resume-head">
<h1 id="resume-h" class="resume-name">${esc(site.name)}</h1>
<p class="resume-role">${esc(site.headline)}</p>
<p class="resume-contact">${contactBits.join(' · ')}${portfolio}</p>
</header>
<p class="resume-actions">${f ? `<a class="btn btn-primary" href="${root}${PDF_NAME}" download>Download resume (PDF, ${f.size})</a> ` : ''}<button class="btn btn-secondary" type="button" data-print hidden>Print</button> <a class="resume-back" href="${root}#work">See case studies</a></p>

${rsec('summary', 'Summary', `<p>${esc(site.summary)}</p>`)}

${rsec('experience', 'Experience', site.roles.map((r) => job(r, root)).join('\n'))}

${rsec(
  'projects',
  'Selected Projects',
  `<ul class="resume-projects">${projects
    .map((p) => `<li><a href="${root}${workPath(p)}">${esc(p.title)}</a> — ${esc(p.field)}, ${esc(p.year)}. ${esc(p.summary)}</li>`)
    .join('')}</ul>`
)}

${rsec('skills', 'Skills', site.skills.map((g) => `<p class="resume-skill"><strong>${esc(g.group)}:</strong> ${g.items.map(esc).join(', ')}</p>`).join('\n'))}
${site.tools.length ? rsec('tools', 'Tools', site.tools.map((g) => `<p class="resume-skill"><strong>${esc(g.group)}:</strong> ${g.items.map(esc).join(', ')}</p>`).join('\n')) : ''}
${site.education.length ? rsec('education', 'Education', site.education.map((e) => `<article class="resume-degree"><h3>${esc(e.degree)}</h3><p>${esc(e.school)}</p><p>${yearSpan(e)}</p></article>`).join('\n')) : ''}
${site.languages.length ? rsec('languages', 'Languages', `<p>${site.languages.map(esc).join(', ')}</p>`) : ''}
${site.certifications.length ? rsec('certifications', 'Certifications', list(site.certifications)) : ''}
</div>
</article>
</main>
${contact(root, { onResume: true })}`;
};

// ---------- robots and sitemap ----------

export const paths = () => ['/', ...projects.map((p) => `/${workPath(p)}`), '/resume/'];

export const robots = () => `User-agent: *
Allow: /
${siteUrl ? `Sitemap: ${absUrl('/sitemap.xml')}\n` : ''}`;

/** Needs absolute URLs, so only written when SITE_URL is set. No <lastmod>: it would make builds date-dependent. */
export const sitemap = () => {
  if (!siteUrl) return null;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths().map((p) => `<url><loc>${esc(absUrl(p))}</loc></url>`).join('\n')}
</urlset>
`;
};
