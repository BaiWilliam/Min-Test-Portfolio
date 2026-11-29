// Mobilmeny (steg 3) och case-hover (steg 8).

(function mobileMenu() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const toggle = nav.querySelector('.nav__toggle');
  const links = nav.querySelectorAll('.nav__link');
  const desktop = window.matchMedia('(min-width: 48em)');

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('is-open'));
  });

  // Stäng när man väljer en länk.
  links.forEach((link) => link.addEventListener('click', () => setOpen(false)));

  // Stäng med Escape och lämna fokus på knappen.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Nollställ om fönstret blir desktop-brett.
  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
})();

(function caseHover() {
  const rows = document.querySelectorAll('.case__row--has-media');
  if (!rows.length) return;

  const desktop = window.matchMedia('(min-width: 48em)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function mediaFor(row) {
    return document.querySelector(`.case-media[data-project="${row.dataset.project}"]`);
  }

  function show(row) {
    const media = mediaFor(row);
    if (!media || !desktop.matches) return;
    media.classList.add('is-active');
    media.querySelectorAll('video').forEach((video) => {
      if (reducedMotion.matches) {
        // Ingen rörelse: ladda bara första bildrutan.
        if (video.preload === 'none') video.preload = 'auto';
      } else {
        video.play().catch(() => {});
      }
    });
  }

  function hide(row) {
    const media = mediaFor(row);
    if (!media) return;
    media.classList.remove('is-active');
    media.querySelectorAll('video').forEach((video) => video.pause());
  }

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => show(row));
    row.addEventListener('mouseleave', () => hide(row));
    row.addEventListener('focus', () => show(row));
    row.addEventListener('blur', () => hide(row));
  });

  // Raderna är fokuserbara bara när bilderna kan visas (desktop).
  function syncFocusable() {
    rows.forEach((row) => {
      if (desktop.matches) {
        row.tabIndex = 0;
      } else {
        row.removeAttribute('tabindex');
        hide(row);
      }
    });
  }

  syncFocusable();
  desktop.addEventListener('change', syncFocusable);
})();
