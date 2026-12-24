# Design & Motion Spec: Angel Solutions — Web Development & Digital Agency

- **Slug:** `angel-solutions`
- **Datum:** `2026-12-24`
- **Izvor:** `brief.md`, `architecture.md`
- **Status:** `ready_for_build`

---

## 1. Vizuelni pravac

- **Utisak / karakter brenda (3 prideva):** `prefinjen, inženjerski precizan, uverljiv`
- **Koncept („Emerald & Brushed Gold Digital Atelier“):**
  Zadržavamo autentični vizuelni identitet originalnog *Angel Solutions* sajta — duboka smaragdna pozadina (`#031f16` → `#052e20`) sa akcentima od brušenog zlata (`#d4af37` / `#f3e5ab`), suptilnim bočnim kod-kiša (`Matrix`) platnima i dve visoko-kontrastne bele editorial kartice (`#about` i `#contact`) koje stvaraju vizuelni ritam i fokusiraju pažnju na poverenje i konverziju.
- **Pravilo prvih 5 sekundi (iznad pregiba):**
  Posetilac odmah vidi: (1) *ko smo* (`Angel Solutions — Web Agency / Web Agencija`), (2) *šta radimo* (`We Craft Websites That Turn Visitors Into Clients` / `Pravimo sajtove koji pretvaraju posetioce u klijente`), (3) *instant izbor jezika* (`EN | SR`) i (4) *jasnu akciju* (`Start a Project` + `View Portfolio` ka 3 živa demo sajta).
- **Šta izbegavamo (Anti-slop & ispravke Google Sites mana):**
  - Bez generičkih ljubičastih SaaS gradijenata i bez belog Google Sites iframe okvira/duplih skrol traka.
  - Bez bledog zlatnog teksta `#aa8a2e` na belim karticama (imao je kontrast `3.15:1` — zamenjen WCAG AA sigurnom nijansom `--gold-on-light: #7A5C12` sa kontrastom `5.98:1`).
  - Bez `opacity: 0` na Hero `<h1>`, podnaslovu i CTA dugmadima (nula LCP blokade).
  - Bez dodirnih elemenata manjih od `44×44px`.

---

## 2. Design Tokens (`static/css/tokens.css`)

### Boje (svaki tekst/pozadina par verifikovan na WCAG AA >= 4.5:1)

| Token | Hex / Vrednost | Namena | Proveren kontrast |
| :--- | :--- | :--- | :--- |
| `--emerald-950` | `#031F16` | Glavna tamna pozadina i tekst na zlatnim CTA dugmadima | `16.4:1` sa `#FFFFFF`; `8.42:1` na `#D4AF37` (AAA) |
| `--emerald-900` | `#052E20` | Sekundarna smaragdna površina i portfolio kartice | `14.1:1` sa `#FFFFFF` (AAA) |
| `--emerald-800` | `#0A4D36` | Kartice usluga, procesa, FAQ i aktivni hover slojevi | `9.45:1` sa `#FFFFFF` (AAA) |
| `--emerald-700` | `#0E6346` | Suptilni okviri i aktivna stanja | — |
| `--gold-500` | `#D4AF37` | Primarni zlatni CTA, aktivni okviri i akcenti na tamnom | `8.42:1` sa `#031F16` (AAA) |
| `--gold-300` | `#F3E5AB` | Svetlo zlato za eyebrow i brojače **isključivo na tamnoj pozadini** | `14.15:1` na `#031F16` / `7.92:1` na `#0A4D36` (AAA) |
| `--gold-on-light` | `#7A5C12` | **WCAG AA zlato za tekst/eyebrow na belim karticama** (`#about`, `#contact`) | `5.98:1` na `#FFFFFF` / `5.54:1` na `#F4F7F5` (AA+) |
| `--white` | `#FFFFFF` | Glavni tekst na tamnom + pozadina `#about` i `#contact` kartica | — |
| `--off-white` | `#F4F7F5` | Unutrašnji boksevi i polja forme na belim karticama | — |
| `--text-muted` | `#C5D8D0` | Sekundarni tekst na tamnoj smaragdnoj pozadini | `11.8:1` na `#031F16` / `6.60:1` na `#0A4D36` (AA+/AAA) |
| `--text-dark` | `#0E221A` | Primarni tekst na belim karticama | `16.2:1` na `#FFFFFF` (AAA) |
| `--text-dark-muted` | `#3D564C` | Sekundarni tekst i opisi na belim karticama | `7.64:1` na `#FFFFFF` / `7.08:1` na `#F4F7F5` (AAA) |
| `--color-error` | `#B42318` | Poruka greške u formi (na beloj kartici) | `6.12:1` na `#FFFFFF` (AA+) |
| `--color-error-bg` | `#FEF3F2` | Pozadina poruke o grešci | — |
| `--color-success` | `#0F6A36` | Potvrda uspešno poslatog upita | `6.48:1` na `#FFFFFF` (AA+) |
| `--color-success-bg` | `#ECFDF3` | Pozadina potvrde uspeha | — |

