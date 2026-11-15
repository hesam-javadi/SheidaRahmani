// Demo 1 — "Tiles". The closest to the current site: rounded tiles on an 8px grid,
// a black hero with the name set as large as the screen allows, a floating nav pill.
import { site, projects } from './content.mjs';
import { esc, arrow, arrowUpRight, picture, head, foot, switcher, contactForm, nextProject, paras, pageTitle } from './shared.mjs';

const nav = () => `<nav class="nav" aria-label="Primary">
<a href="./">Home</a><a href="./#works">Works</a><a href="./#about">About</a><a href="#contact">Contact</a>
</nav>`;

const pills = (items) => `<ul class="pills">${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;

const contact = () => `<section id="contact" class="tile contact">
<div class="contact-main">
<div class="contact-info" data-reveal>
<h2>Let’s get in touch</h2>
<p class="contact-sub">Have a project in mind, or just want to say hello? I’d love to hear from you.</p>
<dl>
<div><dt>Email</dt><dd><a class="link" href="mailto:${site.email}">${site.email}</a></dd></div>
<div><dt>Channels</dt><dd><a class="link" href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a></dd><dd><a class="link" href="${site.instagram}" target="_blank" rel="noopener">Instagram</a></dd></div>
</dl>
</div>
<div data-reveal style="--d:.1s">${contactForm()}</div>
</div>
<footer class="contact-foot"><span>© ${site.year} ${site.name}</span><a class="link" href="#main">Back to top</a></footer>
</section>`;

export const home = () => `${head({ title: pageTitle(), description: site.tagline, demo: 'd1', themeColor: '#000000' })}
${nav()}
${switcher(1)}
<main id="main" class="page">

<section class="tile hero">
<div class="beam" aria-hidden="true"></div>
<div class="hero-top">
<p>${site.role}<br><span>${esc(site.blurb)}</span></p>
<p class="status"><i></i>${site.status}</p>
</div>
<h1 class="hero-name"><span>Sheida</span> <span>Rahmani</span></h1>
</section>

<section id="works" class="grid-2" aria-label="Selected works">
${projects
  .map(
    (p, i) => `<a class="tile work" href="${p.slug}.html" data-reveal style="--d:${(i % 2) * 0.08}s">
${picture(p.cover, { small: p.coverSm, sizes: '(min-width: 760px) 50vw, 100vw', eager: i < 2 })}
<div class="work-meta"><span>0${i + 1}</span><span>${p.field} — ${p.year}</span></div>
<div class="work-cap">
<div><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p></div>
${pills(p.services)}
</div>
</a>`
  )
  .join('\n')}
<a class="tile work work-cta" href="#contact" data-reveal style="--d:.08s">
<div class="work-meta"><span>0${projects.length + 1}</span><span>${site.year}</span></div>
<div class="cta-body"><h2>Your project…</h2><p>Have something in mind? Let’s talk ${arrow()}</p></div>
</a>
</section>

<section id="about" class="grid-2 about">
<div class="about-text">
<h2 class="h" data-reveal>About me</h2>
<div class="lead" data-reveal>
${paras(site.about)}
</div>
<ul class="stats" data-reveal>
${site.stats.map((s) => `<li><strong>${s.n}</strong><span>${s.l}</span></li>`).join('')}
</ul>
<h2 class="h" data-reveal>Services</h2>
<div data-reveal>${pills(site.services)}</div>
</div>
<figure class="tile portrait" data-reveal>${picture(site.portrait, { sizes: '(min-width: 760px) 50vw, 100vw' })}</figure>
</section>

<section class="exp" aria-labelledby="exp-h">
<h2 class="h" id="exp-h" data-reveal>Experience</h2>
<ol data-reveal>
${site.experience.map((e) => `<li><span class="when">${e.when}</span><span>${e.role}</span><span class="co">${e.company}</span></li>`).join('\n')}
</ol>
</section>

${contact()}
</main>
${foot()}`;

export const work = (p) => {
  const next = nextProject(p);
  const figure = (i) => `<figure class="tile shot" data-reveal>${picture(p.images[i])}</figure>`;
  const row = (label, body) => `<section class="row"><h2 class="row-label" data-reveal>${label}</h2><div class="row-body" data-reveal>${body}</div></section>`;
  return `${head({ title: pageTitle(p), description: p.summary, demo: 'd1', themeColor: '#000000' })}
${nav()}
${switcher(1)}
<main id="main" class="page">

<section class="tile case-hero">
${picture(p.cover, { eager: true })}
<div class="case-hero-cap">
<h1>${esc(p.title)}</h1>
${pills(p.services)}
</div>
</section>

<section class="intro">
<dl class="meta" data-reveal>
<div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
<div><dt>Year</dt><dd>${p.year}</dd></div>
<div><dt>Services</dt>${p.services.map((s) => `<dd>${s}</dd>`).join('')}</div>
</dl>
<div class="intro-body">
<h2 data-reveal>${esc(p.headline)}</h2>
<div class="lead" data-reveal>${paras(p.intro)}</div>
</div>
</section>

${row('The Challenge', paras(p.challenge))}
${figure(0)}
${row('Design Approach', paras(p.approach))}
${figure(1)}
${row('Key Solutions', `<ol class="solutions">${p.solutions.map((s, i) => `<li><span>0${i + 1}</span>${esc(s)}</li>`).join('')}</ol>`)}
${figure(2)}
<section class="features" aria-labelledby="feat-h">
<h2 class="row-label" id="feat-h" data-reveal>Key Features &amp; Product Highlights</h2>
<ul>
${p.features.map((f, i) => `<li class="tile" data-reveal style="--d:${(i % 3) * 0.06}s"><h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></li>`).join('\n')}
</ul>
</section>
${figure(3)}
${figure(4)}
${row('Reflection', paras(p.reflection))}

<a class="tile next" href="${next.slug}.html" data-reveal>
${picture(next.cover)}
<div class="next-cap"><span>Next project</span><h2>${esc(next.title)} ${arrowUpRight()}</h2></div>
</a>

${contact()}
</main>
${foot()}`;
};
