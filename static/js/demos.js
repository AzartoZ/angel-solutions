/**
 * Case Study Modal Controller & Toast Helper
 * 100% CSP-compliant and DOM-safe (declarative modal markup in HTML).
 */

let lastTriggerEl = null;
let toastTimer = null;

export function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

export function initPortfolioDemos() {
  const modal = document.getElementById('study-modal');
  const backBtn = document.getElementById('study-back-btn');
  const closeBtn = document.getElementById('study-close-x');
  const orderBtn = document.getElementById('study-order-btn');

  if (!modal) return;

  function openModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-study]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(el);
    });
  });

  if (backBtn) backBtn.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      closeModal();
      const select = document.getElementById('c-type');
      if (select) select.value = 'redesign';
      const contactSec = document.getElementById('contact');
      if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('c-name');
      if (nameInput) setTimeout(() => nameInput.focus(), 350);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}
