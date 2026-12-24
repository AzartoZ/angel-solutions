/**
 * Bilingual Contact Form Controller connected to POST /api/inquiries
 */
import { getLang } from './i18n.js';
import { showToast } from './demos.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('c-name');
  const emailInput = document.getElementById('c-email');
  const typeSelect = document.getElementById('c-type');
  const msgInput = document.getElementById('c-msg');
  const consentInput = document.getElementById('c-consent');
  const hpInput = document.getElementById('c-website');
  const submitBtn = document.getElementById('c-submit');
  const statusBox = document.getElementById('form-status');

  const fieldMap = {
    name: { el: nameInput, errId: 'err-name' },
    email: { el: emailInput, errId: 'err-email' },
    project_type: { el: typeSelect, errId: 'err-type' },
    message: { el: msgInput, errId: 'err-message' },
    consent: { el: consentInput, errId: 'err-consent' }
  };

  function clearErrors() {
    Object.values(fieldMap).forEach(({ el, errId }) => {
      if (el) {
        el.classList.remove('is-invalid');
        el.removeAttribute('aria-invalid');
      }
      const errEl = document.getElementById(errId);
      if (errEl) errEl.textContent = '';
    });
    if (statusBox) {
      statusBox.hidden = true;
      statusBox.className = 'form-status';
      statusBox.textContent = '';
    }
  }

  function setFieldError(key, msg) {
    const target = fieldMap[key];
    if (!target) return;
    if (target.el) {
      target.el.classList.add('is-invalid');
      target.el.setAttribute('aria-invalid', 'true');
    }
    const errEl = document.getElementById(target.errId);
    if (errEl) errEl.textContent = msg;
  }

  function showStatus(type, msg) {
    if (!statusBox) return;
    statusBox.hidden = false;
    statusBox.className = `form-status ${type === 'success' ? 'is-success' : 'is-error'}`;
    statusBox.textContent = msg;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const lang = getLang();
    const sr = lang === 'sr';

    const payload = {
      name: (nameInput.value || '').trim(),
      email: (emailInput.value || '').trim(),
      project_type: typeSelect.value || 'custom',
      message: (msgInput.value || '').trim(),
      lang,
      consent: Boolean(consentInput.checked),
      website: hpInput ? hpInput.value : ''
    };

    let hasErr = false;
    if (payload.name.length < 2) {
      setFieldError('name', sr ? 'Unesite vaše ime (najmanje 2 znaka).' : 'Please enter your name (at least 2 characters).');
      hasErr = true;
    }
    if (!EMAIL_RE.test(payload.email)) {
      setFieldError('email', sr ? 'Unesite ispravnu email adresu.' : 'Please enter a valid email address.');
      hasErr = true;
    }
    if (payload.message.length < 10) {
      setFieldError('message', sr ? 'Opišite projekat u bar 10 znakova.' : 'Please describe your project (at least 10 characters).');
      hasErr = true;
    }
    if (!payload.consent) {
      setFieldError('consent', sr ? 'Potvrdite saglasnost sa politikom privatnosti.' : 'Please accept the privacy policy.');
      hasErr = true;
    }

    if (hasErr) {
      showStatus('error', sr ? 'Proverite označena polja u formi.' : 'Please review the highlighted fields.');
      return;
    }

    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = sr ? 'Slanje upita...' : 'Sending inquiry...';

    if (window.location.hostname.endsWith('github.io')) {
      form.reset();
      const demoMsg = sr ? 'Demo prikaz (GitHub Pages): Forma je validirana. Za pun SQLite/email upis pokrenite FastAPI backend.' : 'Live Static Preview (GitHub Pages): Form validated cleanly. Run the FastAPI backend for full SQLite/email persistence.';
      showStatus('success', demoMsg);
      showToast(demoMsg);
      submitBtn.disabled = false;
      submitBtn.textContent = sr ? 'Pošalji upit' : 'Send Inquiry';
      return;
    }
    try {
      const resp = await fetch(`/api/inquiries?lang=${encodeURIComponent(lang)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await resp.json().catch(() => ({}));

      if (!resp.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          Object.entries(data.errors).forEach(([k, v]) => setFieldError(k, String(v)));
        }
        showStatus(
          'error',
          data.message || (sr ? 'Slanje nije uspelo. Pokušajte ponovo.' : 'Submission failed. Please try again.')
        );
        return;
      }

      form.reset();
      const refNote = data.inquiry_id ? ` (Ref: ${data.inquiry_id})` : '';
      showStatus('success', `${data.message}${refNote}`);
      showToast(data.message);
    } catch (_) {
      showStatus(
        'error',
        sr
          ? 'Mrežna greška. Pišite nam direktno na mark@angel-solutions.dev.'
          : 'Network error. Please email us directly at mark@angel-solutions.dev.'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = sr ? 'Pošalji upit' : 'Send Inquiry';
      if (origText && !submitBtn.dataset.en) submitBtn.textContent = origText;
    }
  });
}