```css
:root {
  --emerald-950: #031F16;
  --emerald-900: #052E20;
  --emerald-800: #0A4D36;
  --emerald-700: #0E6346;
  --gold-500: #D4AF37;
  --gold-300: #F3E5AB;
  --gold-600: #AA8A2E;
  --gold-on-light: #7A5C12;
  --white: #FFFFFF;
  --off-white: #F4F7F5;
  --text-muted: #C5D8D0;
  --text-dark: #0E221A;
  --text-dark-muted: #3D564C;
  --border-gold: rgba(212, 175, 55, 0.34);
  --border-light: #CFDCD6;
  --color-error: #B42318;
  --color-error-bg: #FEF3F2;
  --color-success: #0F6A36;
  --color-success-bg: #ECFDF3;

  --font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --font-display: 'Playfair Display', Georgia, 'Times New Roman', serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  --header-height: 76px;
  --container-max: 1160px;
  --container-pad: clamp(1rem, 4vw, 1.75rem);
  --section-space: clamp(3.25rem, 6.5vw, 5.25rem);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --shadow-soft: 0 16px 40px rgba(0, 0, 0, 0.34);
  --shadow-gold: 0 8px 24px rgba(212, 175, 55, 0.28);
  --focus-ring: 0 0 0 3px rgba(243, 229, 171, 0.55);
  --focus-ring-light: 0 0 0 3px rgba(14, 99, 70, 0.38);
}
```

### Tipografija i SR dijakritika
- **Google Fonts import (`font-display: swap`, `latin` + `latin-ext`):**
  - `Inter` (`400, 500, 600, 700, 800`) — glavni UI i tekst (puna podrška za `č ć ž š đ Č Ć Ž Š Đ`)
  - `Playfair Display` (`600, 700`) — editorial naslovi u Oak & Form i Luxe Nails showcase demoima
  - `JetBrains Mono` (`500, 700`) — brojevi koraka `01–04`, PixelHub demo i Matrix tokeni
- **Tipografska skala:**
  - `H1`: `clamp(2.15rem, 4.8vw, 3.6rem)` (`line-height: 1.12`, `font-weight: 800`)
  - `H2`: `clamp(1.65rem, 3.2vw, 2.35rem)` (`line-height: 1.2`, `font-weight: 800`)
  - `H3`: `clamp(1.08rem, 1.8vw, 1.25rem)` (`font-weight: 700`)
  - `Body`: `1rem` (`16px`, `line-height: 1.65`)

---

## 3. Struktura stranica i sekcija (Wireframe redosled)

### `/` — Glavna stranica (`static/index.html`)
1. **Skip Link + Scroll Progress Bar + Dual Matrix Canvases:** Skip-link (`Skip to main content / Preskočite na sadržaj`), zlatna gornja linija progresa (`3px`) i levo/desno `<canvas>` platno (`190px`, skriveno na ekranima `< 900px` radi čistoće teksta i baterije na telefonu!).
2. **Fixed Header (`76px`):** Vektorski Angel Solutions štit + naziv, 6 navigacionih linkova, `EN | SR` prekidač (`min-height: 44px`), primarni mini-CTA (`Start a Project / Započni projekat`) i na mobilnom `<button class="hamburger-btn">` (`44×44px`, `aria-expanded`, `Escape` zatvaranje).
3. **Hero & Trust Bar (`#home`):** Pulsirajući bedž, `<h1>` (odmah vidljiv bez `opacity: 0`), podnaslov, 2 glavna CTA dugmeta (`#contact` i `#portfolio`) i 4 kartice metrika (`40+`, `100%`, `24h`, `5.0`).
4. **About (`#about` — Bela kartica `.surface-white`):** 2 kolone (`1.2fr / 1fr` na desktopu, `1` kolona ispod `860px`): opis agencije levo + boks `Why Choose Us / Zašto izabrati nas` sa 4 stavke desno.
5. **Services (`#services`):** `3×2` grid (`2×3` na `768px`, `1` kolona na `390px`) — 6 kartica sa SVG ikonicama i klikabilnim akcionim linkom koji skroluje na `#contact` i automatski bira tip projekta u `<select id="c-type">`.
6. **Portfolio & 3 Interactive Live Demo Modals (`#portfolio`):** 3 kartice (`Oak & Form`, `Luxe Nails Studio`, `PixelHub Cafe`) koje otvaraju pristupačni full-screen `<div id="demo-modal" role="dialog" aria-modal="true">` sa zaključanim skrolom pozadine, povratkom fokusa, `Escape` zatvaranjem, interaktivnim akcijama (uključujući 6 PC stanica u PixelHub-u) i CTA dugmetom „Request a site like this / Zatražite sličan sajt“.
7. **Process (`#process`):** `4` kartice koraka (`01`–`04`) u 4 kolone (`2×2` na tabletu, `1` kolona na mobilnom).
8. **FAQ (`#faq`):** `4` harmonika pitanja sa `<button aria-expanded="false" aria-controls="faq-panel-N">` i glatkim otvaranjem.
9. **Contact (`#contact` — Bela kartica `.surface-white`):** Levo direktan klikabilan `mailto:mark@angel-solutions.dev`, status dostupnosti i garantovano vreme odgovora (`24h`); desno forma povezana na `POST /api/inquiries` (`name`, `email`, `project_type` sa svih 6 opcija, `message`, `consent` checkbox sa linkom ka `/privacy`, skriveni `website` honeypot i status baner za `loading`/`error`/`success`).
10. **Footer:** SVG grb, brzi linkovi (`min-height: 44px`), link ka `/privacy`, klikabilan `mark@angel-solutions.dev` i dinamička godina (`data-current-year`).

