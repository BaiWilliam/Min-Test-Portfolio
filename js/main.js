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
