// Production script. Progressive enhancement only; budget 5 KB (designer-3 §3.7).
(() => {
  const doc = document;
  const root = doc.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hasIO = 'IntersectionObserver' in window;

  // Header hairline once the page has moved.
  const onScroll = () => root.toggleAttribute('data-scrolled', scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // Reveal below the fold, once. Anything already on screen shows at once (no blank first view).
  const reveals = [...doc.querySelectorAll('[data-reveal]')];
  const show = (el) => el.classList.add('in');
  if (hasIO && !motion.matches) {
    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.style.setProperty('--d', `${Math.min(i++, 4) * 60}ms`); // 60ms stagger per batch
          show(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
    );
    const pending = new Set();
    for (const el of reveals) {
      if (el.getBoundingClientRect().top < innerHeight) show(el);
      else pending.add(el), io.observe(el);
    }
    // Anchor jumps can skip past elements without them ever intersecting: catch those up.
    let raf = 0;
    addEventListener('scroll', () => {
      if (raf || !pending.size) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        for (const el of pending) {
          if (el.classList.contains('in')) pending.delete(el);
          else if (el.getBoundingClientRect().bottom < 0) show(el), io.unobserve(el), pending.delete(el);
        }
      });
    }, { passive: true });
    motion.addEventListener?.('change', () => {
      if (motion.matches) {
        io.disconnect();
        reveals.forEach(show);
      }
    });
  } else {
    reveals.forEach(show);
  }

  // Copy email. The button is hidden in the markup so no-JS visitors never see a dead control.
  const status = doc.querySelector('[data-copy-status]');
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const t = doc.createElement('textarea');
      t.value = text;
      t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;opacity:0';
      doc.body.append(t);
      t.select();
      let ok = false;
      try {
        ok = doc.execCommand('copy');
      } catch {}
      t.remove();
      return ok;
    }
  };
  doc.querySelectorAll('button[data-copy]').forEach((btn) => {
    const label = btn.textContent;
    let timer = 0;
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      const addr = btn.dataset.copy;
      const ok = await copyText(addr);
      const msg = ok ? `Email address copied: ${addr}` : `Copy failed. The address is ${addr}`;
      if (status) {
        status.textContent = '';
        requestAnimationFrame(() => (status.textContent = msg)); // re-announce on repeat clicks
      }
      if (!ok) return;
      btn.textContent = 'Copied';
      btn.setAttribute('data-copied', '');
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.textContent = label;
        btn.removeAttribute('data-copied');
      }, 2000);
    });
  });

  // Print button on /resume/.
  doc.querySelectorAll('button[data-print]').forEach((btn) => {
    btn.hidden = false;
    btn.addEventListener('click', () => print());
  });

  // "You are here": nav on the home page, "On this page" list on case studies.
  const spy = (links) => {
    const map = new Map();
    for (const a of links) {
      const id = decodeURIComponent(new URL(a.href).hash.slice(1));
      const sec = id && new URL(a.href).pathname === location.pathname && doc.getElementById(id);
      if (sec) map.set(sec, a);
    }
    if (!map.size || !hasIO) return;
    const seen = new Set();
    const update = () => {
      let current = null;
      for (const sec of map.keys()) if (seen.has(sec)) { current = sec; break; } // first in document order
      for (const [sec, a] of map) {
        if (sec === current) a.setAttribute('aria-current', 'location');
        else if (a.getAttribute('aria-current') === 'location') a.removeAttribute('aria-current');
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
        update();
      },
      { rootMargin: '-30% 0px -60% 0px' } // a band just above the middle of the screen
    );
    map.forEach((_, sec) => io.observe(sec));
  };
  spy(doc.querySelectorAll('.top-nav a:not([aria-current="page"])'));
  spy(doc.querySelectorAll('.toc-list a'));
})();
