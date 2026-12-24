# Project Brief: Angel Solutions — Web Development & Digital Agency

- **Slug:** `angel-solutions`
- **Datum kreiranja:** `2026-12-24`
- **Status projekta:** `ready_for_launch` *(QA revizija prošla sa odlukom `GO_WITH_MINOR_NOTES` — `10/10` pytest testova i live HTTP/MIME/SQLite provere prošle, 0 otvorenih tehničkih nalaza)*
- **Tržište / Jezik:** `Global & Srbija` / `EN + SR` *(dvojezični sajt sa trenutnim `EN | SR` prekidačem, `EN` podrazumevani prikaz, `SR` puna ekavica sa `latin-ext` podrškom za `č ć ž š đ`)*
- **Niša:** `web_agency` *(Web Development & Digital Agency)*
- **Grad / Država:** `Worldwide & Remote / Ceo svet (Remote)` *(fizička adresa: `MISSING_FROM_CLIENT`)*
- **Postojeći sajt:** Inicijalni Google Sites prototip
- **Izvor podataka:** Analiza i ekstrakcija izvornog HTML/CSS/JS prototipa

---

## 1. Cilj sajta i konverzija

- **Primarni cilj (1 glavna akcija):** Slanje kvalifikovanog projektnog upita kroz dvojezičnu kontakt formu (`#contact` → `POST /api/inquiries`, izbor tipa sajta: *Custom Website / Portfolio*, *E-Commerce Store*, *Landing Page*, *Custom Web App*).
- **Sekundarni cilj:** Interaktivno isprobavanje 3 ugrađena „live demo“ sajta u portfoliju (*Oak & Form / Hrast & Forma*, *Luxe Nails Studio*, *PixelHub Cafe*) koji demonstriraju sposobnost agencije za različite niše, uz direktan klikabilan email kontakt (`mailto:mark@angel-solutions.dev`).
- **Ciljna publika:**
  - Mali i srednji biznisi u Srbiji i inostranstvu (uslužne firme, saloni, zanatske radionice, ugostiteljstvo, e-commerce brendovi i startapi) koji traže moderan, brz, mobile-first ili dvojezični sajt po meri.
- **Ključni problemi Google Sites verzije koje OBAVEZNO rešavamo u redizajnu:**
  1. **[Platforma, indeksiranje i UX okvira]:** Sajt je zarobljen kao neobjavljeni `Full Page Embed` unutar trostruko ugnježdenog Google Sites sandbox `<iframe>`-a, sa belim Google Sites banerom iznad tamno-smaragdnog `#031f16` headera, duplim vertikalnim skrol trakama, slomljenim `#anchor` linkovima i nula mogućnosti za Google indeksiranje. **Rešenje:** Samostalna, brza web aplikacija servirana direktno sa sopstvenog domena/servera bez iframe omotača, sa čistim URL ankorima i kompletnim SEO fajlovima (`/robots.txt`, `/sitemap.xml`).
  2. **[Lažna kontakt forma i neklikabilan kontakt]:** Postojeća `#contact-form` samo poziva `e.preventDefault(); showToast(...); reset()` i baca svaki upit klijenta u prazno (bez backenda, baze i mejla), nema checkbox saglasnosti za privatnost ni stranicu politike privatnosti, a email `mark@angel-solutions.dev` je običan `<div>` tekst umesto klikabilnog `mailto:` linka. **Rešenje:** Pravi FastAPI + SQLite backend (`POST /api/inquiries`) sa dvojezičnom validacijom (`EN`/`SR`), honeypot zaštitom, IP rate-limitom, email/outbox isporukom, obaveznom saglasnošću povezanom sa `/privacy` (`/politika-privatnosti`) i klikabilnim `mailto:mark@angel-solutions.dev` linkom.
  3. **[Tipografija, SEO, pristupačnost i performanse animacija]:** Noviji Google Sites draft je uklonio `<link>` ka Google fontovima (`Inter`, `Playfair Display`, `JetBrains Mono`), nema `<meta name="description">`, Open Graph tagove ni `Schema.org` JSON-LD, ima `.reveal { opacity: 0 }` rizik, sitan kontrast zlatnog eyebrow teksta na belim karticama (`#aa8a2e` na `#ffffff` = `3.15:1`), dodirne zone manje od `44px`, FAQ harmoniku bez `aria-expanded` i dva `setInterval(..., 65)` Matrix `<canvas>` petlje koje rade i u pozadini i ignorišu `prefers-reduced-motion`. **Rešenje:** Učitani `latin-ext` web fontovi (`font-display: swap`), kompletan SEO + `ProfessionalService` i `FAQPage` JSON-LD, WCAG AA kontrast (`>= 4.5:1`), pun ARIA fokus/tastatura, perzistencija jezika (`localStorage` + `?lang=en|sr`) i `requestAnimationFrame` Matrix animacija sa `document.hidden` pauzom i `prefers-reduced-motion: reduce` zaštitom.

---

## 2. Obim rada (Scope)

