// ============================================================
// Script globale: animazioni GSAP + interazioni del sito
// File statico in public/ e caricato con <script src="/main.js" is:inline>
// dopo gsap.min.js e ScrollTrigger.min.js (in public/lib/).
// ============================================================

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  // ------------------------------------------------------------
  // 1) Micro-interazioni sullo sfondo: spotlight radiale + cursore
  // ------------------------------------------------------------
  function initMouseInteractions() {
    if (!finePointer) return;
    const spotlight = document.getElementById('spotlight');
    if (spotlight) {
      gsap.set(spotlight, { xPercent: -50, yPercent: -50, opacity: 1 });
      const sx = gsap.quickTo(spotlight, 'x', { duration: 1.0, ease: 'power3.out' });
      const sy = gsap.quickTo(spotlight, 'y', { duration: 1.0, ease: 'power3.out' });
      window.addEventListener(
        'mousemove',
        (e) => {
          sx(e.clientX);
          sy(e.clientY);
        },
        { passive: true },
      );
    }
  }

  // ------------------------------------------------------------
  // 1b) Parallasse leggero al mouse sugli elementi [data-depth]
  //     (es. la foto dell'hero)
  // ------------------------------------------------------------
  function initParallax() {
    if (!finePointer) return;
    const els = Array.from(document.querySelectorAll('[data-depth]'));
    if (!els.length) return;
    const movers = els.map((el) => {
      const depth = parseFloat(el.dataset.depth) || 1;
      return {
        depth,
        qx: gsap.quickTo(el, 'x', { duration: 1.0, ease: 'power3.out' }),
        qy: gsap.quickTo(el, 'y', { duration: 1.0, ease: 'power3.out' }),
      };
    });
    window.addEventListener(
      'mousemove',
      (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        movers.forEach((m) => {
          m.qx(-nx * m.depth * 34);
          m.qy(ny * m.depth * 22);
        });
      },
      { passive: true },
    );
  }

  // ------------------------------------------------------------
  // 2) Reveal pulito e standard: fade + leggera risalita
  // ------------------------------------------------------------
  function initReveals() {
    const dirMap = {
      up: { y: 26 },
      down: { y: -28 },
      left: { x: -24 },
      right: { x: 24 },
    };
    // Asimmetria calibrata: veloce per utilità, medio per default,
    // lento per i momenti "di densità" (feature card, chiusura).
    const rateMap = {
      fast: 0.5,
      normal: 0.72,
      slow: 1.05,
    };
    const targets = gsap.utils.toArray('.reveal, .mask-line, #hero-title');
    targets.forEach((el) => {
      // Cap sui delay: niente elementi che attendono troppo a lungo
      const delay = Math.min((parseFloat(el.dataset.revealDelay) || 0) / 1000, 0.3);
      const duration = rateMap[el.dataset.revealRate] || rateMap.normal;
      const from = dirMap[el.dataset.revealDir] || dirMap.up;
      gsap.fromTo(
        el,
        Object.assign({ autoAlpha: 0 }, from),
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration,
          delay,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        },
      );
    });
  }

  // ------------------------------------------------------------
  // 3) Hero: giá incluso nel reveal pulito standard (nessuna split)
  // ------------------------------------------------------------

  // ------------------------------------------------------------
  // 4) Immagini: zoom-out interno agganciato allo scroll
  // ------------------------------------------------------------
  function initImageZoom() {
    gsap.utils.toArray('[data-image-zoom]').forEach((img) => {
      const wrap = img.closest('.img-zoom-wrap') || img;
      gsap.fromTo(
        img,
        { scale: 1.18 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    });
  }

  // ------------------------------------------------------------
  // Avvio
  // ------------------------------------------------------------
  if (hasGsap && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    initMouseInteractions();
    initParallax();
    initReveals();
    initImageZoom();
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }
})();

// ============================================================
// UI: menu mobile, scroll progress, scroll-spy, tema, lingua
// ============================================================
(function () {
  'use strict';

  // --- Scroll-spy: evidenzia nella navbar i link #storia e #contatti ---
  const ids = ['storia', 'contatti'];
  const links = {};
  for (const id of ids) {
    links[id] = Array.from(document.querySelectorAll(`#site-nav a[href$="#${id}"]`));
  }
  const setActive = (id, on) => {
    for (const el of links[id] || []) el.classList.toggle('nav-spy-active', on);
  };
  if ('IntersectionObserver' in window && document.getElementById('storia')) {
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target.id);
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id, true);
        for (const id of ids) if (!visible.includes(id)) setActive(id, false);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    }
  }
  for (const id of ids) if (!document.getElementById(id)) setActive(id, false);

  // --- Menu mobile ---
  const menuToggle = document.querySelector('#menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');
  const closeMenu = () => {
    if (mobileMenu) mobileMenu.classList.add('hidden');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('overflow-hidden');
  };
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      if (mobileMenu) mobileMenu.classList.toggle('hidden', isOpen);
      document.body.classList.toggle('overflow-hidden', !isOpen);
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  }

  // --- Barra di avanzamento scroll + stato navbar ---
  const scrollProgress = document.querySelector('#scroll-progress');
  const siteNav = document.querySelector('#site-nav');
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const progress = max > 0 ? doc.scrollTop / max : 0;
    if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress})`;
    if (siteNav) siteNav.classList.toggle('nav-scrolled', doc.scrollTop > 16);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Toggle tema (light/dark) ---
  const applyTheme = (theme) => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('mdc-theme', theme);
    } catch (e) {
      // storage non disponibile
    }
  };
  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    });
  });

  // --- Toggle lingua: salva la preferenza, poi la navigazione fa il resto ---
  document.querySelectorAll('[data-lang-set]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        localStorage.setItem('mdc-lang', link.getAttribute('data-lang-set'));
      } catch (e) {
        // storage non disponibile
      }
    });
  });
})();

