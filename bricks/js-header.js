/* ============================================================
   Zazulê — Header v3  |  JS GLOBAL
   Colar em: Bricks → Settings → Custom Code → Footer Scripts
   OU em elemento "Code" com <script> no final do header
   Vanilla JS puro — sem jQuery, sem dependências
   GTM: GTM-ND2NNG8K  |  evento padrão: zz_header_click
   ============================================================ */

(function () {
  'use strict';

  /* ── Aguarda DOM ──────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initScroll();
    initHamburger();
    initDrawerAccordion();
    initDesktopMenus();
    initSearch();
    initOverlay();
    initCartCount();
    initTracking();
    initEscapeKey();
  }

  /* ── Helpers ──────────────────────────────────────────────── */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  function openDrawer() {
    const drawer    = $('#zz-mobile-drawer');
    const overlay   = $('#zz-overlay');
    const hamburger = $('#zz-hamburger-btn');
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay && overlay.classList.add('is-open');
    hamburger && hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    const drawer    = $('#zz-mobile-drawer');
    const overlay   = $('#zz-overlay');
    const hamburger = $('#zz-hamburger-btn');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay && overlay.classList.remove('is-open');
    hamburger && hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openSearch() {
    const overlay = $('#zz-search-overlay');
    const input   = $('#zz-search-input');
    if (!overlay) return;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    setTimeout(() => input && input.focus(), 80);
  }

  function closeSearch() {
    const overlay = $('#zz-search-overlay');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function closeAllDesktopMenus() {
    $$('.zz-nav-item[data-open="true"]').forEach(item => {
      item.setAttribute('data-open', 'false');
      const btn = $('button.zz-nav-link', item);
      btn && btn.setAttribute('aria-expanded', 'false');
    });
  }

  function gtm(cta) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'zz_header_click', zz_cta: cta });
  }

  /* ── 1. Scroll: comprime header ──────────────────────────── */
  function initScroll() {
    const wrapper = $('.zz-header-v3');
    if (!wrapper) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        wrapper.classList.toggle('zz-scrolled', window.scrollY > 80);
        ticking = false;
      });
    }, { passive: true });
  }

  /* ── 2. Hamburger / fechar drawer ────────────────────────── */
  function initHamburger() {
    const hamburger = $('#zz-hamburger-btn');
    const closeBtn  = $('#zz-drawer-close');
    const bottomMenu = $('#zz-bottom-menu');

    hamburger  && hamburger.addEventListener('click',  openDrawer);
    closeBtn   && closeBtn.addEventListener('click',   closeDrawer);
    bottomMenu && bottomMenu.addEventListener('click', openDrawer);
  }

  /* ── 3. Accordion do drawer mobile ───────────────────────── */
  function initDrawerAccordion() {
    $$('.zz-drawer-item.zz-has-children button.zz-drawer-link').forEach(btn => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const subId    = btn.getAttribute('aria-controls');
        const sub      = subId ? document.getElementById(subId) : null;

        /* fecha outros abertos */
        $$('.zz-drawer-item.zz-has-children button[aria-expanded="true"]').forEach(b => {
          if (b === btn) return;
          b.setAttribute('aria-expanded', 'false');
          const id = b.getAttribute('aria-controls');
          id && document.getElementById(id)?.classList.remove('is-open');
        });

        btn.setAttribute('aria-expanded', String(!expanded));
        sub && sub.classList.toggle('is-open', !expanded);
      });
    });
  }

  /* ── 4. Menus desktop (mega + dropdown) ──────────────────── */
  function initDesktopMenus() {
    const items = $$('.zz-nav-item.zz-has-mega, .zz-nav-item.zz-has-dropdown');
    let closeTimeout;

    items.forEach(item => {
      const btn = $('button.zz-nav-link', item);

      function open() {
        clearTimeout(closeTimeout);
        closeAllDesktopMenus();
        item.setAttribute('data-open', 'true');
        btn && btn.setAttribute('aria-expanded', 'true');
      }

      function close() {
        closeTimeout = setTimeout(() => {
          item.setAttribute('data-open', 'false');
          btn && btn.setAttribute('aria-expanded', 'false');
        }, 120);
      }

      item.addEventListener('mouseenter', open);
      item.addEventListener('mouseleave', close);
      item.addEventListener('focusin',    open);
      item.addEventListener('focusout',   e => {
        if (!item.contains(e.relatedTarget)) close();
      });

      btn && btn.addEventListener('click', () => {
        const isOpen = item.getAttribute('data-open') === 'true';
        closeAllDesktopMenus();
        if (!isOpen) {
          item.setAttribute('data-open', 'true');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    /* Clique fora fecha tudo */
    document.addEventListener('click', e => {
      if (!e.target.closest('.zz-nav-item')) {
        closeAllDesktopMenus();
      }
    });
  }

  /* ── 5. Busca ─────────────────────────────────────────────── */
  function initSearch() {
    const openBtns  = $$('#zz-search-btn, #zz-bottom-search');
    const closeBtn  = $('#zz-search-close');

    openBtns.forEach(b => b.addEventListener('click', openSearch));
    closeBtn && closeBtn.addEventListener('click', closeSearch);
  }

  /* ── 6. Overlay geral ─────────────────────────────────────── */
  function initOverlay() {
    const overlay = $('#zz-overlay');
    overlay && overlay.addEventListener('click', () => {
      closeDrawer();
      closeAllDesktopMenus();
    });
  }

  /* ── 7. Carrinho: badge WooCommerce ──────────────────────── */
  function initCartCount() {
    /* WooCommerce atualiza o fragmento via evento wc_fragments_refreshed */
    document.body.addEventListener('wc_fragments_refreshed', updateBadge);
    document.body.addEventListener('added_to_cart', updateBadge);
    updateBadge();

    function updateBadge() {
      const count = document.querySelector('.cart-count, .woocommerce-cart-count, .count');
      const badges = $$('.zz-cart-count');
      if (count && badges.length) {
        const n = parseInt(count.textContent) || 0;
        badges.forEach(b => {
          b.textContent = n;
          b.style.display = n > 0 ? '' : 'none';
        });
      }
    }
  }

  /* ── 8. Tracking GTM ─────────────────────────────────────── */
  function initTracking() {
    document.addEventListener('click', e => {
      const el = e.target.closest('[data-cta]');
      if (el) gtm(el.getAttribute('data-cta'));
    });
  }

  /* ── 9. Escape fecha tudo ────────────────────────────────── */
  function initEscapeKey() {
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      closeDrawer();
      closeSearch();
      closeAllDesktopMenus();
    });
  }

})();
