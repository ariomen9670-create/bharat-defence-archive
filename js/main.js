/**
 * BHARAT DEFENCE ARCHIVE — Shared Multi-Page UI Helpers (v2)
 * Renders grouped category sections (Guns, Vehicles, Missiles, Tanks, etc.),
 * quick jump-nav pills, official service X (Twitter) banners, and cards.
 */

window.BDA_UI = (function () {
  function initNav() {
    const btn = document.getElementById('mobile-menu-btn');
    const panel = document.getElementById('mobile-nav-panel');
    if (btn && panel) {
      btn.setAttribute('aria-controls', 'mobile-nav-panel');
      btn.addEventListener('click', () => {
        const open = panel.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('open')) {
          panel.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    }
    document.querySelectorAll('.main-nav a.active').forEach((link) => {
      link.setAttribute('aria-current', 'page');
    });
  }

  function assetPath(relPath) {
    const inPages = window.location.pathname.includes('/pages/');
    return inPages ? `../${relPath}` : relPath;
  }

  function webpPath(relPath) {
    return relPath.replace(/^assets\/images\//, 'assets/images-webp/').replace(/\.jpe?g$/i, '.webp');
  }

  const CONTAIN_IDS = new Set([
    'tejas', 'su30mki', 'rafale', 'vikrant', 'arihant',
    'arjun', 't90', 'prachand', 'akash', 'pinaka',
    'agni5', 'visakhapatnam', 'ak203', 'sig716'
  ]);

  function needsContain(relPath, id) {
    if (id && CONTAIN_IDS.has(id)) return true;
    // Root poster assets (assets/images/*.jpg) and portrait equipment assets
    if (/^assets\/images\/[^/]+\.jpe?g$/i.test(relPath)) return true;
    return /\/(agni5|visakhapatnam|ak203|sig716)\.jpe?g$/i.test(relPath);
  }

  function slug(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function escAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function equipmentCardHTML(item) {
    // Use object-fit: contain on portrait posters and wide rifles so nothing gets cropped
    const imgClass = needsContain(item.image, item.id) ? 'thumb-contain' : '';
    const safeName = escAttr(item.name);

    return `
      <article class="equip-card" data-id="${item.id}">
        <a href="equipment.html?id=${encodeURIComponent(item.id)}" class="equip-thumb" aria-label="View ${safeName} details">
          <picture>
            <source srcset="${assetPath(webpPath(item.image))}" type="image/webp" />
            <img src="${assetPath(item.image)}" alt="${safeName}" class="${imgClass}" loading="lazy" decoding="async" />
          </picture>
          <span class="equip-service-tag">${item.category}</span>
        </a>
        <div class="equip-body">
          <div class="equip-meta">
            <span>${item.serviceLabel}</span>
            <span>${item.yearIntroduced}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.shortDesc}</p>
          <div class="equip-foot">
            <span style="color: var(--mute);">${item.origin}</span>
            <a class="ui-link" href="equipment.html?id=${encodeURIComponent(item.id)}">Details →</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderSocialBanner(serviceKey, containerId) {
    const el = document.getElementById(containerId);
    const info = window.BDA_DATA && window.BDA_DATA.OFFICIAL_SOCIALS[serviceKey];
    if (!el || !info) return;
    el.innerHTML = `
      <div class="official-social-bar">
        <div>
          <h3>Official X (Twitter): <span style="color: var(--accent-blue); font-family: var(--font);">${info.handle}</span></h3>
          <p>${info.chiefTitle}: <strong>${info.chiefName}</strong> (${info.since}) · ${info.desc}</p>
        </div>
        <a class="btn-x" href="${info.url}" target="_blank" rel="noopener noreferrer">
          Follow ${info.handle} on X ↗
        </a>
      </div>
    `;
  }

  /**
   * Renders cleanly divided category sections with jump pills at the top
   * so users immediately see Small Arms/Guns, Tanks, Vehicles, Artillery,
   * Missiles, Air Defence, Drones, and Transport separately!
   */
  function renderGroupedServicePage(serviceKey, jumpNavId, groupsContainerId) {
    const jumpEl = document.getElementById(jumpNavId);
    const groupsEl = document.getElementById(groupsContainerId);
    if (!groupsEl || !window.BDA_DATA) return;

    const cats = window.BDA_DATA.SERVICE_CATEGORIES[serviceKey] || [];
    const items = window.BDA_DATA.EQUIPMENT.filter((e) => e.service === serviceKey);
    const meta = window.BDA_DATA.CATEGORY_META || {};

    const grouped = cats
      .map((cat) => ({
        cat,
        id: `cat-${slug(cat)}`,
        desc: (meta[cat] && meta[cat].desc) || '',
        list: items.filter((i) => i.category === cat)
      }))
      .filter((g) => g.list.length > 0);

    if (jumpEl) {
      jumpEl.innerHTML = grouped
        .map(
          (g) =>
            `<a class="jump-pill" href="#${g.id}">${g.cat}<span class="pill-count">${g.list.length}</span></a>`
        )
        .join('');
    }

    groupsEl.innerHTML = grouped
      .map(
        (g, idx) => `
          <section id="${g.id}" class="cat-group-block">
            <div class="section-head" style="margin-top: ${idx === 0 ? '1rem' : '3rem'};">
              <h2>${String(idx + 1).padStart(2, '0')} · ${g.cat}</h2>
              <span class="section-sub">${g.list.length} ${g.list.length === 1 ? 'Item' : 'Items'}</span>
            </div>
            ${g.desc ? `<p class="cat-group-desc">${g.desc}</p>` : ''}
            <div class="equip-grid">
              ${g.list.map(equipmentCardHTML).join('')}
            </div>
          </section>
        `
      )
      .join('');
  }

  document.addEventListener('DOMContentLoaded', initNav);

  return {
    initNav,
    assetPath,
    webpPath,
    needsContain,
    equipmentCardHTML,
    renderSocialBanner,
    renderGroupedServicePage
  };
})();
