/* ============================================================
   HJY ADMIN — SOFT PRO interaction layer (visual only)
   - Mobile off-canvas sidebar + edge swipe
   - Ripple feedback + keyboard shortcuts
   - Tab icons + sticky offset sync
   - Does not modify data, files, or existing admin logic.
   ============================================================ */
(function () {
  'use strict';

  const root = document.documentElement;
  const isMobile = () => window.matchMedia('(max-width: 1100px)').matches;
  const $ = (id) => document.getElementById(id);

  /* ---------- sticky tabs below the real topbar height ---------- */
  function syncTopbarHeight() {
    const bar = $('topbar');
    if (!bar) return;
    root.style.setProperty('--pro-topbar-h', Math.max(0, Math.round(bar.getBoundingClientRect().height)) + 'px');
  }
  try {
    const bar = $('topbar');
    if (bar && 'ResizeObserver' in window) new ResizeObserver(syncTopbarHeight).observe(bar);
    window.addEventListener('resize', syncTopbarHeight, { passive: true });
  } catch {}
  syncTopbarHeight();

  /* ---------- tab icons ---------- */
  const TAB_ICONS = {
    products: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    categories: '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    shipping: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    pages: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    media: '<rect width="18" height="18" x="3" y="3" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'
  };
  document.querySelectorAll('#adminTabs .admin-tab').forEach((btn) => {
    if (btn.querySelector('svg')) return;
    const key = btn.getAttribute('data-admin-tab') || '';
    const paths = TAB_ICONS[key];
    if (!paths) return;
    btn.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`);
  });

  /* ---------- mobile off-canvas sidebar ---------- */
  let backdrop = null;
  function ensureBackdrop() {
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'pro-sidebar-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.addEventListener('click', () => root.classList.add('sidebar-collapsed'));
    document.body.appendChild(backdrop);
    return backdrop;
  }
  function syncSidebar() {
    const open = isMobile() && !root.classList.contains('sidebar-collapsed');
    ensureBackdrop().classList.toggle('show', open);
    document.body.classList.toggle('pro-sidebar-open', open);
  }
  function initSidebar() {
    if (!document.getElementById('appSidebar')) return;
    document.body.classList.add('has-sidebar');
    // On a phone/tablet, start with the drawer closed so it never covers the page.
    try {
      if (isMobile()) root.classList.add('sidebar-collapsed');
    } catch {}
    try { new MutationObserver(syncSidebar).observe(root, { attributes: true, attributeFilter: ['class'] }); } catch {}
    window.addEventListener('resize', syncSidebar, { passive: true });
    const side = document.getElementById('appSidebar');
    if (side) {
      side.addEventListener('click', (e) => {
        if (!isMobile()) return;
        if (e.target.closest('.csv-item-main, .side-btn, a[href]')) {
          setTimeout(() => root.classList.add('sidebar-collapsed'), 60);
        }
      });
    }
    syncSidebar();
  }
  initSidebar();

  /* ---------- swipe gestures (mobile) ---------- */
  let touchStart = null;
  document.addEventListener('touchstart', (e) => {
    if (!isMobile() || !e.touches || !e.touches[0]) return;
    const t = e.touches[0];
    const insideSide = !!e.target.closest('#appSidebar');
    const edge = t.clientX >= (window.innerWidth - 42);
    if (insideSide || edge) touchStart = { x: t.clientX, y: t.clientY, insideSide, edge };
    else touchStart = null;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!touchStart || !e.changedTouches || !e.changedTouches[0]) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.x;
    const dy = t.clientY - touchStart.y;
    const horizontal = Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.35;
    if (horizontal) {
      // RTL sidebar is on the right: swipe left from the right edge opens it,
      // and swipe right while inside it closes it.
      if (touchStart.edge && dx < 0) root.classList.remove('sidebar-collapsed');
      else if (touchStart.insideSide && dx > 0) root.classList.add('sidebar-collapsed');
    }
    touchStart = null;
  }, { passive: true });

  /* ---------- ripple feedback ---------- */
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = e.target.closest('.btn, .admin-tab, .side-btn, .csv-item-main, .csv-item');
    if (!el || el.disabled || el.classList.contains('is-disabled')) return;
    if (el.closest('.modal-close, .cart-remove')) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const size = Math.max(r.width, r.height) * 1.2;
    const span = document.createElement('span');
    span.className = 'pro-ripple';
    span.style.width = span.style.height = size + 'px';
    span.style.left = (e.clientX - r.left - size / 2) + 'px';
    span.style.top = (e.clientY - r.top - size / 2) + 'px';
    el.appendChild(span);
    setTimeout(() => span.remove(), 620);
  }, { passive: true });

  /* ---------- keyboard shortcuts ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && /^[1-6]$/.test(e.key)) {
      const tabs = Array.from(document.querySelectorAll('#adminTabs .admin-tab'));
      const target = tabs[Number(e.key) - 1];
      if (target) {
        e.preventDefault();
        target.click();
      }
      return;
    }
    if (e.key === 'Escape' && isMobile() && !root.classList.contains('sidebar-collapsed')) {
      root.classList.add('sidebar-collapsed');
    }
  });

  /* ---------- double tap / double click brand -> scroll top ---------- */
  let lastBrandTap = 0;
  document.addEventListener('pointerup', (e) => {
    if (!e.target.closest('.brand')) return;
    const now = Date.now();
    if (now - lastBrandTap < 340) {
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch { window.scrollTo(0, 0); }
      lastBrandTap = 0;
    } else {
      lastBrandTap = now;
    }
  }, { passive: true });

  /* ---------- reveal animations ---------- */
  root.classList.add('pro-ready');
  try { requestAnimationFrame(() => root.classList.add('pro-ready')); } catch {}
})();