- **Tip sajta:** Dvojezični (`EN` | `SR`) prezentacioni i konverzioni sajt digitalne agencije sa 3 interaktivna full-screen portfolio demo modala + dvojezična stranica politike privatnosti (`/privacy` i `/politika-privatnosti`) + FastAPI/SQLite backend za prijem upita.
- **Spisak stranica / sekcija (Sitemap):**
  - `/` — **Glavna stranica agencije (`EN` podrazumevano, `SR` instant prekidač + `?lang=sr`):**
    1. **Sticky Header:** Vektorski SVG grb *Angel Solutions* (smaragdni štit + zlatna krila + monogram `A`), navigacija (`About / O nama`, `Services / Usluge`, `Portfolio`, `Process / Proces`, `FAQ / Pitanja`, `Contact / Kontakt`), `EN | SR` prekidač i pristupačni mobilni drawer.
    2. **Hero & Trust Bar (`#home`):** Pulsirajući bedž, glavni `<h1>` (nikad blokiran sa `opacity: 0`), podnaslov, primarni CTA (`Start a Project / Započni projekat`) + sekundarni CTA (`View Portfolio / Pogledaj portfolio`) i 4 verifikovana brojača iz originalnog sajta (`40+`, `100%`, `24h`, `5.0`).
    3. **About & Why Choose Us (`#about`):** Kontrastna bela editorial kartica sa opisom agencije i 4 stuba vrednosti (`Unique design`, `Fast, secure & SEO-friendly`, `Bilingual & international-ready`, `Clear communication & reliable deadlines`).
    4. **Services (`#services`):** Mreža od 6 kartica usluga (`Custom Websites`, `E-Commerce`, `Landing Pages`, `Web Apps`, `Redesign & Speed`, `Maintenance & SEO`) sa inline SVG ikonicama i direktnim CTA prečicama ka formi (automatski bira odgovarajući `project_type` u kontakt formi).
    5. **Portfolio — Interactive Live Demos (`#portfolio`):** 3 kartice koje otvaraju bogate, pristupačne full-screen interaktivne demo sajtove na oba jezika (`EN`/`SR`):
       - **Demo 1:** *Oak & Form Carpentry / Hrast & Forma Stolarija* (3 SVG proizvoda sa cenama, priča o radionici, demo kontakt boks).
       - **Demo 2:** *Luxe Nails Studio* (3 standarda higijene, 3 SVG nail-art kartice, tabela cena, demo kontakt boks).
       - **Demo 3:** *PixelHub Cafe* (4 hardverske specifikacije, **interaktivna mreža od 6 PC stanica** za klik-rezervaciju uživo, 3 paketa cena, demo kontakt boks).
       - *Jasna oznaka:* Svaki demo modal u gornjoj traci nosi jasnu oznaku interaktivnog showcase prikaza i dugme „Zatraži sličan sajt / Request a similar site“ koje zatvara demo i fokusira glavnu kontakt formu.
    6. **Process (`#process`):** 4 koraka saradnje (`01 Discovery / Dogovor`, `02 Design / Dizajn`, `03 Build / Izrada`, `04 Launch / Lansiranje`).
    7. **FAQ (`#faq`):** Pristupačna ARIA harmonika sa 4 verifikovana pitanja i odgovora.
    8. **Contact (`#contact`):** Kontrastna bela kartica sa klikabilnim `mailto:mark@angel-solutions.dev`, statusom dostupnosti (`Worldwide & Remote / Ceo svet (Remote)`) i funkcionalnom formom povezanom na `POST /api/inquiries`.
    9. **Footer:** SVG logo, brzi linkovi, link ka politici privatnosti (`/privacy`), klikabilan email i dinamička aktuelna godina.
  - `/privacy` (i srpski alias `/politika-privatnosti`) — Dvojezična (`EN` | `SR`) politika privatnosti usklađena sa poljima kontakt forme, svrhom obrade i kontakt emailom `mark@angel-solutions.dev`.
  - `/robots.txt` i `/sitemap.xml` — Tehnički SEO fajlovi.
- **Van obima (Out of scope za v1):**
  - Korisnički nalozi klijenata / klijentski billing portal
  - Online kartično plaćanje paketa direktno na sajtu
  - Blog / CMS uređivački sistem
  - Zasebni produkcijski domeni za 3 demo modala (`oak-and-form`, `luxe-nails`, `pixelhub-cafe` ostaju ugrađeni interaktivni showcase modali unutar portfolija)

---

## 3. Sadržaj i podaci od klijenta

> **Pravilo:** Svi podaci ispod potiču isključivo iz verifikovanog izvornog prototipa. Nepotvrđeni podaci su označeni sa `MISSING_FROM_CLIENT` / `CLIENT_CONFIRM` i ne izmišljaju se u produkcijskom prikazu.

