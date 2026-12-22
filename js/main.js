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
    'agni5', 'visakhapatnam', 'ak203', 'sig716',
    'ak47', 'slr-1a1', 'tavor-tar21', 'tavor-x95', 'carbine-9mm',
    'jvpc', 'asmi', 'pistol-9mm', 'mmg-762', 'dragunov-svd',
    'barrett-m95', 'galil-sniper', 'carl-gustaf-m4', 'saab-at4',
    'ugram', 'cqb-bharatforge', 'cqb-jeet', 'taurus-t9',
    'sss-t12', 'insas-lmg', 'scorpio-tgt', 'ubgl-40mm'
  ]);
  const CONTAIN_PATH_RE = new RegExp(`/(${Array.from(CONTAIN_IDS).join('|')})\\.jpe?g$`, 'i');

  function needsContain(relPath, id) {
    if (id && CONTAIN_IDS.has(id)) return true;
    // Root poster assets (assets/images/*.jpg) and portrait/cutout equipment assets
    if (/^assets\/images\/[^/]+\.jpe?g$/i.test(relPath)) return true;
    return CONTAIN_PATH_RE.test(relPath);
  }

  function slug(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function escAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  const STATUS_CLASS_MAP = {
    'In service': 'status-in-service',
    'Ordered': 'status-ordered',
    'Trials': 'status-trials',
    'Development': 'status-development',
    'Planned': 'status-planned',
    'Legacy': 'status-legacy'
  };

  function statusClass(statusTag) {
    return STATUS_CLASS_MAP[statusTag] || 'status-legacy';
  }

  /**
   * Minimal uniform 1-stroke SVG icons (no official military crests/emblems).
   */
  const ICONS = {
    gun: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8h20l4 1v2h-4l-2 2h-6l-2 5H9l1.2-5H7l-3 3H2V8z"/><path d="M12 8V5h4v3"/><path d="M17 11v3"/></svg>',
    launcher: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="21" height="6" rx="1.5"/><path d="M24 7l3-1v6l-3-1"/><path d="M3 7L1 6v6l2-1"/><path d="M11 12l-1 5h3l1-5"/><path d="M18 12v4"/></svg>',
    tank: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="22" height="6" rx="3"/><path d="M8 11l2-4h8l2 4"/><path d="M18 8.5h9"/><circle cx="7.5" cy="14" r="1"/><circle cx="14" cy="14" r="1"/><circle cx="20.5" cy="14" r="1"/></svg>',
    missile: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16L20 4c2-1 4-1 4-1s0 2-1 4L7 17l-3-1z"/><path d="M8 11l-4-1 2-2"/><path d="M13 15l1 4 2-2"/></svg>',
    drone: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 10h8"/><path d="M14 6v8"/><rect x="11" y="7" width="6" height="6" rx="1.5"/><circle cx="5.5" cy="6.5" r="2.5"/><circle cx="22.5" cy="6.5" r="2.5"/><circle cx="5.5" cy="13.5" r="2.5"/><circle cx="22.5" cy="13.5" r="2.5"/><path d="M7.5 7.5l3.5 1.5M20.5 7.5L17 9M7.5 12.5L11 11M20.5 12.5L17 11"/></svg>',
    ship: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h22l-2.5 5H5.5L3 12z"/><path d="M7 12V8h10v4"/><path d="M12 8V4h3"/><path d="M2 18c2 1 4 0 6 0s4 1 6 0 4 1 6 0 4 1 6 0"/></svg>',
    army: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    airforce: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.5 7L21 12l-6.5 2L12 21l-2.5-7L3 12l6.5-2L12 3z"/></svg>',
    navy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2"/><path d="M12 7v13"/><path d="M7 11h10"/><path d="M5 14a7 7 0 0 0 14 0"/></svg>',
    ranking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M6 20v-7h3v7"/><path d="M10.5 20V6h3v14"/><path d="M15 20v-10h3v10"/></svg>',
    flag: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.33" fill="#FF9933"/><rect y="5.33" width="24" height="5.34" fill="#FFFFFF"/><rect y="10.67" width="24" height="5.33" fill="#138808"/><circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" stroke-width="0.9"/><circle cx="12" cy="8" r="0.4" fill="#000080"/></svg>'
  };

  function iconSVG(key, cls = 'bda-inline-icon') {
    const raw = ICONS[key];
    if (!raw) return '';
    return `<span class="${cls}">${raw}</span>`;
  }

  function categoryIconKey(cat) {
    if (cat === 'Small Arms & Guns') return 'gun';
    if (cat === 'Launchers') return 'launcher';
    if (cat === 'Tanks' || cat === 'Armoured Vehicles') return 'tank';
    if (cat === 'Missile Systems' || cat === 'Air Defence Systems' || cat === 'Artillery & Rockets') return 'missile';
    if (cat === 'Drones & UAVs') return 'drone';
    if (cat === 'Aircraft Carriers' || cat === 'Destroyers' || cat === 'Frigates & Corvettes' || cat === 'Submarines') return 'ship';
    if (cat === 'Fighter Aircraft' || cat === 'Transport Aircraft' || cat === 'Helicopters' || cat === 'Airborne Surveillance & Radar') return 'airforce';
    return 'army';
  }

  function placeholderHTML(item, isDossier = false) {
    const iconKey = item.icon || categoryIconKey(item.category);
    const cal = (item.specs && (item.specs.Calibre || item.specs['System'])) || item.category;
    return `
      <div class="equip-placeholder ${isDossier ? 'dossier-placeholder' : ''}" role="img" aria-label="${escAttr(item.name)} placeholder icon">
        ${iconSVG(iconKey, 'equip-placeholder-icon')}
        <span class="equip-placeholder-code">${escAttr(item.code || item.name)}</span>
        <span class="equip-placeholder-sub">${escAttr(cal)} · Placeholder</span>
      </div>
    `;
  }

  function equipmentMediaHTML(item, isDossier = false) {
    if (!item.image) {
      return placeholderHTML(item, isDossier);
    }
    const imgClass = needsContain(item.image, item.id) ? 'thumb-contain' : '';
    const safeName = escAttr(item.name);
    const loadingAttr = isDossier ? '' : ' loading="lazy"';
    return `
      <picture>
        <source srcset="${assetPath(webpPath(item.image))}" type="image/webp" />
        <img src="${assetPath(item.image)}" alt="${safeName}" class="${imgClass}"${loadingAttr} decoding="async" />
      </picture>
    `;
  }

  function equipmentCardHTML(item) {
    const safeName = escAttr(item.name);
    const statusBadge = item.statusTag
      ? `<span class="equip-status-tag ${statusClass(item.statusTag)}">${escAttr(item.statusTag)}</span>`
      : '';
    const qtyHTML = item.quantityNote
      ? `<div class="equip-qty"><strong>Qty:</strong> ${escAttr(item.quantityNote)}</div>`
      : '';
    const sourceHTML = item.sourceInfo && item.sourceInfo.url
      ? `<div class="equip-source-row">
           <span class="source-type-pill">${escAttr(item.sourceInfo.type)}</span>
           <a class="equip-source-link" href="${escAttr(item.sourceInfo.url)}" target="_blank" rel="noopener noreferrer">${escAttr(item.sourceInfo.label)} (${escAttr(item.sourceInfo.year)}) ↗</a>
         </div>`
      : '';
    const photoCreditHTML = item.photoCredit
      ? `<div class="equip-photo-credit">Photo: ${escAttr(item.photoCredit.artist)} (${escAttr(item.photoCredit.license)})${item.photoCredit.url ? ` · <a href="${escAttr(item.photoCredit.url)}" target="_blank" rel="noopener noreferrer">Commons ↗</a>` : ''}</div>`
      : '';

    return `
      <article class="equip-card" data-id="${item.id}">
        <a href="equipment.html?id=${encodeURIComponent(item.id)}" class="equip-thumb" aria-label="View ${safeName} details">
          ${equipmentMediaHTML(item, false)}
          <span class="equip-service-tag">${escAttr(item.subType || item.category)}</span>
          ${statusBadge}
        </a>
        <div class="equip-body">
          <div class="equip-meta">
            <span>${escAttr(item.serviceLabel)}</span>
            <span>${escAttr(item.yearLabel || item.yearIntroduced)}</span>
          </div>
          <h3>${escAttr(item.name)}</h3>
          <p>${escAttr(item.shortDesc)}</p>
          ${qtyHTML}
          ${sourceHTML}
          ${photoCreditHTML}
          <div class="equip-foot">
            <span style="color: var(--mute);">${escAttr(item.origin)}</span>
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
   * so users immediately see Small Arms/Guns, Launchers, Tanks, Vehicles, Artillery,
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
              <h2 class="cat-heading-with-icon">${iconSVG(categoryIconKey(g.cat))}<span>${String(idx + 1).padStart(2, '0')} · ${g.cat}</span></h2>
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

  function renderServiceOverview(serviceKey, containerId) {
    const el = document.getElementById(containerId);
    const info = window.BDA_DATA && window.BDA_DATA.SERVICE_OVERVIEWS && window.BDA_DATA.SERVICE_OVERVIEWS[serviceKey];
    if (!el || !info) return;
    const cmds = (info.commands || [])
      .map((c) => `<div class="command-item"><strong>${escAttr(c.name)}</strong><span>${escAttr(c.hq)}</span></div>`)
      .join('');
    el.innerHTML = `
      <section class="info-panel" style="margin-bottom: 2rem;" aria-label="Service overview">
        <div class="eyebrow">ROLE · MOTTO · HISTORY · STRUCTURE</div>
        <h3>${escAttr(info.motto)}</h3>
        <div class="force-overview-grid">
          <div class="force-stat-card">
            <div class="eyebrow">Primary Role</div>
            <p>${escAttr(info.role)}</p>
          </div>
          <div class="force-stat-card">
            <div class="eyebrow">Brief History</div>
            <p>${escAttr(info.history)}</p>
          </div>
          <div class="force-stat-card">
            <div class="eyebrow">HQ &amp; Commemorative Day</div>
            <p><strong style="color:var(--txt);">${escAttr(info.hq)}</strong></p>
            <p style="margin-top:0.45rem; color:var(--gold); font-family:var(--font); font-size:12.5px;">${escAttr(info.day)}</p>
          </div>
        </div>
        <div class="eyebrow" style="margin-bottom:0.4rem;">Commands &amp; Headquarters</div>
        <div class="command-grid">${cmds}</div>
        <p style="font-size:12px; color:var(--mute); margin:1rem 0 0;">Source: ${escAttr(info.source)}</p>
      </section>
    `;
  }

  function renderHeroesPage(containerId) {
    const el = document.getElementById(containerId);
    const heroes = (window.BDA_DATA && window.BDA_DATA.HEROES_OF_BHARAT) || [];
    if (!el || !heroes.length) return;
    const groupOrder = ['Military Leaders', 'Param Vir Chakra Awardees', 'Defence Science'];
    const groupDesc = {
      'Military Leaders': 'Commanders who shaped India’s Army, Air Force, and Navy after Independence and led during defining conflicts.',
      'Param Vir Chakra Awardees': 'Recipients of India’s highest wartime gallantry decoration for extraordinary courage in the face of the enemy.',
      'Defence Science': 'Scientists and visionaries who drove India’s self-reliance in missiles, space launch vehicles, and strategic deterrence.'
    };
    el.innerHTML = groupOrder
      .map((grp, gi) => {
        const list = heroes.filter((h) => h.group === grp);
        if (!list.length) return '';
        const cards = list
          .map((h) => {
            const pc = h.photoCredit;
            const awardsHTML = (h.awards || [])
              .map((a) => `<span class="hero-award-pill">${escAttr(a)}</span>`)
              .join('');
            const creditHTML = pc
              ? `<div class="hero-credit">Photo: ${escAttr(pc.artist)} · ${escAttr(pc.license)}${pc.url ? ` · <a href="${escAttr(pc.url)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons ↗</a>` : ''}</div>`
              : '';
            return `
              <article class="hero-card">
                <div class="hero-photo">
                  <picture>
                    <source srcset="${assetPath(webpPath(h.image))}" type="image/webp" />
                    <img src="${assetPath(h.image)}" alt="${escAttr(h.alt || h.name)}" class="${escAttr(h.imgPos || '')}" loading="lazy" decoding="async" />
                  </picture>
                </div>
                <div class="hero-body">
                  <div class="hero-rank">${escAttr(h.rank)}</div>
                  <h3>${escAttr(h.name)}</h3>
                  <div class="hero-service-meta">${escAttr(h.service)} · ${escAttr(h.lifespan)}</div>
                  <p>${escAttr(h.contribution)}</p>
                  <div class="hero-awards">${awardsHTML}</div>
                  ${creditHTML}
                </div>
              </article>
            `;
          })
          .join('');
        return `
          <section id="group-${slug(grp)}" class="cat-group-block">
            <div class="section-head" style="margin-top:${gi === 0 ? '1rem' : '3rem'};">
              <h2>${String(gi + 1).padStart(2, '0')} · ${escAttr(grp)}</h2>
              <span class="section-sub">${list.length} ${list.length === 1 ? 'Profile' : 'Profiles'}</span>
            </div>
            <p class="cat-group-desc">${escAttr(groupDesc[grp] || '')}</p>
            <div class="heroes-grid">${cards}</div>
          </section>
        `;
      })
      .join('');
  }

  function renderIndigenousSection(containerId) {
    const el = document.getElementById(containerId);
    const list = (window.BDA_DATA && window.BDA_DATA.INDIGENOUS_DEFENCE) || [];
    if (!el || !list.length) return;
    el.innerHTML = list
      .map((item) => {
        const pc = item.photoCredit;
        const creditHTML = pc
          ? `<div class="media-credit">Photo: ${escAttr(pc.artist)} (${escAttr(pc.license)})${pc.url ? ` · <a href="${escAttr(pc.url)}" target="_blank" rel="noopener noreferrer">Commons ↗</a>` : ''}</div>`
          : '';
        return `
          <article class="indigenous-card">
            <div class="indigenous-thumb">
              <picture>
                <source srcset="${assetPath(webpPath(item.image))}" type="image/webp" />
                <img src="${assetPath(item.image)}" alt="${escAttr(item.name)}" class="${item.contain ? 'thumb-contain' : ''}" loading="lazy" decoding="async" />
              </picture>
            </div>
            <div class="indigenous-body">
              <span class="status-tag">${escAttr(item.tag)}</span>
              <h3>${escAttr(item.name)}</h3>
              <p>${escAttr(item.summary)}</p>
              <div class="project-meta">
                <div>Source: ${escAttr(item.source)}</div>
                ${creditHTML}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderGallantryAwards(containerId) {
    const el = document.getElementById(containerId);
    const list = (window.BDA_DATA && window.BDA_DATA.GALLANTRY_AWARDS) || [];
    if (!el || !list.length) return;
    el.innerHTML = list
      .map(
        (a) => `
          <article class="award-card">
            <span class="award-rank">Precedence: ${escAttr(a.precedence)} · ${escAttr(a.instituted)}</span>
            <h3>${escAttr(a.name)}</h3>
            <span class="award-category-pill">${escAttr(a.category)}</span>
            <p>${escAttr(a.desc)}</p>
          </article>
        `
      )
      .join('');
  }

  function renderDefenceDays(containerId) {
    const el = document.getElementById(containerId);
    const list = (window.BDA_DATA && window.BDA_DATA.DEFENCE_DAYS) || [];
    if (!el || !list.length) return;
    el.innerHTML = `
      <div class="days-table-wrap">
        <table class="days-table">
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Observance</th>
              <th scope="col">Significance</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(
                (d) => `
                  <tr>
                    <td class="days-date">${escAttr(d.date)}</td>
                    <td><strong>${escAttr(d.name)}</strong></td>
                    <td>${escAttr(d.note)}</td>
                  </tr>
                `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderJoinPathways(containerId) {
    const el = document.getElementById(containerId);
    const list = (window.BDA_DATA && window.BDA_DATA.JOIN_PATHWAYS) || [];
    if (!el || !list.length) return;
    el.innerHTML = list
      .map(
        (j) => `
          <article class="join-card">
            <span class="status-tag">${escAttr(j.service)}</span>
            <h3>${escAttr(j.title)}</h3>
            <p>${escAttr(j.summary)}</p>
            <div class="join-meta">
              Official portal: <a class="equip-source-link" href="${escAttr(j.portal)}" target="_blank" rel="noopener noreferrer">${escAttr(j.portalLabel)} ↗</a>
            </div>
          </article>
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
    escAttr,
    statusClass,
    iconSVG,
    categoryIconKey,
    placeholderHTML,
    equipmentMediaHTML,
    equipmentCardHTML,
    renderSocialBanner,
    renderGroupedServicePage,
    renderServiceOverview,
    renderHeroesPage,
    renderIndigenousSection,
    renderGallantryAwards,
    renderDefenceDays,
    renderJoinPathways
  };
})();
