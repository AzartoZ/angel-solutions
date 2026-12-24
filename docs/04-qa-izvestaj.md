# QA & Performance Report: Angel Solutions — Web Development & Digital Agency

- **Slug:** `angel-solutions`
- **Datum provere:** `2026-12-24`
- **Testirani URL / build:** `http://127.0.0.1:8001` (lokalni FastAPI + Uvicorn server nad `angel-solutions`) + `uv run pytest -v` + kompletna statička i live E2E HTTP/SQLite/MIME revizija
- **Prethodni dokumenti:** `brief.md`, `design-spec.md`, `architecture.md`
- **Finalna odluka (Launch Gate):** **`GO_WITH_MINOR_NOTES`**

> Pravilo za `GO` / `GO_WITH_MINOR_NOTES`: **0 otvorenih `Critical` i 0 otvorenih `High` nalaza.**  
> Trenutno stanje: **`0 Critical`**, **`0 High`**, **`0 Medium`**, **`0 Low` otvorenih tehničkih bagova**. Zadržane su iskrene `NOT_MEASURED` / `CLIENT_PENDING` napomene za vizuelni Lighthouse pregled u pregledaču i produkcijska DNS/SMTP podešavanja.

---

## 1. Sažetak po kategorijama

| Kategorija | Status (`PASS` / `WARN` / `FAIL`) | Kratka napomena |
| :--- | :---: | :--- |
| Funkcionalnost (linkovi, forme, CTA, `mailto:`, `EN/SR`) | `PASS` | `15/15` ruta i modula vraća `200 OK`, `8/8` `#anchor` linkova ima tačne `id` ciljeve, `mailto:mark@angel-solutions.dev` klikabilan na svim mestima, live `POST /api/inquiries` (`201` sa upisom u SQLite + `data/outbox/`, `422` na neispravnom unosu, `401` na `/api/admin/inquiries`), **`10/10` `pytest` testova prošlo**. Realno slanje mejla preko SMTP/Resend je `NOT_VERIFIED` dok klijent ne unese produkcijske kredencijale (`EMAIL_PROVIDER=local` aktivan). |
| Responsive (`390px`, `768px`, `1440px`, bez horizontalnog scrolla) | `WARN` *(NOT_MEASURED uživo)* | CSS revizija potvrđuje mobile-first prelomne tačke (`980px`, `620px`), `overflow-x: clip`, gašenje bočnih Matrix `<canvas>` elemenata ispod `980px`, sve dodirne zone `>= 44px` i pristupačni mobilni drawer (`Escape` + klik van menija). Automatizovana vizuelna sesija pregledača nije bila aktivna u trenutku merenja, pa se preporučuje kratak ručni vizuelni pregled na `http://127.0.0.1:8001`. |
| Motion & `prefers-reduced-motion` | `PASS` | Hero `<h1>` i CTA nikad nemaju `opacity: 0` (0 LCP blokade); `.reveal` je progresivan (`html.js-motion`); Matrix `<canvas>` koristi `requestAnimationFrame` sa `document.hidden` pauzom i potpuno se gasi uz `@media (prefers-reduced-motion: reduce)`. |
| Performance & Core Web Vitals | `WARN` *(NOT_MEASURED uživo)* | Ukupan kompletan statički payload na disku (uključujući `og-image.webp` od `23.88 KB` i sva 3 demo sajta!) iznosi svega **`149,650 B` (`146.14 KB`)** (`index.html` = `41.44 KB`, sav CSS = `32.85 KB`, sav JS = `39.44 KB`, nula rasterskih slika na početnoj — 100% vektorski inline SVG). `LCP`/`CLS`/`INP` u Lighthouse-u označeni kao `NOT_MEASURED`. |
| Accessibility (A11y, kontrast, fokus, `alt`, labeli) | `PASS` | Tačno `1` `<h1>` po stranici (`index.html` i `privacy.html`), skip-link, svih `6/6` polja forme ima `<label for="...">` + `aria-describedby`, FAQ harmonika ima `aria-expanded` i `aria-controls`, demo modal ima `role="dialog" aria-modal="true"` i povratak fokusa, a kontrast zlatnog eyebrow teksta na belim karticama podignut sa `3.15:1` (`#aa8a2e`) na **`5.98:1` (`#7A5C12`, WCAG AA+)**. |
| Tehnički SEO & Schema.org | `PASS` | `/` ima `<title>` (`54` zn.) i `<meta name="description">` (`149` zn.); `/privacy` ima `<title>` (`55` zn.) i `<meta name="description">` (`136` zn.); prisutni `canonical`, `robots.txt`, `sitemap.xml`, `og:*` + `twitter:*` sa `1200×630` `og-image.webp` i validan `ProfessionalService` + `FAQPage` JSON-LD (isključivo potvrđeni podaci). |
| Sadržaj, dvojezičnost (`EN`/`SR`), dijakritika i placeholdere | `PASS` | `0` pojava `Lorem ipsum`, `[POPUNI]`, `MISSING_FROM_CLIENT`, `CLIENT_CONFIRM` ili inline `onclick=` atributa; učitani `Inter`, `Playfair Display` i `JetBrains Mono` sa `latin-ext` podrškom (`č ć ž š đ`), `EN | SR` perzistencija kroz `localStorage` i `?lang=en|sr`, dinamička godina u footeru (`data-current-year`). |
| Rešene sve 3 grupe mana Google Sites verzije | `PASS` | Sve 3 grupe problema iz `brief.md` §1 dokazivo rešene (vidi §4). |

