/**
 * Angel Solutions — Main Frontend Entry Point
 */
import { initI18n } from './i18n.js';
import { initMatrixCanvases } from './matrix-canvas.js';
import { initPortfolioDemos } from './demos.js';
import { initContactForm } from './contact.js';

document.documentElement.classList.add('js-motion');

function initDynamicYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = year;
  });
}

function initScrollAndCounters() {
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }, { passive: true });
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');

      entry.target.querySelectorAll('.counter').forEach((counter) => {
        if (counter.dataset.animated) return;
        counter.dataset.animated = 'true';
        const target = parseFloat(counter.dataset.target || '0');
        const suffix = counter.dataset.suffix || '';
        const decimals = parseInt(counter.dataset.decimals || '0', 10);
        const duration = 900;
        const start = performance.now();

        function step(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = `${(eased * target).toFixed(decimals)}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  reveals.forEach((el) => obs.observe(el));
}

function initMobileDrawer() {
  const btn = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btn.addEventListener('click', () => {
    setOpen(!drawer.classList.contains('open'));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (!drawer.contains(e.target) && !btn.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setOpen(false);
      btn.focus();
    }
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
}

function initServiceSelectShortcuts() {
  document.querySelectorAll('[data-select-project]').forEach((link) => {
    link.addEventListener('click', () => {
      const type = link.getAttribute('data-select-project');
      const select = document.getElementById('c-type');
      if (select && type) {
        select.value = type;
      }
      const pkgLabel = link.getAttribute('data-select-package');
      const msgEl = document.getElementById('c-msg');
      if (pkgLabel && msgEl && !msgEl.value.trim()) {
        const isSr = document.documentElement.lang === 'sr';
        msgEl.value = isSr
          ? `Zainteresovan/a sam za paket ${pkgLabel}. Moj biznis se bavi: `
          : `I am interested in the ${pkgLabel} package. My business is: `;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initDynamicYear();
  initI18n();
  initMatrixCanvases();
  initScrollAndCounters();
  initMobileDrawer();
  initFaqAccordion();
  initServiceSelectShortcuts();
  initPortfolioDemos();
  initContactForm();
});
