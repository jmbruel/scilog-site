(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'scilog-theme';
  let preference;

  function readPreference() {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch {
      return null;
    }
  }

  function applyTheme() {
    const theme = preference || (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const button = document.querySelector('#theme-toggle');
    if (button) {
      const label = theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre';
      button.setAttribute('aria-label', label);
      button.title = label;
      button.hidden = false;
    }
  }

  preference = readPreference();
  // Run in the head, before styles and content, to avoid a light flash.
  applyTheme();
  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      preference = readPreference();
      applyTheme();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.querySelector('#theme-toggle')?.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(storageKey, preference); } catch { /* Keep the choice for this page. */ }
      applyTheme();
    });
  });
})();
