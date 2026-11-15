// Demo 3 — "Gallery". Dark and image-led: full-bleed project cards that stack as you
// scroll, a centred reading column for case studies, and a floating dock for navigation.
import { site, projects } from './content.mjs';
import { esc, arrow, arrowUpRight, picture, head, foot, switcher, contactForm, nextProject, paras, pageTitle } from './shared.mjs';

const chrome = (n) => `<header class="top">
<a href="./">${site.name}</a>
<span class="top-role">${site.role}</span>
<span class="status"><i></i>${site.status}</span>
</header>
<nav class="dock" aria-label="Primary">
<a href="./">Home</a><a href="./#works">Works</a><a href="./#about">About</a><a class="dock-cta" href="#contact">Contact</a>
</nav>
${switcher(n)}`;

const pills = (items) => `<ul class="pills">${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;

const contact = () => `<section id="contact" class="contact">
<p class="eyebrow" data-reveal>Contact</p>
<h2 data-reveal>Let’s get in touch</h2>
<p class="contact-sub" data-reveal>Have a project in mind, or just want to say hello? I’d love to hear from you.</p>
<a class="mail" href="mailto:${site.email}" data-reveal>${site.email} ${arrowUpRight()}</a>
<div class="panel" data-reveal>${contactForm()}</div>
</section>
<footer class="foot">
<span>© ${site.year} ${site.name}</span>
<span class="foot-links"><a class="link" href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="link" href="${site.instagram}" target="_blank" rel="noopener">Instagram</a></span>
</footer>`;

export const home = () => `${head({ title: pageTitle(), description: site.tagline, demo: 'd3', themeColor: '#0a0a0a' })}
${chrome(3)}
<main id="main">

<section class="hero">
<p class="eyebrow">Portfolio ${site.year}</p>
<h1>${esc(site.tagline.replace('UI/UX designer turning', 'Turning'))}</h1>
<p class="hero-sub">${site.role} — ${esc(site.blurb)}</p>
<a class="scroll" href="#works">Selected works <span>(0${projects.length})</span></a>
</section>

<section id="works" class="stack" aria-label="Selected works">
${projects
  .map(
    (p, i) => `<a class="card" href="${p.slug}.html" style="--i:${i}">
${picture(p.cover, { small: p.coverSm, sizes: '100vw', eager: i === 0 })}
<div class="card-top"><span>0${i + 1} / 0${projects.length}</span><span>${p.field} — ${p.year}</span></div>
<div class="card-cap">
<div><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p></div>
<div class="card-side">${pills(p.services)}<span class="go">${arrowUpRight()}</span></div>
</div>
</a>`
  )
  .join('\n')}
<a class="card card-cta" href="#contact" style="--i:${projects.length}">
<div class="card-top"><span>Next</span><span>${site.year}</span></div>
<div class="cta-body"><h2>Your project…</h2><p>Have something in mind? Let’s talk ${arrow()}</p></div>
</a>
</section>

<section id="about" class="about">
<div class="about-side">
<p class="eyebrow" data-reveal>About me</p>
<figure class="portrait" data-reveal>${picture(site.portrait, { sizes: '(min-width: 860px) 33vw, 100vw' })}</figure>
</div>
<div class="about-main">
<div class="lead" data-reveal>
${paras(site.about)}
</div>
<ul class="stats" data-reveal>
${site.stats.map((s) => `<li><strong>${s.n}</strong><span>${s.l}</span></li>`).join('')}
</ul>
<div class="sub" data-reveal>
<h2 class="eyebrow">Services</h2>
${pills(site.services)}
</div>
<div class="sub" data-reveal>
<h2 class="eyebrow">Experience</h2>
<ol class="exp">
${site.experience.map((e) => `<li><span>${e.role}</span><span>${e.company}</span><span class="when">${e.when}</span></li>`).join('\n')}
</ol>
</div>
</div>
</section>

${contact()}
</main>
${foot()}`;

export const work = (p) => {
  const next = nextProject(p);
  const figure = (i) => `<figure class="shot" data-reveal>${picture(p.images[i])}</figure>`;
  const col = (label, body) => `<section class="col"><h2 class="eyebrow" data-reveal>${label}</h2><div class="prose" data-reveal>${body}</div></section>`;
  return `${head({ title: pageTitle(p), description: p.summary, demo: 'd3', themeColor: '#0a0a0a' })}
${chrome(3)}
<main id="main">

<section class="case-hero">
${picture(p.cover, { eager: true })}
<div class="case-hero-body">
<p class="eyebrow">${p.field} — ${p.year}</p>
<h1>${esc(p.title)}</h1>
${pills(p.services)}
</div>
</section>

<section class="case-intro">
<h2 data-reveal>${esc(p.headline)}</h2>
<dl class="meta" data-reveal>
<div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
<div><dt>Year</dt><dd>${p.year}</dd></div>
<div><dt>Services</dt><dd>${p.services.join(', ')}</dd></div>
</dl>
<div class="prose" data-reveal>${paras(p.intro)}</div>
</section>

${col('The Challenge', paras(p.challenge))}
${figure(0)}
${col('Design Approach', paras(p.approach))}
${figure(1)}
${col('Key Solutions', `<ol class="solutions">${p.solutions.map((s, i) => `<li><span>0${i + 1}</span>${esc(s)}</li>`).join('')}</ol>`)}
${figure(2)}
<section class="features" aria-labelledby="feat-h">
<h2 class="eyebrow" id="feat-h" data-reveal>Key Features &amp; Product Highlights</h2>
<ul>
${p.features.map((f, i) => `<li data-reveal style="--d:${(i % 3) * 0.06}s"><span>0${i + 1}</span><h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></li>`).join('\n')}
</ul>
</section>
${figure(3)}
${figure(4)}
${col('Reflection', paras(p.reflection))}

<a class="next" href="${next.slug}.html" data-reveal>
${picture(next.cover)}
<div class="next-body"><p class="eyebrow">Next project</p><h2>${esc(next.title)}</h2><span class="go">${arrowUpRight()}</span></div>
</a>

${contact()}
</main>
${foot()}`;
};
