(() => {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  if (nav && toggle) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (nav.contains(target)) return;
      nav.classList.remove('open');
      nav.querySelectorAll('[data-nav-dd].open').forEach((dd) => dd.classList.remove('open'));
    });
  }

  document.querySelectorAll('[data-nav-dd]').forEach((dd) => {
    const trigger = dd.querySelector('[data-nav-dd-trigger]');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      const isMobileNav = nav?.classList.contains('open');
      if (!isMobileNav) return;
      e.preventDefault();
      dd.classList.toggle('open');
      trigger.setAttribute('aria-expanded', dd.classList.contains('open') ? 'true' : 'false');
    });
  });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  document.querySelectorAll('[data-faq-item]').forEach((item) => {
    const button = item.querySelector('[data-faq-toggle]');
    if (!button) return;
    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('[data-faq-item].open').forEach((openItem) => {
        openItem.classList.remove('open');
      });
      if (!isOpen) item.classList.add('open');
    });
  });

  const page = document.body?.getAttribute('data-page') ?? '';
  if (page) {
    document.querySelectorAll('[data-nav-link]').forEach((link) => {
      const value = link.getAttribute('data-nav-link');
      if (value === page) link.classList.add('active');
    });
  }

  const subpage = document.body?.getAttribute('data-subpage') ?? '';
  if (subpage) {
    document.querySelectorAll('[data-side-link]').forEach((link) => {
      const value = link.getAttribute('data-side-link');
      if (value === subpage) link.classList.add('active');
    });
  }
})();
