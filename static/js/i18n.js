/**
 * Bilingual (SR | EN) manager with URL (?lang=sr|en), localStorage persistence,
 * browser locale detection, and safe DOM-only text/attribute updates.
 */
const STORAGE_KEY = 'angel_solutions_lang';

const PAGE_META = {
  home: {
    en: {
      title: 'Angel Solutions | Web Development & Digital Agency',
      desc: 'Angel Solutions builds fast, mobile-first custom websites, 3D web studios, landing pages, and web apps in Serbian & English. Reply within 24h.'
    },
    sr: {
      title: 'Angel Solutions | Izrada Sajtova po Meri & Web Agencija',
      desc: 'Angel Solutions izrađuje brze, mobile-first poslovne sajtove, 3D web studije, landing stranice i web aplikacije po meri. Paketi od 300 €. Odgovor za 24h.'
    }
  },
  privacy: {
    en: {
      title: 'Privacy Policy | Angel Solutions Web Development Agency',
      desc: 'Read the Angel Solutions Privacy Policy covering personal data collection, inquiry handling, anti-spam protection, and your data rights.'
    },
    sr: {
      title: 'Politika Privatnosti | Angel Solutions Web Agencija',
      desc: 'Pročitajte politiku privatnosti agencije Angel Solutions: obrada podataka iz projektnih upita, zaštita od spama i vaša prava korisnika.'
    }
  }
};

let currentLang = 'en';
const listeners = new Set();

export function getLang() {
  return currentLang;
}

export function onLangChange(fn) {
  listeners.add(fn);
}

export function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = (params.get('lang') || '').toLowerCase();
  if (queryLang === 'sr' || queryLang === 'en') {
    return queryLang;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'sr' || saved === 'en') {
      return saved;
    }
  } catch (_) {
    // Ignore storage restriction
  }
  const browserLang = (navigator.language || '').toLowerCase();
  if (browserLang.startsWith('sr') || browserLang.startsWith('hr') || browserLang.startsWith('bs')) {
    return 'sr';
  }
  return 'en';
}

export function applyLanguage(lang, { persist = true } = {}) {
  const next = lang === 'sr' ? 'sr' : 'en';
  currentLang = next;
  document.documentElement.lang = next;

  const pageType = document.body.dataset.page === 'privacy' ? 'privacy' : 'home';
  const meta = PAGE_META[pageType][next];
  if (meta) {
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.desc);
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === next;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('[data-en][data-sr]').forEach((el) => {
    el.textContent = el.getAttribute(`data-${next}`);
  });

  document.querySelectorAll('[data-en-ph][data-sr-ph]').forEach((el) => {
    el.setAttribute('placeholder', el.getAttribute(`data-${next}-ph`));
  });

  document.querySelectorAll('[data-en-href][data-sr-href]').forEach((el) => {
    el.setAttribute('href', el.getAttribute(`data-${next}-href`));
  });

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      // Ignore storage restriction
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState({}, '', url.toString());
  }

  listeners.forEach((fn) => fn(next));
}

export function initI18n() {
  const initial = resolveInitialLang();
  applyLanguage(initial, { persist: false });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang, { persist: true });
    });
  });
}
