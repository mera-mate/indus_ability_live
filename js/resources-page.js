/* eslint-disable no-unused-vars */
function initResourcesPage() {
  const grid = document.getElementById('resource-grid');
  const filters = document.getElementById('resource-filters');
  const searchInput = document.getElementById('resource-search');
  const countEl = document.getElementById('resource-count');
  const emptyEl = document.getElementById('resource-empty');
  if (!grid || !filters || typeof RESOURCE_ARTICLES === 'undefined') return;

  const heroCount = document.querySelector('.resources-hero__stat strong');
  if (heroCount) heroCount.textContent = `${RESOURCE_ARTICLES.length}+`;

  let activeCat = 'All';
  let query = '';

  const categoryLabel = (cat) => cat.toUpperCase();

  const matches = () => RESOURCE_ARTICLES.filter((a) => {
    const catOk = activeCat === 'All' || a.category === activeCat;
    const q = query.trim().toLowerCase();
    const searchOk = !q || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q);
    return catOk && searchOk;
  });

  const renderCard = (a, i) => `
    <article class="resource-card reveal group" data-article-cat="${a.category}" data-delay="${(i % 6) * 40}">
      <a href="${a.href}" class="resource-card__link">
        <div class="resource-card__media">
          <img src="${a.image}" alt="" loading="lazy" width="640" height="400" class="resource-card__img" />
          <span class="resource-card__cat">${categoryLabel(a.category)}</span>
        </div>
        <div class="resource-card__body">
          <h3 class="resource-card__title">${a.title}</h3>
          <p class="resource-card__excerpt">${a.excerpt}</p>
          <div class="resource-card__meta">
            <time datetime="${a.date}">${a.date}</time>
            <span aria-hidden="true">·</span>
            <span>${a.readTime} read</span>
          </div>
          <span class="resource-card__cta">Read article <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </article>`;

  const renderFilters = () => {
    filters.innerHTML = RESOURCE_CATEGORIES.map((cat) => `
      <button type="button" data-filter-cat="${cat}" class="resource-filter-btn${cat === activeCat ? ' resource-filter-btn--active' : ''}" aria-pressed="${cat === activeCat}">
        ${cat}
      </button>`).join('');
    filters.querySelectorAll('[data-filter-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.filterCat;
        renderFilters();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const list = matches();
    grid.innerHTML = list.map(renderCard).join('');
    if (countEl) {
      countEl.textContent = list.length === RESOURCE_ARTICLES.length
        ? `Showing all ${list.length} articles`
        : `Showing ${list.length} of ${RESOURCE_ARTICLES.length} articles`;
    }
    if (emptyEl) emptyEl.classList.toggle('hidden', list.length > 0);
    grid.classList.toggle('hidden', list.length === 0);
    if (typeof initReveal === 'function') initReveal();
  };

  renderFilters();
  renderGrid();

  if (searchInput) {
    let timer;
    searchInput.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        query = searchInput.value;
        renderGrid();
      }, 180);
    });
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        query = '';
        renderGrid();
      }
    });
  }
}