- **Tačan naziv agencije:** `Angel Solutions` *(podnaslov: `Web Agency` / `Web Agencija`)*
- **Kontakt podaci za glavni sajt:**
  - **Email:** `mark@angel-solutions.dev` *(verifikovano iz novijeg izvornog nacrta; napomena: stariji draft od 20.12.2026 imao je `hello@angel-solutions.dev` — `CLIENT_CONFIRM` koja adresa ima aktivan MX zapis pre produkcije)*
  - **Telefon / WhatsApp / Viber:** `MISSING_FROM_CLIENT` *(ne prikazivati lažni broj na glavnom sajtu agencije)*
  - **Fizička adresa / sedište:** `Worldwide & Remote` / `Ceo svet (Remote)` *(poštanska adresa i PIB/MB: `MISSING_FROM_CLIENT`)*
  - **Društvene mreže (GitHub / LinkedIn / Instagram):** `MISSING_FROM_CLIENT` *(bez `#` ili lažnih linkova u footeru)*
- **Statistike iz Hero Trust Bar-a:** `40+ Sites Launched`, `100% Mobile Responsive`, `24h Response Time`, `5.0 Client Rating` *(`CLIENT_CONFIRM` pre javnog oglašavanja da li vlasnik želi zadržavanje ovih brojki ili zamenu tehničkim garancijama)*
- **Brand materijali:** Verifikovan originalni inline SVG grb (smaragdni štit + zlatna krila + `A`) i paleta tamnog smaragda (`#031f16`, `#052e20`, `#0a4d36`) i metalik zlata (`#d4af37`, `#f3e5ab`).
- **Ton komunikacije:**
  - `EN`: Moderan, koncizan, međunarodni B2B agencijski engleski.
  - `SR`: Prirodan, jasan poslovan srpski (ekavica, persiranje klijentu, puna dijakritika `č ć ž š đ`).

---

## 4. Tehnički izbor i integracije

- **Izabrani stack:** Python 3.12 (`uv`) + **FastAPI** + **Uvicorn** + **SQLite** + modularni **HTML5 + CSS3 (`tokens.css`, `styles.css`) + Vanilla ES Modules (`i18n.js`, `matrix-canvas.js`, `demos.js`, `contact.js`, `main.js`)**. Detalji u `architecture.md`.
- **Potrebne integracije:**
  - `POST /api/inquiries` (server-side Pydantic v2 validacija sa porukama na `EN` ili `SR` prema aktivnom jeziku, CRLF/XSS zaštita, honeypot, sliding-window IP rate limit, upis u SQLite `data/angel_solutions.db` i Resend/SMTP/`local_outbox` email adapter).
  - Klikabilan `mailto:mark@angel-solutions.dev`.
  - Strukturirani podaci `Schema.org` (`ProfessionalService` + `FAQPage` JSON-LD) i Open Graph kartica (`static/media/og-image.webp`, `1200×630`).
- **3D / napredni motion:** `subtle-css-js` — optimizovani dual Matrix code-rain `<canvas>` (`requestAnimationFrame`, pauza kad je tab skriven, isključen uz `prefers-reduced-motion: reduce`), suptilni scroll reveal (`transform`/`opacity` bez blokiranja LCP-a) i interaktivni portfolio demo modali.
- **Hosting / domen / deploy:** Ciljni domen `https://angel-solutions.dev` (`CLIENT_CONFIRM`); pripremljeni `Dockerfile`, `nginx.conf.example` i `_headers.example` u `deploy/`, lokalni preview na `http://127.0.0.1:8001`.

---

## 5. Kriterijumi prihvatanja (Definition of Done)

- [ ] Sve 3 grupe problema Google Sites verzije (uklanjanje iframe omotača/duplog skrola, prava backend kontakt forma + `mailto:`, kao i webfontovi + SEO + WCAG kontrast + ARIA + `prefers-reduced-motion`) su dokazivo rešene.
- [ ] Sajt i sva 3 demo modala rade besprekorno i bez horizontalnog skrola na `390px`, `768px` i `1440px`.
- [ ] `EN | SR` prekidač menja kompletan interfejs, placeholdere, demo modale, `<html lang>`, `<title>` i `<meta name="description">`, i pamti izbor u `localStorage` / `?lang=`.
- [ ] `POST /api/inquiries` prolazi sve `pytest` sigurnosne i funkcionalne testove (validacija, CRLF, XSS escape, honeypot, rate-limit, `413` body limit, `401` admin zaštita).
- [ ] QA revizija je potvrdila odluku `GO` ili `GO_WITH_MINOR_NOTES` u `qa-report.md` (0 `Critical` i 0 `High` nalaza).

---

## 6. Otvorena pitanja za klijenta (ne blokiraju izradu MVP-a)

- [ ] **Domen i produkcijski email (`CLIENT_CONFIRM`):** Potvrditi da li je primarni domen `angel-solutions.dev` i da li upiti treba da stižu na `mark@angel-solutions.dev` ili `hello@angel-solutions.dev`.
- [ ] **Dodatni kontakt kanali (`MISSING_FROM_CLIENT`):** Da li agencija želi javni broj telefona / WhatsApp / Cal.com link za zakazivanje poziva i linkove ka GitHub/LinkedIn profilu?
- [ ] **Pravni podaci i Trust metrike (`CLIENT_CONFIRM`):** Potvrditi pun pravni naziv / PIB za `/privacy` i aktuelnost metrika u Hero sekciji (`40+ Sites Launched`, `5.0 Client Rating`).
