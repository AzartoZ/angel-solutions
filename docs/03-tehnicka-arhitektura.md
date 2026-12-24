# Architecture & Deploy Plan: Angel Solutions — Web Development & Digital Agency

- **Slug:** `angel-solutions`
- **Datum:** `2026-12-24`
- **Izvor:** `brief.md`
- **Repo / App folder (`APP_PATH`):** `angel-solutions`
- **Lokalni razvojni port:** `http://127.0.0.1:8001`
- **Status (`ARCH_STATUS`):** `implemented`

---

## 1. Tech Stack i obrazloženje

- **Frontend:** Modularni **HTML5 + CSS3** (`tokens.css`, `styles.css`, mobile-first, WCAG AA kontrast, `Inter` + `Playfair Display` + `JetBrains Mono` sa `latin-ext` podrškom) + **Vanilla ES Modules** (`i18n.js`, `matrix-canvas.js`, `demos.js`, `contact.js`, `main.js`).
- **Backend / API:** **Python 3.12** (`uv`) + **FastAPI** + **Uvicorn** + **Pydantic v2** (dvojezična `EN`/`SR` server-side validacija, CRLF i XSS zaštita, honeypot, sliding-window IP rate limiter, ASGI limit veličine tela zahteva, HTTP security headeri).
- **Baza / Storage:** **SQLite** (`data/angel_solutions.db` u WAL režimu, isključivo parametrizovani SQL upiti) za čuvanje projektnih upita (`project_inquiries`).
- **Email / Forme servis:** `app/mailer.py` sa podrškom za **Resend API**, **SMTP** i bezbedni lokalni `data/outbox/` JSON fallback (`EMAIL_PROVIDER=local` podrazumevano u lokalu), uz obavezni `Reply-To` (bez lažiranja `From:` domena).
- **Hosting / Deploy:** Docker / Linux VPS iza Nginx reverse proxy-ja ili Python PaaS (Render / Fly.io / Hetzner + Cloudflare SSL/DNS).
- **Zašto baš ovaj stack:** Na mašini su dostupni `uv` i Python 3.12 (bez `node`/`npm` toolchain-a). FastAPI + SQLite + čisti ES moduli daju nulti JS framework overhead, trenutno prebacivanje `EN`/`SR` jezika, pravu perzistenciju upita umesto lažnog Google Sites toast-a i strogu serversku bezbednost.

---

## 2. Struktura koda i razgraničenje vlasništva fajlova

```text
angel-solutions/
├── pyproject.toml                   # [backend-sloj] Python 3.12 + uv zavisnosti
├── .env.example                     # [backend-sloj] Dokumentovane env varijable (bez tajni)
├── .gitignore                       # [backend-sloj] Ignoriše .venv, .env, data/*.db, data/outbox/
├── README.md                        # [dokumentacija] Uputstvo za pokretanje i testove
├── data/                            # [runtime] SQLite baza (angel_solutions.db) i data/outbox/
├── app/                             # [backend-sloj] FastAPI aplikacija
│   ├── __init__.py
│   ├── main.py                      # Rute (/, /privacy, /politika-privatnosti, /robots.txt, /sitemap.xml, /api/*, /static)
│   ├── config.py                    # Env konfiguracija (podrazumevani port 8001)
│   ├── database.py                  # SQLite tabela project_inquiries
│   ├── schemas.py                   # Pydantic v2 šema InquiryRequest (EN/SR poruke, CRLF zaštita)
│   ├── security.py                  # SecurityHeadersMiddleware, BodySizeLimitMiddleware, RateLimiter, Admin auth
│   ├── mailer.py                    # Resend / SMTP / local_outbox email adapter
│   └── agency_data.py               # Verifikovani dvojezični podaci agencije, 6 usluga, 3 demo projekta i 4 FAQ stavke
├── tests/                           # [test-sloj] Pytest + FastAPI TestClient testovi
│   └── test_api.py
├── deploy/                          # [infra-sloj] Produkcijski deploy šabloni
│   ├── Dockerfile
│   ├── nginx.conf.example
│   └── _headers.example
└── static/                          # [frontend-sloj] Kompletan klijentski interfejs i statički resursi
    ├── index.html                   # Glavna stranica (EN/SR, SEO, OG, Schema.org ProfessionalService + FAQPage)
    ├── privacy.html                 # Dvojezična stranica politike privatnosti (/privacy i /politika-privatnosti)
    ├── robots.txt
    ├── sitemap.xml
    ├── favicon.svg                  # Vektorski Angel Solutions smaragdno-zlatni štit
    ├── css/
    │   ├── tokens.css               # Design tokeni (:root boje, fontovi, spacing, senke, fokus)
    │   └── styles.css               # Layout, komponente, demo modali, responsive, prefers-reduced-motion
    ├── js/
    │   ├── i18n.js                  # EN/SR prevodi, URL/localStorage perzistencija, meta/lang sinhronizacija
    │   ├── matrix-canvas.js         # rAF Matrix code-rain sa visibility pause i reduced-motion zaštitom
    │   ├── demos.js                 # 3 interaktivna portfolio demo modala (Oak & Form, Luxe Nails, PixelHub 6-PC grid)
    │   ├── contact.js               # Validacija i fetch ka POST /api/inquiries
    │   └── main.js                  # Header/mobile drawer, brojači, ARIA FAQ harmonika, prečice sa usluga/demoa
    └── media/
        └── og-image.webp            # 1200x630 Open Graph kartica brenda
```

