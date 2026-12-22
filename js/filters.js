/**
 * BHARAT DEFENCE ARCHIVE — Equipment Search, Filters & Single-Item Dossier (v2)
 * Works seamlessly across all 39 platforms with clear readable cards.
 */

(function () {
  'use strict';

  if (!window.BDA_DATA || !window.BDA_UI) return;

  const data = window.BDA_DATA;
  const ui = window.BDA_UI;
  const params = new URLSearchParams(window.location.search);

  const dossierWrap = document.getElementById('dossier-view');
  const catalogWrap = document.getElementById('catalog-view');

  const selectedId = params.get('id');
  if (selectedId) {
    const item = data.getById(selectedId);
    if (item && dossierWrap && catalogWrap) {
      catalogWrap.style.display = 'none';
      dossierWrap.style.display = 'block';
      renderDossier(item, dossierWrap);
      document.title = `${item.name} — Bharat Defence Archive`;
      return;
    }
  }

  if (catalogWrap) {
    initCatalog();
  }

  function renderDossier(item, container) {
    const imgClass = ui.needsContain(item.image, item.id) ? 'thumb-contain' : '';

    const specRows = Object.entries(item.specs || {})
      .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
      .join('');

    const capItems = (item.capabilities || []).map((c) => `<li>${c}</li>`).join('');
    const sourceItems = (item.sources || []).map((s) => `<li>${s}</li>`).join('');
    const relatedCards = (item.related || [])
      .map((id) => data.getById(id))
      .filter(Boolean)
      .map((rel) => ui.equipmentCardHTML(rel))
      .join('');

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
        <a class="ui-link" href="equipment.html">← Back to All Equipment</a>
        <a class="ui-link" href="${item.service}.html">More in ${item.serviceLabel} →</a>
      </div>

      <div class="dossier-layout">
        <figure class="dossier-media" style="margin: 0;">
          <picture>
            <source srcset="${ui.assetPath(ui.webpPath(item.image))}" type="image/webp" />
            <img src="${ui.assetPath(item.image)}" alt="${item.name.replace(/"/g, '&quot;')}" class="${imgClass}" decoding="async" />
          </picture>
          <figcaption>${item.serviceLabel} · ${item.category} · Ref: BDA-${item.id.toUpperCase()}</figcaption>
        </figure>

        <div>
          <div class="eyebrow">${item.serviceLabel} / ${item.category}</div>
          <h1 style="margin: 0 0 0.7rem; font-family: var(--font); font-size: clamp(28px, 3.6vw, 44px); font-weight: 500; line-height: 1.12;">
            ${item.name}
          </h1>
          <p style="font-size: 16.5px; color: var(--soft); max-width: 60ch; margin: 0 0 1.4rem;">
            ${item.shortDesc}
          </p>

          <div class="dossier-section">
            <h2>Quick Overview</h2>
            <table class="spec-table">
              <tr><th>Name</th><td>${item.name}</td></tr>
              <tr><th>Country</th><td>${item.origin}</td></tr>
              <tr><th>Maker / Developer</th><td>${item.manufacturer}</td></tr>
              <tr><th>Category</th><td>${item.category}</td></tr>
              <tr><th>Introduced</th><td>${item.yearIntroduced}</td></tr>
              <tr><th>Status</th><td>${item.status}</td></tr>
              <tr><th>Main Role</th><td>${item.role}</td></tr>
            </table>
          </div>

          <div class="dossier-section">
            <h2>Key Features</h2>
            <ul class="clean-list">${capItems}</ul>
          </div>

          <div class="dossier-section">
            <h2>Public Specs</h2>
            <table class="spec-table">${specRows}</table>
          </div>

          <div class="dossier-section">
            <h2>Background &amp; History</h2>
            <p style="font-size: 15.5px; color: var(--soft); margin: 0;">${item.history}</p>
          </div>

          <div class="dossier-section">
            <h2>Sources</h2>
            <ul class="clean-list">${sourceItems}</ul>
          </div>

          <div class="disclaimer-box">
            <strong>Note:</strong> All figures come from publicly available official sources and may vary slightly by model or upgrade version.
          </div>
        </div>
      </div>

      ${relatedCards ? `
        <div class="section-head" style="margin-top: 3.5rem;">
          <h2>Related Equipment</h2>
          <span class="section-sub">Similar or connected platforms</span>
        </div>
        <div class="equip-grid">${relatedCards}</div>
      ` : ''}
    `;
  }

  function initCatalog() {
    const searchEl = document.getElementById('filter-search');
    const serviceEl = document.getElementById('filter-service');
    const catEl = document.getElementById('filter-category');
    const mfgEl = document.getElementById('filter-manufacturer');
    const yearEl = document.getElementById('filter-year');
    const sortEl = document.getElementById('filter-sort');
    const resetEl = document.getElementById('filter-reset');
    const countEl = document.getElementById('filter-count');
    const resultsEl = document.getElementById('equipment-results');

    function populateCategories(serviceVal) {
      const prev = catEl.value;
      const cats = serviceVal && serviceVal !== 'all'
        ? data.SERVICE_CATEGORIES[serviceVal] || data.getCategories(serviceVal)
        : data.getCategories();
      catEl.innerHTML = `<option value="all">All Categories</option>` +
        cats.map((c) => `<option value="${c}">${c}</option>`).join('');
      if (cats.includes(prev)) catEl.value = prev;
    }

    populateCategories('all');
    mfgEl.innerHTML = `<option value="all">All Makers</option>` +
      data.getManufacturers().map((m) => `<option value="${m}">${m}</option>`).join('');
    yearEl.innerHTML = `<option value="all">All Years</option>` +
      data.getYears().map((y) => `<option value="${y}">${y}</option>`).join('');

    if (params.get('service')) {
      serviceEl.value = params.get('service');
      populateCategories(serviceEl.value);
    }
    if (params.get('category')) {
      const cParam = params.get('category');
      if (Array.from(catEl.options).some((o) => o.value === cParam)) {
        catEl.value = cParam;
      }
    }
    if (params.get('q')) {
      searchEl.value = params.get('q');
    }

    function applyFilters() {
      const q = (searchEl.value || '').trim().toLowerCase();
      const s = serviceEl.value;
      const c = catEl.value;
      const m = mfgEl.value;
      const y = yearEl.value;
      const sort = sortEl.value;

      let list = data.EQUIPMENT.filter((item) => {
        if (s !== 'all' && item.service !== s) return false;
        if (c !== 'all' && item.category !== c) return false;
        if (m !== 'all' && item.manufacturer !== m) return false;
        if (y !== 'all' && String(item.yearIntroduced) !== y) return false;
        if (q) {
          const hay = `${item.name} ${item.code} ${item.category} ${item.manufacturer} ${item.origin} ${item.shortDesc}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (sort === 'alpha-asc') list.sort((a, b) => a.name.localeCompare(b.name));
      else if (sort === 'alpha-desc') list.sort((a, b) => b.name.localeCompare(a.name));
      else if (sort === 'year-desc') list.sort((a, b) => b.yearIntroduced - a.yearIntroduced);
      else if (sort === 'year-asc') list.sort((a, b) => a.yearIntroduced - b.yearIntroduced);

      countEl.textContent = `SHOWING ${list.length} OF ${data.EQUIPMENT.length} PLATFORMS`;

      if (list.length === 0) {
        resultsEl.innerHTML = `<div class="empty-state">No matching weapons or vehicles found. Try clearing a filter.</div>`;
      } else {
        resultsEl.innerHTML = list.map((item) => ui.equipmentCardHTML(item)).join('');
      }
    }

    serviceEl.addEventListener('change', () => {
      populateCategories(serviceEl.value);
      applyFilters();
    });
    [searchEl, catEl, mfgEl, yearEl, sortEl].forEach((el) => {
      el.addEventListener(el === searchEl ? 'input' : 'change', applyFilters);
    });
    resetEl.addEventListener('click', () => {
      searchEl.value = '';
      serviceEl.value = 'all';
      populateCategories('all');
      catEl.value = 'all';
      mfgEl.value = 'all';
      yearEl.value = 'all';
      sortEl.value = 'alpha-asc';
      applyFilters();
    });

    applyFilters();
  }
})();
