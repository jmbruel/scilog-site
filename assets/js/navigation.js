(function () {
  const nav = document.getElementById('hero-nav');
  const toggle = document.getElementById('mobile-menu-toggle');
  const list = document.getElementById('main-nav-list');
  if (!nav || !toggle || !list) return;

  const compact = window.matchMedia('(max-width: 1024px)');
  const arrows = [...nav.querySelectorAll('.dropdown-toggle-arrow')];
  const background = document.querySelectorAll('.site-container > header, .site-container > main, .site-container > footer');

  function setSubmenu(arrow, open) {
    arrow.setAttribute('aria-expanded', String(open));
    arrow.closest('.dropdown').classList.toggle('open', open);
  }

  function closeMenu(restoreFocus = false) {
    nav.classList.remove('menu-open');
    document.body.classList.remove('mobile-nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰ Menu';
    background.forEach(element => { element.inert = false; });
    arrows.forEach(arrow => setSubmenu(arrow, false));
    if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => {
    if (nav.classList.contains('menu-open')) {
      closeMenu(true);
      return;
    }
    nav.classList.add('menu-open');
    document.body.classList.add('mobile-nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.textContent = '✕ Fermer';
    background.forEach(element => { element.inert = true; });
    list.scrollTop = 0;
    list.querySelector('a').focus();
  });

  arrows.forEach(arrow => {
    arrow.addEventListener('click', () => {
      const open = arrow.getAttribute('aria-expanded') !== 'true';
      arrows.forEach(other => setSubmenu(other, other === arrow && open));
    });
  });

  nav.addEventListener('keydown', event => {
    if (!compact.matches || !nav.classList.contains('menu-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
    } else if (event.key === 'Tab') {
      const controls = [...nav.querySelectorAll('a, button')].filter(element => element.getClientRects().length);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMenu());
  });
  // Les variations de hauteur des barres du navigateur mobile ne ferment pas le menu.
  compact.addEventListener('change', () => closeMenu());

  const archives = document.querySelector('.archive-panel');
  if (archives) {
    const updateArchives = () => { archives.open = !compact.matches; };
    updateArchives();
    compact.addEventListener('change', updateArchives);
  }

  const banner = document.getElementById('hero-banner-image');
  if (banner) banner.src = '/banner_' + (1 + Math.floor(Math.random() * 10)) + '.jpg';
})();
