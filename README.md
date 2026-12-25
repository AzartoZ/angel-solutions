# Angel Solutions — Web Development & Digital Agency

Bilingual (`SR` | `EN`) digital agency web application featuring an instant language switcher, live portfolio links (*VALKYR GT-01*, *SOKO R-01*, and *Royal Dental Novi Sad* redesign study), transparent service packages (`Starter`, `Business`, `Premium`), WCAG 2.1 AA/AAA design tokens, `/llms.txt` structured agency profile, strict CSP headers, and a **Python 3.12 + FastAPI + SQLite** backend for project inquiries.

> ### Live Preview (GitHub Pages)
> - **Interactive Frontend Preview:** **[https://azartoz.github.io/angel-solutions/](https://azartoz.github.io/angel-solutions/)**

---

## Technical & Design Documentation (`./docs/`)

| Document | Contents |
| :--- | :--- |
| **[`01-projektni-brief.md`](./docs/01-projektni-brief.md)** | Project scope, conversion goals, bilingual sitemap, and acceptance criteria |
| **[`02-dizajn-sistem.md`](./docs/02-dizajn-sistem.md)** | Emerald & Brushed Gold design tokens, WCAG contrast matrix, typography, and motion spec |
| **[`03-tehnicka-arhitektura.md`](./docs/03-tehnicka-arhitektura.md)** | FastAPI + SQLite architecture, REST API contracts, security headers, and deployment plan |
| **[`04-qa-izvestaj.md`](./docs/04-qa-izvestaj.md)** | Automated `pytest`, E2E verification, payload metrics, and release checklist |

---

## Key Engineering Highlights

- **Zero-Framework Bilingual Frontend (`SR | EN`):** Instant language switching across UI copy, form validation, meta tags, and legal links (`localStorage` + `?lang=sr|en` + browser locale detection), built with safe DOM-only ES Modules (zero `innerHTML` sinks).
- **Verified Live Portfolio & Transparent Packages:** Direct links to live showcase projects (*VALKYR GT-01* 3D WebGL Studio and *SOKO R-01* Telemetry Moto Atelier), a clearly labeled *Royal Dental* redesign study modal, and clear Starter / Business / Premium tiers.
- **SEO & Structured Discovery:** Schema.org `ProfessionalService` + `OfferCatalog` + `FAQPage` JSON-LD, `robots.txt`, `sitemap.xml`, and `/llms.txt`.
- **Hardened FastAPI + SQLite Backend:** Pydantic v2 bilingual validation, CRLF header-injection defense, HTML-escaped email outbox/SMTP/Resend adapter (`Reply-To`), silent honeypot, anti-spoof sliding-window IP rate limiting, `32 KB` streaming body limit, `script-src 'self'` CSP, COOP, and security headers preserved even on unhandled 500 responses.

---

## Local Development & Testing

```powershell
uv sync --python 3.12
uv run pytest -v
uv run uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload
```
