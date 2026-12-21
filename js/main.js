/**
 * BHARAT DEFENCE ARCHIVE — Shared Multi-Page Utilities
 * Handles responsive header navigation, active link highlighting,
 * shared service subcategory rendering, and equipment card helpers.
 */

window.BDA_UI = (function () {
  function initNav() {
    const btn = document.getElementById('mobile-menu-btn');
    const panel = document.getElementById('mobile-nav-panel');
    if (btn && panel) {
      btn.addEventListener('click', () => {
        const open = panel.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
    }
  }

  function assetPath(relPath) {
    // Subpages inside /pages/ load assets via ../
    const inPages = window.location.pathname.includes('/pages/');
    return inPages ? `../${relPath}` : relPath;
  }

  function equipmentCardHTML(item) {
    return `
      <article class="equip-card" data-id="${item.id}">
        <a href="equipment.html?id=${encodeURIComponent(item.id)}" class="equip-thumb" aria-label="View ${item.name} dossier">
          <img src="${assetPath(item.image)}" alt="${item.name}" loading="lazy" />
          <span class="equip-service-tag">${item.serviceLabel}</span>
        </a>
        <div class="equip-body">
          <div class="equip-meta">
            <span>${item.category}</span>
            <span>${item.yearIntroduced}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.shortDesc}</p>
          <div class="equip-foot">
            <span style="color: var(--mute);">${item.origin}</span>
            <a class="ui-link" href="equipment.html?id=${encodeURIComponent(item.id)}">DOSSIER →</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderSubcategories(serviceKey, containerId) {
    const el = document.getElementById(containerId);
    if (!el || !window.BDA_DATA) return;
    const list = window.BDA_DATA.SERVICE_CATEGORIES[serviceKey] || [];
    el.innerHTML = list
      .map(
        (cat, i) => `
          <a class="subcat-card" href="equipment.html?service=${encodeURIComponent(serviceKey)}&category=${encodeURIComponent(cat)}">
            <span class="subcat-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="subcat-name">${cat}</span>
          </a>
        `
      )
      .join('');
  }

  function renderServiceEquipment(serviceKey, containerId) {
    const el = document.getElementById(containerId);
    if (!el || !window.BDA_DATA) return;
    const list = window.BDA_DATA.EQUIPMENT.filter((e) => e.service === serviceKey);
    el.innerHTML = list.map(equipmentCardHTML).join('');
  }

  document.addEventListener('DOMContentLoaded', initNav);

  return {
    initNav,
    assetPath,
    equipmentCardHTML,
    renderSubcategories,
    renderServiceEquipment
  };
})();
