/**
 * BHARAT DEFENCE ARCHIVE — Equipment Search, Filters & Dedicated Dossier Logic
 * Powers pages/equipment.html with working real-time search, service filter,
 * category filter, manufacturer filter, introduction year filter, alphabetical sort,
 * and URL-driven dedicated equipment dossier detail view (?id=<equipment-id>).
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

  // Catalogue view with live search & filters
  if (catalogWrap) {
    initCatalog();
  }

  function renderDossier(item, container) {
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
      <div style="margin-bottom: 1.4rem;">
        <a class="ui-link" href="equipment.html">← BACK TO ALL EQUIPMENT</a>
      </div>

      <div class="dossier-layout">
        <figure class="dossier-media" style="margin: 0;">
          <img src="${ui.assetPath(item.image)}" alt="${item.name}" />
          <figcaption>${item.serviceLabel} · ${item.category} · Archive Ref: BDA-${item.id.toUpperCase()}</figcaption>
        </figure>

        <div>
          <div class="eyebrow">${item.serviceLabel} / ${item.category}</div>
          <h1 style="margin: 0 0 0.6rem; font-size: clamp(26px, 3.6vw, 44px); font-weight: 400; line-height: 1.1;">
            ${item.name}
          </h1>
          <p style="font-size: 13.5px; color: var(--soft); max-width: 60ch; margin: 0 0 1.4rem;">
            ${item.shortDesc}
          </p>

          <div class="dossier-section">
            <h2>Classification &amp; Overview</h2>
            <table class="spec-table">
              <tr><th>Equipment Name</th><td>${item.name}</td></tr>
              <tr><th>Country of Origin</th><td>${item.origin}</td></tr>
              <tr><th>Manufacturer / Developer</th><td>${item.manufacturer}</td></tr>
              <tr><th>Category</th><td>${item.category}</td></tr>
              <tr><th>Year Introduced</th><td>${item.yearIntroduced}</td></tr>
              <tr><th>Current Status</th><td>${item.status}</td></tr>
              <tr><th>Primary Role</th><td>${item.role}</td></tr>
            </table>
          </div>

          <div class="dossier-section">
            <h2>General Capabilities</h2>
            <ul class="clean-list">${capItems}</ul>
          </div>

          <div class="dossier-section">
            <h2>Publicly Documented Technical Specifications</h2>
            <table class="spec-table">${specRows}</table>
          </div>

          <div class="dossier-section">
            <h2>Historical Background</h2>
            <p style="font-size: 12.5px; color: var(--soft); margin: 0;">${item.history}</p>
          </div>

          <div class="dossier-section">
            <h2>Source References</h2>
            <ul class="clean-list">${sourceItems}</ul>
          </div>

          <div class="disclaimer-box">
            <strong>Disclaimer:</strong> Specifications listed above reflect publicly documented, non-classified reference values compiled from open official sources. Actual figures may vary by variant, block upgrade, payload, and operational configuration. No tactical employment instructions are provided.
          </div>
        </div>
      </div>

      ${relatedCards ? `
        <div class="section-head" style="margin-top: 3.5rem;">
          <h2>Related Equipment</h2>
          <span>Cross-Referenced Platforms</span>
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

    // Populate dropdowns from centralized data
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
    mfgEl.innerHTML = `<option value="all">All Manufacturers</option>` +
      data.getManufacturers().map((m) => `<option value="${m}">${m}</option>`).join('');
    yearEl.innerHTML = `<option value="all">All Years</option>` +
      data.getYears().map((y) => `<option value="${y}">${y}</option>`).join('');

    // Pre-apply query parameters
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

      countEl.textContent = `SHOWING ${list.length} OF ${data.EQUIPMENT.length} PUBLICLY DOCUMENTED PLATFORMS`;

      if (list.length === 0) {
        resultsEl.innerHTML = `<div class="empty-state">No platforms matched the active filters. Try clearing one or more filters.</div>`;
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
