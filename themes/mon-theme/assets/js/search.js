(() => {
  const MAX_HITS = 10;
  const input = document.querySelector('#s');
  const form = document.querySelector('#searchform');
  const content = document.querySelector('main .content');
  if (!input || !form || !content) return;

  // Keep the original nodes and their event listeners when displaying results.
  const original = document.createElement('div');
  original.className = 'search-original';
  original.append(...content.childNodes);
  const results = document.createElement('section');
  results.className = 'search-results';
  results.setAttribute('aria-labelledby', 'search-heading');
  results.hidden = true;
  content.append(original, results);

  let indexPromise;
  let request = 0;
  let shown = MAX_HITS;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function setQuery(query) {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set('query', query);
    else url.searchParams.delete('query');
    window.history.replaceState({}, '', url);
  }

  function reset(focus = false) {
    request++;
    input.value = '';
    setQuery('');
    original.hidden = false;
    results.hidden = true;
    results.replaceChildren();
    if (focus) input.focus();
  }

  function showPanel(query) {
    original.hidden = true;
    results.hidden = false;
    const heading = element('h1', `Résultats pour « ${query} »`);
    heading.id = 'search-heading';
    heading.tabIndex = -1;
    const back = element('button', 'Revenir à la page', 'search-back');
    back.type = 'button';
    back.addEventListener('click', () => reset(true));
    const status = element('p');
    status.setAttribute('role', 'status');
    results.replaceChildren(heading, back, status);
    return { heading, status };
  }

  function getIndex() {
    if (!indexPromise) {
      indexPromise = (async () => {
        const response = await fetch(new URL('index.json', window.BASE_URL || window.location.origin + '/'));
        if (!response.ok) throw new Error('Index unavailable');
        const pages = await response.json();
        return new Fuse(pages, {
          keys: [
            { name: 'title', weight: 0.8 },
            { name: 'description', weight: 0.5 },
            { name: 'content', weight: 0.3 }
          ],
          ignoreLocation: true,
          minMatchCharLength: 2,
          threshold: 0.2
        });
      })().catch(error => {
        indexPromise = undefined;
        throw error;
      });
    }
    return indexPromise;
  }

  function resultCard(item) {
    const article = element('article', '', 'search-result');
    const heading = element('h2');
    const link = element('a', item.title);
    link.href = new URL(item.url, window.location.origin).href;
    heading.append(link);
    article.append(heading);
    if (item.type === 'news' && item.publishedAt) {
      const date = new Date(item.publishedAt);
      if (!Number.isNaN(date.getTime())) {
        const time = element('time', 'Publié le ' + date.toLocaleDateString('fr-FR', {
          day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris'
        }), 'search-date');
        time.dateTime = item.publishedAt;
        article.append(time);
      }
    }
    article.append(element('p', item.description));
    return article;
  }

  async function search(focus = true) {
    const query = input.value.trim();
    if (!query) return reset(focus);
    const currentRequest = ++request;
    shown = MAX_HITS;
    setQuery(query);
    const { heading, status } = showPanel(query);
    if (focus) heading.focus();
    if (query.length < 2) {
      status.textContent = 'Saisissez au moins deux caractères.';
      return;
    }
    status.textContent = 'Recherche en cours…';
    try {
      const index = await getIndex();
      if (currentRequest !== request) return;
      const hits = index.search(query);
      const list = element('div');
      const more = element('button', 'Afficher plus de résultats', 'search-more');
      more.type = 'button';
      function render() {
        const count = Math.min(shown, hits.length);
        status.textContent = hits.length
          ? `${hits.length} résultat${hits.length > 1 ? 's' : ''} — ${count} affiché${count > 1 ? 's' : ''}.`
          : 'Aucun résultat. Essayez un autre mot-clé ou le nom d’un groupe.';
        list.replaceChildren(...hits.slice(0, shown).map(hit => resultCard(hit.item)));
        more.hidden = shown >= hits.length;
      }
      more.addEventListener('click', () => {
        const next = shown;
        shown += MAX_HITS;
        render();
        list.children[next]?.querySelector('a').focus();
      });
      render();
      results.append(list, more);
    } catch {
      if (currentRequest === request) {
        status.textContent = 'La recherche est momentanément indisponible. Veuillez réessayer.';
      }
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    search();
  });
  input.addEventListener('input', () => {
    if (!input.value.trim()) reset();
  });
  input.addEventListener('search', () => {
    if (!input.value.trim()) reset();
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      reset(true);
    }
  });
  const query = new URL(window.location.href).searchParams.get('query');
  if (query) {
    input.value = query;
    search(false);
  }
})();
