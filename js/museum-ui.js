/**
 * BHARAT DEFENCE ARCHIVE — Shared Museum UI Engine
 * Provides: Dark/Light theme toggle, Bookmarks (localStorage), Global Search
 * modal (non-weapon educational index), Reading progress bar, Back-to-top,
 * Breadcrumbs, Unified sticky navbar/footer, Lightbox, and Scroll Reveal.
 */

window.BDA_MUSEUM_UI = (function () {
  'use strict';

  const THEME_KEY = 'bda_theme';
  const BOOKMARKS_KEY = 'bda_bookmarks';

  function isSubPage() {
    return window.location.pathname.includes('/pages/');
  }

  function resolveUrl(relPath) {
    if (!relPath) return '#';
    if (/^https?:\/\//i.test(relPath) || relPath.startsWith('#')) return relPath;
    if (relPath.startsWith('../')) return relPath;
    return isSubPage() ? `../${relPath}` : relPath;
  }

  function webpPath(relPath) {
    return relPath.replace(/^assets\/images\//, 'assets/images-webp/').replace(/\.jpe?g$/i, '.webp');
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---- Theme Toggle ---- */
  function getTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch (_) {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', next === 'light' ? '#f4f6f9' : '#0B1F3A');
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(next === 'light'));
      btn.setAttribute('title', next === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      btn.setAttribute('aria-label', next === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      btn.innerHTML = next === 'light' ? ICONS.moon : ICONS.sun;
    });
  }

  function toggleTheme() {
    const next = getTheme() === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (_) {}
    applyTheme(next);
  }

  // Apply immediately to minimize flash
  applyTheme(getTheme());

  /* ---- Bookmarks (localStorage) ---- */
  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveBookmarks(list) {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list));
    } catch (_) {}
    updateBookmarkBadges(list.length);
  }

  function isBookmarked(id) {
    return loadBookmarks().some((b) => b.id === id);
  }

  function toggleBookmark(item) {
    if (!item || !item.id) return false;
    const current = loadBookmarks();
    const exists = current.some((b) => b.id === item.id);
    const updated = exists
      ? current.filter((b) => b.id !== item.id)
      : [...current, { id: item.id, title: item.title, type: item.type || 'Archive', url: item.url || 'index.html' }];
    saveBookmarks(updated);
    syncBookmarkButtons();
    showMiniToast(exists ? 'Removed from bookmarks' : 'Saved to bookmarks');
    renderBookmarksDrawerBody();
    return !exists;
  }

  function updateBookmarkBadges(count) {
    document.querySelectorAll('[data-bookmark-count]').forEach((el) => {
      el.textContent = String(count);
      el.hidden = count === 0;
    });
  }

  function syncBookmarkButtons() {
    document.querySelectorAll('[data-bookmark-btn]').forEach((btn) => {
      const id = btn.dataset.bookmarkId;
      const saved = isBookmarked(id);
      btn.classList.toggle('saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      const label = btn.querySelector('.bm-label');
      if (label) label.textContent = saved ? 'Saved' : 'Save';
    });
  }

  function bookmarkButtonHTML(item) {
    const saved = isBookmarked(item.id);
    return `
      <button
        type="button"
        class="bookmark-btn ${saved ? 'saved' : ''}"
        data-bookmark-btn
        data-bookmark-id="${esc(item.id)}"
        data-bookmark-title="${esc(item.title)}"
        data-bookmark-type="${esc(item.type || 'Archive')}"
        data-bookmark-url="${esc(item.url || 'index.html')}"
        aria-pressed="${saved}"
        aria-label="${saved ? 'Remove bookmark for' : 'Bookmark'} ${esc(item.title)}"
      >
        ${ICONS.bookmark}
        <span class="bm-label">${saved ? 'Saved' : 'Save'}</span>
      </button>
    `;
  }

  /* ---- Toast Notification ---- */
  function showMiniToast(msg) {
    let el = document.getElementById('bda-mini-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bda-mini-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.style.cssText = 'position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);z-index:260;padding:0.6rem 1.1rem;border-radius:999px;background:#0b1f3a;color:#f3f6fa;border:1px solid #c5a55a;font-family:var(--font-mono);font-size:11.5px;letter-spacing:0.05em;box-shadow:0 12px 30px rgba(0,0,0,0.4);opacity:0;pointer-events:none;transition:opacity 0.2s ease;';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.style.opacity = '0'; }, 1800);
  }

  /* ---- SVG Icons ---- */
  const ICONS = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>',
    aero: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/></svg>',
    inst: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>',
    sat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M2 8l5 5M17 11l5 5M5 19a10 10 0 0 0 6 2M13 3a10 10 0 0 1 8 8"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>',
    robot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="8" width="14" height="12" rx="2"/><circle cx="9.5" cy="14" r="1.2"/><circle cx="14.5" cy="14" r="1.2"/><path d="M12 8V4M10 4h4"/></svg>',
    cyber: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.4 9.7-8 11-4.6-1.3-8-6-8-11V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>',
    indig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>'
  };

  /* ---- Unified Shared Header & Footer ---- */
  function navLinks() {
    return [
      { key: 'home', label: 'Home', href: resolveUrl('index.html') },
      { key: 'army', label: 'Army', href: resolveUrl('pages/army.html') },
      { key: 'airforce', label: 'Air Force', href: resolveUrl('pages/airforce.html') },
      { key: 'navy', label: 'Navy', href: resolveUrl('pages/navy.html') },
      { key: 'equipment', label: 'Equipment', href: resolveUrl('pages/equipment.html') },
      { key: 'science', label: 'Science', href: resolveUrl('pages/science.html') },
      { key: 'heroes', label: 'Heroes', href: resolveUrl('pages/heroes.html') },
      { key: 'history', label: 'Timeline', href: resolveUrl('pages/history.html') },
      { key: 'news', label: 'News', href: resolveUrl('pages/news.html') },
      { key: 'sources', label: 'Sources', href: resolveUrl('pages/sources.html') },
      { key: 'about', label: 'About', href: resolveUrl('pages/about.html') }
    ];
  }

  function renderHeader(activeKey, targetId = 'museum-header') {
    const host = document.getElementById(targetId);
    if (!host) return;
    const links = navLinks();
    const bmCount = loadBookmarks().length;
    host.className = 'site-header';
    host.innerHTML = `
      <div class="site-header-inner">
        <a class="brand-mark" href="${resolveUrl('index.html')}">
          <svg viewBox="0 0 40 46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <line x1="20" y1="2" x2="20" y2="38" stroke="#C5A55A" stroke-width="1.8" />
            <line x1="7" y1="18" x2="33" y2="18" stroke="#C5A55A" stroke-width="1.8" />
            <circle cx="20" cy="18" r="7" stroke="currentColor" stroke-width="1.8" />
            <circle cx="20" cy="18" r="2.4" fill="currentColor" />
            <line x1="20" y1="36" x2="12" y2="44" stroke="currentColor" stroke-width="1.8" />
            <line x1="20" y1="36" x2="28" y2="44" stroke="currentColor" stroke-width="1.8" />
          </svg>
          <div>BHARAT DEFENCE<small>DIGITAL ARCHIVE</small></div>
        </a>
        <nav class="main-nav" aria-label="Primary navigation">
          ${links.map((l) => `<a href="${l.href}" class="${l.key === activeKey ? 'active' : ''}"${l.key === activeKey ? ' aria-current="page"' : ''}>${l.label}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <button type="button" class="nav-icon-btn" data-open-search aria-label="Search archive" title="Search archive (/)">
            ${ICONS.search}
            <span class="nav-search-label">Search</span>
          </button>
          <button type="button" class="nav-icon-btn" data-open-bookmarks aria-label="Open saved bookmarks" title="Saved bookmarks">
            ${ICONS.bookmark}
            <span class="bookmark-count-badge" data-bookmark-count ${bmCount === 0 ? 'hidden' : ''}>${bmCount}</span>
          </button>
          <button type="button" class="nav-icon-btn" data-theme-toggle aria-pressed="${getTheme() === 'light'}" aria-label="Toggle color theme">
            ${getTheme() === 'light' ? ICONS.moon : ICONS.sun}
          </button>
          <button id="mobile-menu-btn" class="mobile-menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav-panel">MENU</button>
        </div>
      </div>
      <div id="mobile-nav-panel" class="mobile-nav-panel">
        ${links.map((l) => `<a href="${l.href}" class="${l.key === activeKey ? 'active' : ''}">${l.label}</a>`).join('')}
      </div>
    `;
    const menuBtn = host.querySelector('#mobile-menu-btn');
    const panel = host.querySelector('#mobile-nav-panel');
    if (menuBtn && panel) {
      menuBtn.addEventListener('click', () => {
        const open = panel.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
    }
  }

  function renderFooter(targetId = 'museum-footer') {
    const host = document.getElementById(targetId);
    if (!host) return;
    host.className = 'site-footer';
    host.innerHTML = `
      <div class="site-footer-inner">
        <div>© 2026 Bharat Defence Archive · Independent educational digital museum</div>
        <div class="footer-links">
          <a href="${resolveUrl('index.html')}">Home</a>
          <a href="${resolveUrl('pages/equipment.html')}">Equipment (66)</a>
          <a href="${resolveUrl('pages/science.html')}">Science</a>
          <a href="${resolveUrl('pages/heroes.html')}">Heroes</a>
          <a href="${resolveUrl('pages/history.html')}">Timeline</a>
          <a href="${resolveUrl('pages/news.html')}">News</a>
          <a href="${resolveUrl('pages/search.html')}">Search</a>
          <a href="${resolveUrl('pages/sources.html')}">Sources</a>
          <a href="${resolveUrl('pages/about.html')}">About</a>
        </div>
      </div>
      <p class="footer-disclaimer">
        <strong>Independent Educational Notice:</strong> Bharat Defence Archive is independently created for public education and historical awareness. It is <strong>not</strong> affiliated with, endorsed by, or representing the Government of India, the Ministry of Defence, or the Indian Armed Forces. All content is non-operational and drawn from publicly available official publications and credible historical archives.
      </p>
    `;
  }

  function renderBreadcrumbs(trail, targetId = 'breadcrumbs') {
    const host = document.getElementById(targetId);
    if (!host || !Array.isArray(trail) || !trail.length) return;
    host.innerHTML = `
      <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        ${trail.map((step, i) => {
          const isLast = i === trail.length - 1;
          if (isLast) return `<span class="breadcrumb-current" aria-current="page">${esc(step.label)}</span>`;
          return `<a href="${resolveUrl(step.href)}">${esc(step.label)}</a><span class="breadcrumb-sep" aria-hidden="true">/</span>`;
        }).join('')}
      </nav>
    `;
  }

  /* ---- Reading Progress Bar & Back-to-Top ---- */
  function injectChromeControls() {
    if (!document.getElementById('reading-progress')) {
      const bar = document.createElement('div');
      bar.id = 'reading-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }
    if (!document.getElementById('back-to-top')) {
      const btn = document.createElement('button');
      btn.id = 'back-to-top';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Back to top');
      btn.title = 'Back to top';
      btn.innerHTML = ICONS.up;
      btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.appendChild(btn);
    }
    const updateScrollUI = () => {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));
      const bar = document.getElementById('reading-progress');
      if (bar) bar.style.width = `${pct.toFixed(1)}%`;
      const topBtn = document.getElementById('back-to-top');
      const threshold = document.getElementById('hero-stage') ? window.innerHeight * 0.85 : 420;
      if (topBtn) topBtn.classList.toggle('visible', window.scrollY > threshold);
    };
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
  }

  /* ---- Global Search Modal ---- */
  function ensureSearchModal() {
    if (document.getElementById('bda-search-modal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'bda-search-modal';
    wrap.className = 'museum-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', 'Search Bharat Defence Archive');
    wrap.innerHTML = `
      <div class="museum-modal">
        <div class="museum-modal-head">
          <h3>Search Digital Archive</h3>
          <button type="button" class="nav-icon-btn" data-close-search>ESC</button>
        </div>
        <div class="museum-modal-body">
          <input id="bda-search-input" class="search-input-lg" type="search" placeholder="Search equipment, science topics, history, personalities, institutions..." autocomplete="off" />
          <div class="timeline-filters" style="margin-bottom: 1rem;" id="bda-search-type-chips">
            ${['All', 'Equipment', 'Defence Science', 'History', 'Personality', 'Institution', 'Article', 'Curated News'].map((t, idx) => `<button type="button" class="museum-chip ${idx === 0 ? 'active' : ''}" data-stype="${t}">${t}</button>`).join('')}
          </div>
          <div id="bda-search-results" class="search-result-list" aria-live="polite"></div>
          <p style="font-size:12px;color:var(--text-mute);margin:1rem 0 0;">Search across all 66 equipment entries, science domains, history, personalities, institutions, and curated news. <a href="${resolveUrl('pages/search.html')}" style="color:var(--accent-gold);text-decoration:underline;">Open full search page →</a></p>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    let activeType = 'All';
    const input = wrap.querySelector('#bda-search-input');
    const resultsEl = wrap.querySelector('#bda-search-results');

    function renderResults() {
      const data = window.BDA_MUSEUM;
      if (!data) {
        resultsEl.innerHTML = '<div class="empty-state">Search index is loading…</div>';
        return;
      }
      const q = (input.value || '').trim().toLowerCase();
      const all = data.buildSearchIndex();
      const filtered = all.filter((item) => {
        if (activeType !== 'All' && item.type !== activeType) return false;
        if (!q) return true;
        return `${item.title} ${item.desc} ${item.type} ${item.keywords}`.toLowerCase().includes(q);
      });
      const shown = filtered.slice(0, 18);
      if (!shown.length) {
        resultsEl.innerHTML = `<div class="empty-state">No matching archive entries found for “${esc(input.value)}”. Try another term or clear filters.</div>`;
        return;
      }
      resultsEl.innerHTML = shown.map((item) => `
        <a class="search-result-item" href="${resolveUrl(item.url)}">
          <div>
            <span class="search-result-type">${esc(item.type)}</span>
            <h4>${esc(item.title)}</h4>
            <p>${esc(item.desc)}</p>
          </div>
          <span style="color:var(--accent-gold);font-family:var(--font-mono);font-size:12px;white-space:nowrap;">Open →</span>
        </a>
      `).join('') + (filtered.length > 18 ? `<p style="font-size:12.5px;color:var(--text-mute);text-align:center;">Showing 18 of ${filtered.length} matches. Refine your search or open the full search page.</p>` : '');
    }

    input.addEventListener('input', renderResults);
    wrap.querySelectorAll('[data-stype]').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeType = chip.dataset.stype;
        wrap.querySelectorAll('[data-stype]').forEach((c) => c.classList.toggle('active', c === chip));
        renderResults();
      });
    });
    wrap.querySelector('[data-close-search]').addEventListener('click', closeSearchModal);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) closeSearchModal();
    });
    wrap._renderResults = renderResults;
  }

  function openSearchModal() {
    ensureSearchModal();
    const wrap = document.getElementById('bda-search-modal');
    if (!wrap) return;
    wrap.classList.add('open');
    wrap._renderResults();
    setTimeout(() => {
      const inp = document.getElementById('bda-search-input');
      if (inp) inp.focus();
    }, 40);
  }

  function closeSearchModal() {
    const wrap = document.getElementById('bda-search-modal');
    if (wrap) wrap.classList.remove('open');
  }

  /* ---- Bookmarks Slide-over Drawer ---- */
  function ensureBookmarksDrawer() {
    if (document.getElementById('bda-bookmarks-drawer')) return;
    const wrap = document.createElement('div');
    wrap.id = 'bda-bookmarks-drawer';
    wrap.className = 'museum-drawer-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', 'Saved bookmarks');
    wrap.innerHTML = `
      <aside class="museum-drawer">
        <div class="museum-modal-head">
          <h3>Saved Bookmarks</h3>
          <button type="button" class="nav-icon-btn" data-close-bookmarks>Close</button>
        </div>
        <div class="museum-modal-body" id="bda-bookmarks-body"></div>
      </aside>
    `;
    document.body.appendChild(wrap);
    wrap.querySelector('[data-close-bookmarks]').addEventListener('click', closeBookmarksDrawer);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) closeBookmarksDrawer();
    });
  }

  function renderBookmarksDrawerBody() {
    const body = document.getElementById('bda-bookmarks-body');
    if (!body) return;
    const list = loadBookmarks();
    if (!list.length) {
      body.innerHTML = `<div class="empty-state">No saved articles yet. Click <strong>Save</strong> on any Defence Science topic, Hero profile, Timeline milestone, or Article to bookmark it locally in your browser.</div>`;
      return;
    }
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.9rem;">
        <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--text-mute);">${list.length} saved locally</span>
        <button type="button" class="bookmark-btn" id="bda-clear-bookmarks">Clear All</button>
      </div>
      <div class="search-result-list">
        ${list.map((b) => `
          <div class="search-result-item">
            <a href="${resolveUrl(b.url)}" style="flex:1;min-width:0;">
              <span class="search-result-type">${esc(b.type)}</span>
              <h4>${esc(b.title)}</h4>
            </a>
            <button type="button" class="bookmark-btn saved" data-remove-bm="${esc(b.id)}" aria-label="Remove ${esc(b.title)}">Remove</button>
          </div>
        `).join('')}
      </div>
    `;
    const clearBtn = body.querySelector('#bda-clear-bookmarks');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        saveBookmarks([]);
        syncBookmarkButtons();
        renderBookmarksDrawerBody();
        showMiniToast('Bookmarks cleared');
      });
    }
    body.querySelectorAll('[data-remove-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeBm;
        saveBookmarks(loadBookmarks().filter((x) => x.id !== id));
        syncBookmarkButtons();
        renderBookmarksDrawerBody();
      });
    });
  }

  function openBookmarksDrawer() {
    ensureBookmarksDrawer();
    renderBookmarksDrawerBody();
    const wrap = document.getElementById('bda-bookmarks-drawer');
    if (wrap) wrap.classList.add('open');
  }

  function closeBookmarksDrawer() {
    const wrap = document.getElementById('bda-bookmarks-drawer');
    if (wrap) wrap.classList.remove('open');
  }

  /* ---- Related Articles Helper ---- */
  function renderRelatedArticles(targetId, excludeId = '') {
    const host = document.getElementById(targetId);
    const data = window.BDA_MUSEUM;
    if (!host || !data) return;
    const list = data.ARTICLES.filter((a) => a.id !== excludeId).slice(0, 3);
    host.innerHTML = `
      <div class="museum-head" style="margin-top:3.5rem;margin-bottom:1.2rem;">
        <div>
          <div class="museum-eyebrow">Keep Exploring</div>
          <h2 class="museum-title" style="font-size:clamp(20px,2.2vw,26px);">Related Educational Reading</h2>
        </div>
      </div>
      <div class="related-articles-grid">
        ${list.map((a) => `
          <article class="related-card">
            <span class="rel-tag">${esc(a.category)}</span>
            <h4><a href="${resolveUrl(a.url)}">${esc(a.title)}</a></h4>
            <p>${esc(a.summary)}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:0.5rem;">
              <a class="ui-link" href="${resolveUrl(a.url)}" style="font-size:11.5px;">Read →</a>
              ${bookmarkButtonHTML({ id: `art:${a.id}`, title: a.title, type: 'Article', url: a.url })}
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  /* ---- Hero Portrait / Monogram Helper ---- */
  function heroVisualHTML(hero, eager = false) {
    if (hero.image) {
      const loadAttr = eager ? '' : ' loading="lazy"';
      return `
        <picture>
          <source srcset="${resolveUrl(webpPath(hero.image))}" type="image/webp" />
          <img src="${resolveUrl(hero.image)}" alt="${esc(hero.alt || hero.name)}"${loadAttr} decoding="async" />
        </picture>
      `;
    }
    return `
      <div class="hero-monogram" role="img" aria-label="${esc(hero.name)} archival profile emblem">
        <span class="hero-monogram-initials">${esc(hero.initials || 'BDA')}</span>
        <span class="hero-monogram-label">Verified Profile · Archival Record</span>
      </div>
    `;
  }

  /* ---- Graceful Image Fallback & Scroll Reveal ---- */
  function attachImageFallbacks() {
    document.addEventListener('error', (e) => {
      const target = e.target;
      if (target && target.tagName === 'IMG' && !target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = '1';
        const pic = target.parentElement;
        if (pic && pic.tagName === 'PICTURE') {
          const srcEl = pic.querySelector('source');
          if (srcEl) srcEl.remove();
          target.src = target.getAttribute('src');
          return;
        }
        target.alt = target.alt || 'Archival image unavailable';
        target.style.opacity = '0.25';
      }
    }, true);
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal-up');
    if (!els.length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ---- Global Event Delegation ---- */
  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const themeBtn = e.target.closest('[data-theme-toggle]');
      if (themeBtn) { toggleTheme(); return; }

      const searchOpen = e.target.closest('[data-open-search]');
      if (searchOpen) { openSearchModal(); return; }

      const bmOpen = e.target.closest('[data-open-bookmarks]');
      if (bmOpen) { openBookmarksDrawer(); return; }

      const bmBtn = e.target.closest('[data-bookmark-btn]');
      if (bmBtn) {
        toggleBookmark({
          id: bmBtn.dataset.bookmarkId,
          title: bmBtn.dataset.bookmarkTitle,
          type: bmBtn.dataset.bookmarkType,
          url: bmBtn.dataset.bookmarkUrl
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === '/' && !typing && !document.getElementById('bda-search-modal')?.classList.contains('open')) {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        closeSearchModal();
        closeBookmarksDrawer();
        const mobileNav = document.getElementById('mobile-nav-panel');
        if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          const mBtn = document.getElementById('mobile-menu-btn');
          if (mBtn) mBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  /* ---- Official Service SVG Emblems ---- */
  const SERVICE_LOGOS = {
    army: 'assets/logos/indian-army.svg',
    airforce: 'assets/logos/indian-airforce.svg',
    navy: 'assets/logos/indian-navy.svg'
  };

  /* ---- Shared Service Page Renderer: Official Logo + Nested Drill-Down Equipment + Educational Overview ---- */
  function renderServiceEducationalPage(serviceKey, containerId) {
    const host = document.getElementById(containerId);
    const data = window.BDA_MUSEUM;
    const eqData = window.BDA_DATA;
    const eqUi = window.BDA_UI;
    if (!host || !data) return;
    const svc = data.SERVICE_EDUCATION[serviceKey];
    if (!svc) return;

    const people = svc.notablePeople
      .map((id) => data.HEROES_EXTENDED.find((h) => h.id === id))
      .filter(Boolean);

    const logoPath = SERVICE_LOGOS[serviceKey];
    const allServiceEquip = (eqData && Array.isArray(eqData.EQUIPMENT))
      ? eqData.EQUIPMENT.filter((e) => e.service === serviceKey)
      : [];
    const catOrder = (eqData && eqData.SERVICE_CATEGORIES && eqData.SERVICE_CATEGORIES[serviceKey]) || [];
    const catMeta = (eqData && eqData.CATEGORY_META) || {};
    const subGroups = catOrder
      .map((cat) => {
        const list = allServiceEquip.filter((item) => item.category === cat);
        const sample = list.find((i) => i.image) || list[0];
        return {
          cat,
          desc: (catMeta[cat] && catMeta[cat].desc) || '',
          count: list.length,
          thumb: sample ? sample.image : '',
          list
        };
      })
      .filter((g) => g.count > 0);

    const params = new URLSearchParams(window.location.search);
    const reqCat = params.get('cat');
    const reqTab = params.get('tab');
    let activeTab = reqTab === 'overview' ? 'overview' : (subGroups.length ? 'categories' : 'overview');
    let selectedCat = (reqCat && subGroups.some((g) => g.cat === reqCat)) ? reqCat : null;
    let showAllMode = reqCat === '__all__';

    host.innerHTML = `
      <section class="page-hero service-page-hero">
        <div class="service-hero-main">
          <div class="service-hero-heading">
            ${logoPath ? `<div class="service-logo-emblem"><img src="${resolveUrl(logoPath)}" alt="${esc(svc.serviceName)} official emblem" /></div>` : ''}
            <div>
              <div class="eyebrow">${esc(svc.eyebrow)}</div>
              <h1 style="font-family:var(--font-display);letter-spacing:0.04em;margin-bottom:0.25rem;">${esc(svc.serviceName)}</h1>
              <p style="font-family:var(--font-mono);font-size:13px;color:var(--accent-gold);margin:0;">${esc(svc.motto)}</p>
            </div>
          </div>
          <p style="margin-top:1rem;">${esc(svc.background)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.7rem;margin-top:1.25rem;">
            <a class="btn-x" href="${esc(svc.handleUrl)}" target="_blank" rel="noopener noreferrer">Official X: ${esc(svc.handle)} ↗</a>
            <a class="btn-ghost" href="${resolveUrl(`pages/equipment.html?service=${serviceKey}`)}">Filter All ${allServiceEquip.length} Platforms →</a>
            ${bookmarkButtonHTML({ id: `service:${serviceKey}`, title: `${svc.serviceName} Archive & Overview`, type: 'Overview', url: `pages/${serviceKey}.html` })}
          </div>
        </div>
        <aside class="hero-meta-box">
          <div><span>Headquarters</span><strong>${esc(svc.hq)}</strong></div>
          <div><span>Commemorative Day</span><strong>${esc(svc.day)}</strong></div>
          <div><span>Current Chief</span><strong>${esc(svc.chief)}</strong></div>
          <div><span>Archive Coverage</span><strong>${subGroups.length} Sub-categories · ${allServiceEquip.length} Platforms</strong></div>
        </aside>
      </section>

      ${subGroups.length ? `
      <div class="service-mode-tabs" role="tablist" aria-label="Section view switcher">
        <button type="button" class="service-mode-tab" role="tab" data-svc-tab="categories">
          Equipment by Category <span class="pill-count">${subGroups.length}</span>
        </button>
        <button type="button" class="service-mode-tab" role="tab" data-svc-tab="overview">
          Overview, Traditions &amp; HADR
        </button>
      </div>
      ` : ''}

      <div id="svc-panel-categories" ${activeTab === 'categories' ? '' : 'hidden'}>
        <div id="svc-drill-root"></div>
      </div>

      <div id="svc-panel-overview" ${activeTab === 'overview' ? '' : 'hidden'}>
        <nav class="jump-nav" aria-label="Jump to section">
          <a class="jump-pill" href="#responsibilities">Responsibilities</a>
          <a class="jump-pill" href="#commands">Structure &amp; Commands</a>
          <a class="jump-pill" href="#milestones">Milestones</a>
          <a class="jump-pill" href="#traditions">Traditions</a>
          <a class="jump-pill" href="#hadr-section">Humanitarian Relief</a>
          <a class="jump-pill" href="#people-section">Notable Personalities</a>
          <a class="jump-pill" href="#tech-section">Science &amp; Tech</a>
        </nav>

        <section id="responsibilities" class="museum-section" style="padding-top:1.5rem;">
          <div class="museum-head" style="margin-bottom:1.25rem;">
            <div>
              <div class="museum-eyebrow">Public Mandate</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.4vw,28px);">Publicly Documented Responsibilities</h2>
            </div>
          </div>
          <div class="forces-showcase-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));">
            ${svc.responsibilities.map((r, i) => `
              <div class="force-stat-card">
                <div class="eyebrow">0${i + 1} · Mandate</div>
                <p style="font-size:15px;">${esc(r)}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section id="commands" class="museum-section">
          <div class="museum-head" style="margin-bottom:1.25rem;">
            <div>
              <div class="museum-eyebrow">Institutional Architecture</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.4vw,28px);">Commands &amp; Headquarters</h2>
            </div>
          </div>
          <div class="command-grid">
            ${svc.commands.map((c) => `
              <div class="command-item">
                <strong>${esc(c.name)}</strong>
                <span>${esc(c.hq)}</span>
              </div>
            `).join('')}
          </div>
        </section>

        <section id="milestones" class="museum-section">
          <div class="museum-head" style="margin-bottom:1.25rem;">
            <div>
              <div class="museum-eyebrow">Chronology</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.4vw,28px);">Important Historical Milestones</h2>
            </div>
            <a class="ui-link" href="${resolveUrl('pages/history.html')}">Full Timeline →</a>
          </div>
          <div class="timeline-horizontal">
            ${svc.milestones.map((m) => `
              <article class="timeline-h-card">
                <div class="tl-year">${esc(m.year)}</div>
                <p>${esc(m.text)}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <section id="traditions" class="museum-section">
          <div class="museum-head" style="margin-bottom:1.25rem;">
            <div>
              <div class="museum-eyebrow">Ethos &amp; Heritage</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.4vw,28px);">Service Traditions</h2>
            </div>
          </div>
          <div class="info-panel">
            <ul class="clean-list">
              ${svc.traditions.map((t) => `<li>${esc(t)}</li>`).join('')}
            </ul>
          </div>
        </section>

        <section id="hadr-section" class="museum-section">
          <div class="museum-head" style="margin-bottom:1.25rem;">
            <div>
              <div class="museum-eyebrow">Disaster Relief &amp; Outreach</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.4vw,28px);">Humanitarian &amp; Disaster-Relief Contributions</h2>
            </div>
          </div>
          <div class="hadr-grid">
            ${svc.hadr.map((h) => `
              <article class="hadr-card">
                <span class="hadr-year">${esc(h.year)}</span>
                <h3>${esc(h.title)}</h3>
                <p>${esc(h.desc)}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <section id="people-section" class="museum-section">
          <div class="museum-head" style="margin-bottom:1.25rem;">
            <div>
              <div class="museum-eyebrow">Leadership &amp; Valour</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.4vw,28px);">Notable Personalities</h2>
            </div>
            <a class="ui-link" href="${resolveUrl('pages/heroes.html')}">All Heroes of Bharat →</a>
          </div>
          <div class="heroes-spotlight-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">
            ${people.map((p) => `
              <article class="hero-mini-card">
                <div class="hero-mini-photo">${heroVisualHTML(p)}</div>
                <div class="hero-mini-body">
                  <span class="hero-group-pill">${esc(p.group)}</span>
                  <h3>${esc(p.name)}</h3>
                  <p>${esc(p.shortBio)}</p>
                  <a class="ui-link" href="${resolveUrl(`pages/heroes.html#hero-${p.id}`)}" style="font-size:11px;margin-top:0.4rem;">Read Biography →</a>
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <section id="tech-section" class="museum-section" style="border-bottom:0;">
          <div class="museum-head" style="margin-bottom:1.25rem;">
            <div>
              <div class="museum-eyebrow">Educational Explainers</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.4vw,28px);">High-Level Science &amp; Technology</h2>
            </div>
            <a class="ui-link" href="${resolveUrl('pages/science.html')}">Explore Science Hub →</a>
          </div>
          <div class="hadr-grid">
            ${svc.techExplainers.map((t) => `
              <article class="hadr-card">
                <span class="hadr-year" style="color:var(--accent-blue);">Educational Overview</span>
                <h3>${esc(t.title)}</h3>
                <p>${esc(t.text)}</p>
              </article>
            `).join('')}
          </div>
          <div class="disclaimer-box" style="margin-top:2rem;">
            <strong>Sources:</strong> ${svc.sources.map((s) => `<a class="equip-source-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`).join(' · ')}
            <br /><span style="font-size:12.5px;color:var(--text-mute);">Historical, institutional, and equipment entries reflect publicly documented sources with full Wikimedia Commons image credits.</span>
          </div>
        </section>
      </div>
    `;

    function syncUrl() {
      const next = new URL(window.location.href);
      next.searchParams.delete('cat');
      next.searchParams.delete('tab');
      if (activeTab === 'overview') {
        next.searchParams.set('tab', 'overview');
      } else if (showAllMode) {
        next.searchParams.set('cat', '__all__');
      } else if (selectedCat) {
        next.searchParams.set('cat', selectedCat);
      }
      window.history.replaceState({}, '', next.toString());
    }

    function updateTabs() {
      host.querySelectorAll('[data-svc-tab]').forEach((btn) => {
        const isActive = btn.dataset.svcTab === activeTab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
      const catPanel = host.querySelector('#svc-panel-categories');
      const ovPanel = host.querySelector('#svc-panel-overview');
      if (catPanel) catPanel.hidden = activeTab !== 'categories';
      if (ovPanel) ovPanel.hidden = activeTab !== 'overview';
    }

    function renderDrillRoot() {
      const root = host.querySelector('#svc-drill-root');
      if (!root) return;

      const cardFn = (eqUi && typeof eqUi.equipmentCardHTML === 'function')
        ? eqUi.equipmentCardHTML
        : null;

      if (!selectedCat && !showAllMode) {
        root.innerHTML = `
          <div class="museum-head" style="margin:1.25rem 0 1.4rem;">
            <div>
              <div class="museum-eyebrow">Step 1 · Choose a Sub-Category</div>
              <h2 class="museum-title" style="font-size:clamp(21px,2.5vw,28px);">Organised ${esc(svc.serviceName)} Categories</h2>
              <p class="museum-lead">Pick any category below to view only those platforms — clean, focused, and clutter-free.</p>
            </div>
            <button type="button" class="btn-ghost" data-show-all>Show All ${allServiceEquip.length} Platforms</button>
          </div>
          <div class="subcat-drill-grid">
            ${subGroups.map((g) => `
              <button type="button" class="subcat-drill-card" data-open-cat="${esc(g.cat)}">
                <div class="subcat-drill-media">
                  ${g.thumb ? `
                    <picture>
                      <source srcset="${resolveUrl(webpPath(g.thumb))}" type="image/webp" />
                      <img src="${resolveUrl(g.thumb)}" alt="${esc(g.cat)}" loading="lazy" decoding="async" />
                    </picture>
                  ` : ''}
                  <span class="subcat-drill-count">${g.count} ${g.count === 1 ? 'Item' : 'Items'}</span>
                </div>
                <div class="subcat-drill-body">
                  <h3>${esc(g.cat)}</h3>
                  <p>${esc(g.desc)}</p>
                  <span class="subcat-drill-cta">Open Category →</span>
                </div>
              </button>
            `).join('')}
          </div>
        `;
        root.querySelectorAll('[data-open-cat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedCat = btn.dataset.openCat;
            showAllMode = false;
            renderDrillRoot();
            syncUrl();
            root.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
        const allBtn = root.querySelector('[data-show-all]');
        if (allBtn) {
          allBtn.addEventListener('click', () => {
            selectedCat = null;
            showAllMode = true;
            renderDrillRoot();
            syncUrl();
          });
        }
        return;
      }

      if (showAllMode) {
        root.innerHTML = `
          <div class="subcat-active-bar">
            <button type="button" class="btn-ghost" data-back-cats>← All Sub-Categories</button>
            <div class="subcat-active-meta">
              <span class="eyebrow" style="margin:0;">Showing All Categories</span>
              <strong>${esc(svc.serviceName)} · ${allServiceEquip.length} Platforms</strong>
            </div>
          </div>
          ${subGroups.map((g) => `
            <section class="group-section" style="margin-top:2rem;">
              <div class="group-header">
                <div>
                  <h2 style="margin:0;font-family:var(--font-display);font-size:22px;">${esc(g.cat)}</h2>
                  <p style="margin:0.25rem 0 0;color:var(--soft);font-size:14px;">${esc(g.desc)}</p>
                </div>
                <span class="pill-count">${g.count}</span>
              </div>
              <div class="equip-grid">${g.list.map((item) => cardFn ? cardFn(item) : '').join('')}</div>
            </section>
          `).join('')}
        `;
      } else {
        const group = subGroups.find((g) => g.cat === selectedCat) || subGroups[0];
        root.innerHTML = `
          <div class="subcat-active-bar">
            <button type="button" class="btn-ghost" data-back-cats>← All Sub-Categories</button>
            <div class="subcat-active-meta">
              <span class="eyebrow" style="margin:0;">${esc(svc.serviceName)} · Sub-Category</span>
              <strong>${esc(group.cat)} (${group.count})</strong>
            </div>
          </div>
          <div class="jump-nav" style="margin-bottom:1.5rem;" aria-label="Switch sub-category">
            ${subGroups.map((g) => `
              <button type="button" class="jump-pill ${g.cat === group.cat ? 'active' : ''}" data-switch-cat="${esc(g.cat)}">${esc(g.cat)}<span class="pill-count">${g.count}</span></button>
            `).join('')}
          </div>
          <p class="museum-lead" style="margin-bottom:1.4rem;">${esc(group.desc)}</p>
          <div class="equip-grid">
            ${group.list.map((item) => cardFn ? cardFn(item) : '').join('')}
          </div>
        `;
        root.querySelectorAll('[data-switch-cat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedCat = btn.dataset.switchCat;
            renderDrillRoot();
            syncUrl();
          });
        });
      }

      const backBtn = root.querySelector('[data-back-cats]');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          selectedCat = null;
          showAllMode = false;
          renderDrillRoot();
          syncUrl();
        });
      }
    }

    host.querySelectorAll('[data-svc-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.svcTab;
        updateTabs();
        syncUrl();
      });
    });

    updateTabs();
    renderDrillRoot();
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectChromeControls();
    attachImageFallbacks();
    bindGlobalEvents();
    applyTheme(getTheme());
    updateBookmarkBadges(loadBookmarks().length);
    initScrollReveal();
  });

  return {
    ICONS,
    esc,
    resolveUrl,
    webpPath,
    getTheme,
    applyTheme,
    toggleTheme,
    bookmarkButtonHTML,
    loadBookmarks,
    toggleBookmark,
    openSearchModal,
    openBookmarksDrawer,
    renderHeader,
    renderFooter,
    renderBreadcrumbs,
    renderRelatedArticles,
    renderServiceEducationalPage,
    heroVisualHTML,
    initScrollReveal,
    showMiniToast
  };
})();
