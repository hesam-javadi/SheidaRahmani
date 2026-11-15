// Demo 2 — "Index". Editorial and typographic: warm paper, hairlines, a 12-column grid,
// and the works presented as a large type index with an image that follows the cursor.
import { site, projects } from './content.mjs';
import { esc, arrow, arrowUpRight, picture, head, foot, switcher, contactForm, nextProject, paras, pageTitle } from './shared.mjs';

const header = () => `<header class="top">
<a class="top-name" href="./">${site.name}</a>
<span class="top-role">${site.role}</span>
<nav aria-label="Primary"><a href="./#works">Works</a><a href="./#about">About</a><a href="#contact">Contact</a></nav>
</header>`;

const contact = () => `<section id="contact" class="contact">
<div class="label" data-reveal>Contact</div>
<div class="contact-body">
<h2 data-reveal>Let’s get in touch</h2>
<a class="mail" href="mailto:${site.email}" data-reveal>${site.email} ${arrowUpRight()}</a>
<div class="contact-grid">
<p class="contact-sub" data-reveal>Have a project in mind, or just want to say hello? I’d love to hear from you.</p>
<div data-reveal>${contactForm()}</div>
</div>
</div>
</section>
<footer class="foot">
<span>© ${site.year} ${site.name}</span>
<span class="foot-links"><a class="link" href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="link" href="${site.instagram}" target="_blank" rel="noopener">Instagram</a></span>
<a class="link" href="#main">Back to top</a>
</footer>`;

export const home = () => `${head({ title: pageTitle(), description: site.tagline, demo: 'd2', themeColor: '#f4f2ee' })}
${header()}
${switcher(2)}
<main id="main">

<section class="hero">
<h1><span class="mute">${site.name} —</span> ${esc(site.tagline)}</h1>
<dl class="facts">
<div><dt>Experience</dt><dd>4+ years</dd></div>
<div><dt>Industries</dt><dd>Aviation, legal-tech, e-commerce</dd></div>
<div><dt>Focus</dt><dd>UX, UI and mobile app design</dd></div>
<div><dt>Status</dt><dd class="status"><i></i>${site.status}</dd></div>
</dl>
</section>

<section id="works" class="works">
<div class="section-head" data-reveal><h2>Selected works</h2><span>(0${projects.length})</span></div>
<ol class="index" data-index>
${projects
  .map(
    (p, i) => `<li data-reveal><a class="row" href="${p.slug}.html" data-row>
<span class="num">0${i + 1}</span>
<span class="thumb">${picture(p.cover, { small: p.coverSm, sizes: '100vw' })}</span>
<span class="title">${esc(p.title)}</span>
<span class="what">${esc(p.summary)}<br><span class="mute">${p.services.join(', ')}</span></span>
<span class="year">${p.year} ${arrow()}</span>
</a></li>`
  )
  .join('\n')}
<li data-reveal><a class="row row-cta" href="#contact" data-row>
<span class="num">0${projects.length + 1}</span>
<span class="title">Your project…</span>
<span class="what">Have something in mind?<br><span class="mute">Let’s talk</span></span>
<span class="year">${site.year} ${arrow()}</span>
</a></li>
</ol>
<div class="preview" data-preview aria-hidden="true">
${projects.map((p) => `<img src="${p.coverSm.src}" width="${p.coverSm.w}" height="${p.coverSm.h}" alt="" loading="lazy" decoding="async">`).join('\n')}
<div class="preview-cta">Your project…</div>
</div>
</section>

<section id="about" class="about">
<div class="label" data-reveal>About</div>
<figure class="portrait" data-reveal>${picture(site.portrait, { sizes: '(min-width: 800px) 25vw, 60vw' })}</figure>
<div class="about-text" data-reveal>
${paras(site.about)}
</div>
</section>

<section class="block">
<div class="label" data-reveal>Services</div>
<ul class="services" data-reveal>
${site.services.map((s) => `<li>${esc(s)}</li>`).join('')}
</ul>
</section>

<section class="block">
<div class="label" data-reveal>Experience</div>
<ol class="exp" data-reveal>
${site.experience.map((e) => `<li><span>${e.role}</span><span>${e.company}</span><span class="when">${e.when}</span></li>`).join('\n')}
</ol>
</section>

${contact()}
</main>
${foot()}`;

export const work = (p) => {
  const next = nextProject(p);
  const n = projects.indexOf(p) + 1;
  const figure = (i) =>
    `<figure class="shot" data-reveal>${picture(p.images[i])}<figcaption><span>Fig. 0${i + 1}</span>${esc(p.images[i].alt)}</figcaption></figure>`;
  const block = (label, body) => `<section class="block"><h2 class="label" data-reveal>${label}</h2><div class="prose" data-reveal>${body}</div></section>`;
  return `${head({ title: pageTitle(p), description: p.summary, demo: 'd2', themeColor: '#f4f2ee' })}
${header()}
${switcher(2)}
<main id="main">

<section class="case-head">
<p class="crumb"><a class="link" href="./#works">Works</a> / 0${n}</p>
<h1>${esc(p.title)}</h1>
<dl class="facts">
<div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
<div><dt>Year</dt><dd>${p.year}</dd></div>
<div><dt>Field</dt><dd>${p.field}</dd></div>
<div><dt>Services</dt><dd>${p.services.join(', ')}</dd></div>
</dl>
</section>

<figure class="shot cover">${picture(p.cover, { eager: true })}</figure>

<section class="case-intro">
<h2 data-reveal>${esc(p.headline)}</h2>
<div class="cols" data-reveal>${paras(p.intro)}</div>
</section>

${block('The Challenge', paras(p.challenge))}
${figure(0)}
${block('Design Approach', paras(p.approach))}
${figure(1)}
${block('Key Solutions', `<ol class="numbered">${p.solutions.map((s, i) => `<li><span>0${i + 1}</span>${esc(s)}</li>`).join('')}</ol>`)}
${figure(2)}
${block(
  'Key Features &amp; Product Highlights',
  `<dl class="features">${p.features.map((f) => `<div><dt>${esc(f.t)}</dt><dd>${esc(f.d)}</dd></div>`).join('')}</dl>`
)}
${figure(3)}
${figure(4)}
${block('Reflection', paras(p.reflection))}

<a class="next" href="${next.slug}.html" data-reveal>
<span class="label">Next project</span>
<span class="next-title">${esc(next.title)} ${arrowUpRight()}</span>
</a>

${contact()}
</main>
${foot()}`;
};
