# Angel Solutions — Web Development & Digital Agency

Bilingual (`EN` | `SR`) digital agency web application featuring an instant language switcher, 3 interactive live portfolio demo modals (*Oak & Form Carpentry*, *Luxe Nails Studio*, *PixelHub Cafe*), WCAG 2.1 AA/AAA design tokens, strict CSP headers, and a **Python 3.12 + FastAPI + SQLite** backend for project inquiries.

> ### 🌐 Live Preview (GitHub Pages)
> - **Interactive Frontend Preview:** **[https://azartoz.github.io/angel-solutions/](https://azartoz.github.io/angel-solutions/)**

---

## Technical & Design Documentation (`./docs/`)

| Document | Contents |
| :--- | :--- |
| **[`01-projektni-brief.md`](./docs/01-projektni-brief.md)** | Project scope, conversion goals, bilingual sitemap, and acceptance criteria |
| **[`02-dizajn-sistem.md`](./docs/02-dizajn-sistem.md)** | Emerald & Brushed Gold design tokens, WCAG contrast matrix, typography, and motion spec |
| **[`03-tehnicka-arhitektura.md`](./docs/03-tehnicka-arhitektura.md)** | FastAPI + SQLite architecture, REST API contracts, security headers, and deployment plan |
| **[`04-qa-izvestaj.md`](./docs/04-qa-izvestaj.md)** | Automated `pytest` (`10/10 PASSED`), E2E verification, payload metrics, and release checklist |

---

## Key Engineering Highlights

- **Zero-Framework Bilingual Frontend (`EN | SR`):** Instant language switching across UI copy, form validation, meta tags, and all 3 interactive showcase modals (`localStorage` + `?lang=en|sr`), powered by clean Vanilla ES Modules (`~115 KB` total homepage payload).
- **Performance & Accessibility:** `requestAnimationFrame` Matrix `<canvas>` with background-tab pausing and full `@media (prefers-reduced-motion: reduce)` shutdown, ARIA accordion & modal focus management, and verified WCAG AA+ contrast (`>= 4.5:1`).
- **Hardened FastAPI + SQLite Backend:** Pydantic v2 bilingual validation, CRLF header-injection defense, HTML-escaped email outbox/SMTP/Resend adapter (`Reply-To`), silent honeypot, anti-spoof sliding-window IP rate limiting, `32 KB` streaming body limit, and `script-src 'self'` CSP.

---

## Local Development & Testing

```powershell
uv sync --python 3.12
uv run pytest -v
uv run uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload
```