### `/privacy` (`/politika-privatnosti` — `static/privacy.html`)
- Isti header (sa aktivnim `EN | SR` prekidačem!), čista bela editorial kartica sa kompletnom politikom privatnosti na oba jezika (koje podatke forma prikuplja, svrha obrade, čuvanje u bazi, prava korisnika na uvid i brisanje putem `mark@angel-solutions.dev`), i footer sa povratkom na početnu.

---

## 4. Komponente i stanja (States)

- **Dugmad (`.btn-gold`, `.btn-outline`, `.btn-preview`):** `min-height: 44px`; `default`, `hover` (`translateY(-2px)` + zlatni odsjaj), `active` (`translateY(0)`), `:focus-visible` (jasni `3px` prsten), `disabled` (`opacity: 0.6`, `cursor: not-allowed`).
- **Polja forme (`.form-control`):** Eksplicitni `<label for="...">`, `min-height: 46px`, `:focus-visible` sa smaragdnim fokus prstenom, `.is-invalid` (`border-color: var(--color-error)` + poruka ispod polja u `aria-live="polite"`), `loading` spinner na submit dugmetu, `success` kartica sa ID-jem primljenog upita (`AS-YYYYMMDD-...`).
- **Modal (`#demo-modal`) i Mobile Drawer:** Focus management (fokus prelazi na dugme za zatvaranje pri otvaranju i vraća se na okidač po zatvaranju), zatvaranje na `Escape`, klik na backdrop i klik na navigacioni link.

---

## 5. Motion Spec (Funkcionalni pokret)

| Element | Trigger | Efekat | Trajanje / Easing | `prefers-reduced-motion` pravilo |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1, bedž i CTA | Initial paint | **Odmah vidljivi (`opacity: 1`)** | `0ms` | Uvek odmah vidljivi (0 LCP blokade) |
| Bočni Matrix `<canvas>` | `requestAnimationFrame` (`>= 900px`) | Padajući kod-tokeni (`15 fps` throttle u rAF + `document.hidden` pauza) | Kontinuirano dok je tab aktivan | **Potpuno zaustavljen i skriven** |
| Sekcije ispod pregiba (`html.js-motion .reveal`) | `IntersectionObserver` (`once: true`) | `opacity: 0 -> 1`, `translateY(16px -> 0)` | `500ms cubic-bezier(0.22, 1, 0.36, 1)` | Bez skrivanja i translacije (`opacity: 1; transform: none`) |
| Brojači u Trust Bar-u | `IntersectionObserver` (`once: true`) | Interpolacija broja `0 -> ciljna vrednost` | `900ms cubic-out` | Trenutni prikaz ciljne vrednosti |
| Kartice i dugmad | Hover / Focus | `translateY(-3px)` + promena okvira | `180ms ease` | Samo promena boje okvira bez pomeranja |
| Demo Modal / FAQ / Mobile Drawer | Click / `Escape` | Opacity + suptilan `translateY` | `220ms ease-out` | Trenutni prikaz bez animacije |

---

## 6. Slike i medijski zahtevi

- Svi logotipi, ikonice usluga i ilustracije u 3 demo modala su čisti optimizovani **inline SVG** elementi (`aria-hidden="true"` za dekorativne, `role="img"` za grb).
- Generisana namenska `static/media/og-image.webp` (`1200×630`, `< 80 KB`) u smaragdno-zlatnom identitetu za deljenje linka na društvenim mrežama i aplikacijama za poruke, plus `static/favicon.svg`.