---

## 3. API / Backend ugovori

### 3.1 `GET /api/health`
- Vraća `200 OK`: `{ "ok": true, "service": "angel-solutions-api", "status": "healthy", "db": "ok" }`.

### 3.2 `GET /api/agency`
- Vraća verifikovane podatke agencije (`email: "mark@angel-solutions.dev"`, `availability`, 6 usluga, 3 demo showcase projekta, 4 koraka procesa i 4 FAQ pitanja na `EN` i `SR`).

### 3.3 `POST /api/inquiries`
- **Namena:** Prijem projektnog upita sa glavne kontakt forme.
- **Payload (JSON):**
  ```json
  {
    "name": "Jane Cooper",
    "email": "jane@company.com",
    "project_type": "custom",
    "message": "We need a bilingual website for our architecture studio.",
    "lang": "en",
    "consent": true,
    "website": ""
  }
  ```
- **Dozvoljene vrednosti:**
  - `project_type`: `"custom"` | `"shop"` | `"landing"` | `"app"` | `"redesign"` | `"maintenance"`
  - `lang`: `"en"` | `"sr"` (određuje jezik poruke potvrde i validacionih grešaka)
- **Spam i bezbednost:** `website` honeypot (tihi `201 Created` bez upisa u bazu), IP sliding-window rate limit (`5` zahteva / `600s` → `429`), CRLF zabrana, limit tela `32 KB` (`413`), `consent === true`.
- **Odgovori:**
  - `201 Created`: `{ "ok": true, "inquiry_id": "AS-YYYYMMDD-XXXXXX", "message": "..." }`
  - `422 Unprocessable Entity`: `{ "ok": false, "error": "validation_error", "message": "...", "errors": { ... } }`
  - `429 Too Many Requests`: `{ "ok": false, "error": "rate_limited", "message": "..." }`

### 3.4 `GET /api/admin/inquiries`
- Zaštićen `X-Admin-Token` zaglavljem (`secrets.compare_digest`); vraća `401 Unauthorized` bez validnog tokena i `Cache-Control: no-store`.

---

## 4. Environment Variables (`.env.example`)

| Promenljiva | Gde se koristi | Opis | Obavezna |
| :--- | :--- | :--- | :---: |
| `APP_ENV` | Backend | `development` ili `production` | Da |
| `APP_HOST` | Backend | Host bind (`127.0.0.1` lokalno) | Ne |
| `APP_PORT` | Backend | Port (`8001` podrazumevano) | Ne |
| `PUBLIC_SITE_URL` | SEO / Backend | Kanonski URL (`https://angel-solutions.dev`) | Da |
| `DATABASE_PATH` | Backend | Putanja SQLite baze (`data/angel_solutions.db`) | Da |
| `CONTACT_TO_EMAIL` | Mailer | Prijemni email (`mark@angel-solutions.dev`) | Da |
| `EMAIL_PROVIDER` | Mailer | `local`, `resend` ili `smtp` | Da |
| `MAIL_FROM` | Mailer | Verifikovana pošiljalac adresa (`noreply@angel-solutions.dev`) | Da |
| `RESEND_API_KEY` | Mailer | API ključ za Resend (ako je `EMAIL_PROVIDER=resend`) | Opciono |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Mailer | SMTP parametri (ako je `EMAIL_PROVIDER=smtp`) | Opciono |
| `ADMIN_TOKEN` | Security | Tajni token za `GET /api/admin/inquiries` | Da (u prod) |
| `TRUST_PROXY_HEADERS` / `TRUSTED_PROXY_IPS` | Security | Isključeno lokalno (`false`); uključiti samo iza Nginxa/Cloudflare-a | Ne |

---

## 5. Osnovna bezbednost & HTTP headers (Baseline)

- [ ] Eksplicitna registracija MIME tipova (`image/webp`, `image/svg+xml`, `video/webm`, `model/gltf-binary`) pre `StaticFiles`
- [ ] `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- [ ] Strogi `Content-Security-Policy` (`default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'self'`)
- [ ] `Strict-Transport-Security` uključen u produkciji / preko HTTPS-a
- [ ] Isključeni `/docs`, `/redoc` i `/openapi.json` kada je `APP_ENV=production`

---

## 6. Deploy, DNS, Backup i Rollback

- **Lokalno pokretanje:** `uv run uvicorn app.main:app --host 127.0.0.1 --port 8001`
- **Automatski testovi:** `uv run pytest -v`
- **Produkcija URL (ciljni):** `https://angel-solutions.dev` (`CLIENT_CONFIRM`)
- **DNS napomena:** Pri povezivanju `A` / `CNAME` zapisa za `@` i `www`, **nikada ne menjati niti brisati postojeće `MX`, `SPF` (`TXT`), `DKIM` i `DMARC` zapise** domena `angel-solutions.dev`!
- **Backup & Rollback:** Dnevni SQLite online backup (`sqlite3 data/angel_solutions.db ".backup ..."`), čuvanje prethodnog Docker image taga za trenutni rollback u roku od `< 60s`.
