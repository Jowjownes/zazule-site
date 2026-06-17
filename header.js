/* ============================================================
   Zazulê — Header JS
   GTM: GTM-ND2NNG8K  |  evento padrão: zz_header_*
   ============================================================ */

(function () {
  'use strict';

  const header  = document.querySelector('.zz-header');
  if (!header) return;

  /* --- Hamburger ------------------------------------------ */
  const toggle  = header.querySelector('.zz-header__toggle');
  const drawer  = header.querySelector('.zz-header__drawer');

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      drawer.classList.toggle('is-open', !open);
      drawer.setAttribute('aria-hidden', String(open));
      toggle.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
    });
  }

  /* --- Submenus mobile ------------------------------------ */
  header.querySelectorAll('.zz-drawer__toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const open    = btn.getAttribute('aria-expanded') === 'true';
      const targetId = btn.getAttribute('aria-controls');
      const submenu  = document.getElementById(targetId);

      // fecha outros submenus abertos
      header.querySelectorAll('.zz-drawer__toggle[aria-expanded="true"]').forEach(b => {
        if (b !== btn) {
          b.setAttribute('aria-expanded', 'false');
          const id = b.getAttribute('aria-controls');
          document.getElementById(id)?.classList.remove('is-open');
        }
      });

      btn.setAttribute('aria-expanded', String(!open));
      submenu?.classList.toggle('is-open', !open);
    });
  });

  /* --- Fecha drawer ao clicar fora ----------------------- */
  document.addEventListener('click', e => {
    if (!header.contains(e.target)) {
      toggle?.setAttribute('aria-expanded', 'false');
      drawer?.classList.remove('is-open');
      drawer?.setAttribute('aria-hidden', 'true');
    }
  });

  /* --- Fecha drawer ao pressionar Escape ----------------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
      toggle?.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle?.focus();
    }
  });

  /* --- Tracking GTM -------------------------------------- */
  header.querySelectorAll('[data-cta]').forEach(el => {
    el.addEventListener('click', () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'zz_header_click',
        zz_cta: el.getAttribute('data-cta'),
      });
    });
  });

})();