---

## 2. Provereni nalazi (Issues)

`Nema otvorenih tehničkih nalaza (0 Critical, 0 High, 0 Medium, 0 Low).`  
*(Tokom interne QA revizije uklonjen je JSDoc komentar u `demos.js` koji je sadržao tekst `onclick=` i proširen je `<meta name="description">` na `privacy.html` sa `98` na `136` znakova — oba verifikovana na ponovljenom auditu.)*

---

## 3. Core Web Vitals, Build & Live Server Metrike

- **Automatski testovi (`uv run pytest -v`):** **`PASS` (`10 passed in 10.13s`)**
  - Pokriveno: `/api/health`, strogi `Content-Security-Policy` (`script-src 'self'` bez `'unsafe-inline'`), produkcijski `HSTS` i gašenje `/docs`, dvojezična `EN`/`SR` validacija, odbijanje CRLF header injection-a, XSS HTML escape u `mailer.py`, tihi honeypot, anti-XFF rate limiting (`429`), `413` body size limit, `401` `X-Admin-Token` zaštita i `image/webp` + `image/svg+xml` MIME tipovi uz `nosniff`.
- **Broken links / 404 (0 očekivano):** **`0`** (`15/15` lokalnih ruta + `8/8` `#anchor` ID-jeva verifikovano uživo na `http://127.0.0.1:8001`).
- **Console errors / LCP / CLS / INP u pregledaču:** `NOT_MEASURED` *(lokalni server aktivan na `http://127.0.0.1:8001` za trenutni pregled)*.
- **Težina početne strane na disku:** `index.html` (`41.44 KB`) + CSS (`32.85 KB`) + JS (`39.44 KB`) + `favicon.svg` (`1.22 KB`) = **`114.95 KB` ukupno** (sa `og-image.webp` i `privacy.html` ceo statički paket je `146.14 KB`).

---

## 4. Verifikacija 3 grupe problema sa Google Sites verzije (`brief.md` §1)

1. **[Platforma / Google Sites iframe & dupli scroll]** → **`PASS`**  
   - **Dokaz:** Sajt se servira direktno iz FastAPI aplikacije (`GET /`, `/privacy`, `/politika-privatnosti`, `/robots.txt`, `/sitemap.xml`) bez ikakvog Google Sites iframe omotača, belog gornjeg banera ili duplih skrol traka, uz čiste `#anchor` URL-ove.
2. **[Lažna kontakt forma i neklikabilan email]** → **`PASS`**  
   - **Dokaz:** `static/js/contact.js` šalje validiran JSON na `POST /api/inquiries` (potvrđen live `201 Created` upis `AS-20261224-294CF3` u SQLite `data/angel_solutions.db` i `data/outbox/`), dodat je obavezni checkbox saglasnosti sa linkom ka `/privacy`, a `mark@angel-solutions.dev` je klikabilan `mailto:` link u kontakt sekciji, politici privatnosti i footeru.
3. **[Izostavljeni webfontovi, SEO, kontrast, ARIA i `setInterval` Matrix petlja]** → **`PASS`**  
   - **Dokaz:** Učitani Google Fonts (`Inter`, `Playfair Display`, `JetBrains Mono`) sa `display=swap`; dodati `<meta name="description">`, Open Graph, `og-image.webp` i `ProfessionalService` + `FAQPage` JSON-LD; kontrast na belim karticama podignut na `5.98:1`; `matrix-canvas.js` prebačen na `requestAnimationFrame` sa `document.hidden` i `prefers-reduced-motion: reduce` zaštitom; svi inline event handleri u 3 demo modala zamenjeni CSP-bezbednom delegacijom događaja.

---

## 5. Preostale stavke od klijenta pre javnog produkcijskog puštanja (`CLIENT_PENDING`)

- [ ] Brza vizuelna provera uživo u Chrome-u na `http://127.0.0.1:8001` (`EN` i `SR` režim + 3 demo modala).
- [ ] Potvrditi produkcijski domen (`angel-solutions.dev`) i uneti `RESEND_API_KEY` ili SMTP parametre + jak `ADMIN_TOKEN` u produkcijski `.env` (uz očuvanje postojećih `MX`/`SPF`/`DKIM` DNS zapisa!).
- [ ] Opciono dopuniti `/privacy` pravnim podacima firme (PIB/sedište) i potvrditi da li agencija želi javni telefon / LinkedIn / GitHub linkove.

---

## 6. Sledeći korak

Projekat `angel-solutions` dobija Launch Gate odluku **`GO_WITH_MINOR_NOTES`** (`PROJECT_STATUS = ready_for_launch` u `brief.md`) i spreman je za lokalni pregled na `http://127.0.0.1:8001`, opcionu dodatnu bezbednosnu proveru na staging okruženju i produkcijsko objavljivanje po unosu `.env` parametara.
