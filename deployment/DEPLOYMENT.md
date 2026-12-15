# AVR HOMES — Production Deployment & Domain Mapping Guide

## 1. Hosting & Runtime Requirements

This repository runs as a unified full-stack Node.js 22+ Express + React/Vite application (`server.ts`) on port `3000`:

```bash
npm install
npm run build
npm start
```

### Deploying to cPanel (Application Manager)

1. Place the application files in a folder outside `public_html` (e.g., `/home1/<user>/avrhomes`).
2. `npm run build` outputs:
   - `dist/` — compiled React/Vite client assets
   - `app.js` — standalone CommonJS Phusion Passenger startup bundle (`express`, `dotenv`, and `pg` bundled in; no `node_modules` needed at runtime)
3. In cPanel **Application Manager**:
   - Register the application pointing to your folder (e.g., `avrhomes`).
   - cPanel Phusion Passenger automatically boots `app.js` in production mode.
4. Make sure `dist/`, `app.js`, `public/brochures/`, and `server/private-assets/` are present in that folder (upload a `.zip` via File Manager if Terminal/Git is unavailable).
5. Add your production environment variables (`.env` in the app root or via Application Manager env vars: `DATABASE_URL`, `SITE_BASE_URL`, `VITE_GOOGLE_MAPS_API_KEY`, etc.), then create/touch `tmp/restart.txt` inside the app folder to restart Passenger.

> **Note on Serverless Hosting (Vercel / Cloud Run):**
> Local file storage (`data/leads.json`) is **for local development only** and is NOT persistent across serverless cold starts or container restarts. Always configure `DATABASE_URL` pointing to Supabase PostgreSQL (or Cloud SQL / Neon) in production.

## 2. Database Setup (Supabase / PostgreSQL)

1. Provision a PostgreSQL database (e.g., Supabase).
2. Run `deployment/supabase-schema.sql` (the server also automatically runs `CREATE TABLE IF NOT EXISTS avr_leads` on first write).
3. Add `DATABASE_URL` to your hosting provider's server-side environment variables:
   ```env
   DATABASE_URL=postgresql://postgres:<password>@db.<project-ref>.supabase.co:5432/postgres?sslmode=require
   ```

## 3. Environment Variables

Configure these server-side environment variables (see `.env.example`):

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Required in Production | PostgreSQL / Supabase connection string for persistent lead storage |
| `SITE_BASE_URL` | Recommended | Canonical production domain (`https://www.avrhomes.in`) |
| `LEAD_ADMIN_PASSCODE` | Optional | Enables `GET /api/enquiries` with `Authorization: Bearer <passcode>` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `LEADS_NOTIFY_EMAIL` | Optional (Not yet wired) | Reserved for future transactional email notifications on new leads |

> **Important Transparency Note:** Outbound SMTP email notifications and a visual Admin CRM Dashboard are **not enabled by default** in this codebase. Leads are persisted directly in PostgreSQL (`avr_leads`) and can be exported securely via `GET /api/enquiries` once `LEAD_ADMIN_PASSCODE` is set.

## 4. Mapping Independent Project Domains

All project destination URLs are centralized in **`src/config/siteConfig.ts`**.

Currently, all eight projects run on clean, SEO-friendly development routes under the unified corporate domain:

| # | Project Name | Development Route | Brochure API Endpoint |
|---|---|---|---|
| 01 | AVR Aura | `/projects/avr-aura` | `/api/brochures/avr-aura` |
| 02 | AVR Lorex | `/projects/avr-lorex` | `/api/brochures/avr-lorex` |
| 03 | AVR Luxe | `/projects/avr-luxe` | `/api/brochures/avr-luxe` |
| 04 | AVR Vista | `/projects/avr-vista` | `/api/brochures/avr-vista` |
| 05 | AVR Grand | `/projects/avr-grand` | `/api/brochures/avr-grand` |
| 06 | AVR Pansy | `/projects/avr-pansy` | `/api/brochures/avr-pansy` |
| 07 | AVR Malar Enclave | `/projects/avr-malar-enclave` | `/api/brochures/avr-malar-enclave` |
| 08 | AVR Duplex Villa | `/projects/avr-duplex-villa` | `/api/brochures/avr-duplex-villa` |

When standalone custom domains are purchased and configured in DNS, set `externalDomain: 'https://<project-domain>'` on the matching entry in `src/config/siteConfig.ts` and generate a domain-specific `sitemap.xml` per host. No page components need to be rewritten.
