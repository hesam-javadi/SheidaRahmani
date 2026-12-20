// Shared behaviour for the demos. Everything here is progressive enhancement.
(() => {
  const root = document.documentElement;
  // Read live, so turning on "reduce motion" mid-visit takes effect without a reload.
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => motion.matches;

  // Reveal on scroll.
  const reveals = document.querySelectorAll('[data-reveal]');
  const showAll = () => reveals.forEach((el) => el.classList.add('in'));
  let io = null;
  if ('IntersectionObserver' in window && !reduced()) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    showAll();
  }
  motion.addEventListener?.('change', () => {
    if (!reduced()) return;
    io?.disconnect();
    showAll();
  });

  // Lets the header react once the page has moved.
  const onScroll = () => root.toggleAttribute('data-scrolled', window.scrollY > 12);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // Contact form: hand the message to the visitor's own mail app.
  document.querySelectorAll('form[data-contact]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const to = form.getAttribute('action').replace(/^mailto:/, '');
      const subject = `Portfolio enquiry from ${d.get('name')}`;
      const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
      location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const note = form.querySelector('.form-note');
      if (note) note.textContent = `Opening your email app. If nothing happens, write to ${to}.`;
    });
  });

  // Demo 2: image preview that follows the cursor over the works index.
  const list = document.querySelector('[data-index]');
  const preview = document.querySelector('[data-preview]');
  if (list && preview && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const imgs = [...preview.children];
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, live = false;
    const tick = () => {
      x += (tx - x) * (reduced() ? 1 : 0.14);
      y += (ty - y) * (reduced() ? 1 : 0.14);
      preview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = live || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const place = (e) => {
      const w = preview.offsetWidth, h = preview.offsetHeight;
      tx = Math.min(Math.max(e.clientX + 28, 12), innerWidth - w - 12);
      ty = Math.min(Math.max(e.clientY - h / 2, 12), innerHeight - h - 12);
    };
    list.querySelectorAll('[data-row]').forEach((row, i) => {
      row.addEventListener('pointerenter', (e) => {
        imgs.forEach((im, j) => im.classList.toggle('on', i === j));
        place(e);
        if (!live) { x = tx; y = ty; }
        live = true;
        preview.classList.add('on');
        if (!raf) raf = requestAnimationFrame(tick);
      });
    });
    list.addEventListener('pointermove', place);
    list.addEventListener('pointerleave', () => {
      live = false;
      preview.classList.remove('on');
    });
  }
})();
