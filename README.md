# AVR HOMES Website

## Project Overview

The AVR HOMES website is a unified corporate web application and residential project showcase built for **AVR HOMES** in Chennai, India. It combines a central corporate homepage with nine dedicated residential project pages, helping prospective homebuyers explore available properties, review project specifications, download brochures, explore nearby locations, and connect directly with the sales team.

The design follows a warm, architectural editorial aesthetic using Warm Ivory, Charcoal, Sandstone Beige, and Terracotta tones, paired with Cormorant Garamond serif headings, Inter body typography, and subtle interactive transitions across desktop and mobile viewports.

## Technologies Used

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router DOM
- **UI & Motion:** Lucide React, Motion
- **Maps & Location:** Google Maps JavaScript API (`@vis.gl/react-google-maps`), Google Places API, and Leaflet + OpenStreetMap fallback when Google Maps credentials are not configured
- **Backend:** Node.js, Express, `tsx`, `dotenv`
- **Database:** PostgreSQL (`pg`) for production lead storage (with local JSON fallback during development)

## Main Features

- **Responsive Corporate Website:** Full-width corporate homepage optimized for desktop, tablet, and mobile devices, with a brand overview and responsive navigation.
- **Nine Residential Project Pages:** Dedicated landing pages for AVR Aura, AVR Lorex, AVR Luxe, AVR Vista, AVR Grand, AVR Pansy, AVR Malar Enclave, AVR Duplex Villa, and AVR Paradise, with photo galleries, highlights, and specifications.
- **Interactive Project Cards & Availability Indicators:** Homepage project cards with subtle 3D hover tilt effects and high-contrast `ONGOING` and `READY TO MOVE` status indicators.
- **Customer Reviews & Google Integration:** Continuous horizontal customer reviews carousel displaying verified Google Reviews, backed by a server-side Google Reviews API proxy when configured.
- **WhatsApp Enquiry Integration:** Floating quick-enquiry WhatsApp access and prefilled WhatsApp enquiry messages connected to brochure download requests.
- **Project Brochure Downloads:** Project-specific PDF brochure downloads delivered via dedicated server endpoints after form validation.
- **Project Location Explorer:** Interactive Google Maps location explorer showcasing each residential project and nearby neighborhood connectivity.
- **Contact & Enquiry Forms:** Validated enquiry and brochure-request forms with privacy consent and server-side lead capture via Express API endpoints.

## Project Structure

```text
.
├── deployment/           # Deployment guide and PostgreSQL schema
├── public/               # Static assets (brochures, images, logos, icons, SEO files)
├── server/               # Express backend modules
│   ├── config/           # Server configuration
│   ├── controllers/      # API route handlers
│   ├── database/         # Lead storage (PostgreSQL & local fallback)
│   ├── middleware/       # Security headers and request middleware
│   └── routes/           # API routes (enquiries, brochures, Google reviews)
├── src/                  # React + TypeScript frontend
│   ├── components/       # Reusable UI, project cards, reviews, forms, maps, layout
│   ├── config/           # Corporate metadata and route configuration
│   ├── data/             # Project data and verified customer reviews
│   ├── pages/            # Corporate homepage and project landing pages
│   ├── services/         # Client API utilities
│   └── types/            # Shared TypeScript definitions
├── index.html            # HTML entry point
├── server.ts             # Unified Express + Vite server entry point
├── package.json          # Dependencies and npm scripts
├── vercel.json           # SPA rewrite configuration
└── .env.example          # Environment variable template (placeholders only)
```

## Installation and Setup

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   ```bash
   cp .env.example .env
   ```

   Update `.env` with your local or staging configuration values (see [Environment Configuration](#environment-configuration)).

4. **Run the development server:**

   ```bash
   npm run dev
   ```

   The application runs on `http://localhost:3000`.

5. **Type-check and build for production:**

   ```bash
   npm run lint
   npm run build
   ```

## Environment Configuration

Copy `.env.example` to `.env` and populate only the values needed for your environment. All values below are placeholders:

```env
# Application & Canonical Domain
APP_URL="<your_app_url>"
SITE_BASE_URL="<your_production_domain>"

# PostgreSQL Database (required in production; leave empty locally to use local fallback)
DATABASE_URL="postgresql://<user>:<password>@<host>:<port>/<database>?sslmode=require"

# Optional Admin Access for Exporting Enquiries via /api/enquiries
LEAD_ADMIN_PASSCODE="<your_admin_passcode>"

# Google Maps Platform (Browser key restricted by HTTP referrer & enabled APIs)
VITE_GOOGLE_MAPS_API_KEY="<your_google_maps_browser_api_key>"
VITE_GOOGLE_MAPS_MAP_ID="<your_google_maps_map_id>"

# Optional Server-Side Google Reviews Integration
GOOGLE_MAPS_API_KEY="<your_server_google_maps_api_key>"
GOOGLE_PLACES_AVR_HOMES_ID="<your_google_place_id>"
GOOGLE_GBP_CLIENT_ID="<your_oauth_client_id>"
GOOGLE_GBP_CLIENT_SECRET="<your_oauth_client_secret>"
GOOGLE_GBP_REFRESH_TOKEN="<your_oauth_refresh_token>"
GOOGLE_GBP_ACCOUNT_ID="<optional_account_id>"
GOOGLE_GBP_LOCATION_ID="<optional_location_id>"

# Optional / Reserved SMTP Variables (outbound email notifications are not enabled by default)
SMTP_HOST="<your_smtp_host>"
SMTP_PORT="587"
SMTP_USER="<your_smtp_user>"
SMTP_PASS="<your_smtp_password>"
LEADS_NOTIFY_EMAIL="<your_notification_email>"
```

## Deployment

The application runs as a unified Node.js (v22+) Express server (`server.ts`) that serves both the `/api/*` endpoints and the compiled Vite frontend (`dist/`) on port `3000`:

```bash
npm install
npm run build
npm start
```

- **Database:** In production environments (such as Cloud Run, Node hosts, or serverless platforms), configure `DATABASE_URL` with a managed PostgreSQL database. A reference schema is provided in `deployment/supabase-schema.sql` (the server also initializes the table automatically on write).
- **Routing:** Static SPA fallback rewrites are defined in `vercel.json`, while Express serves `dist/index.html` for non-API routes in production mode.
- **Environment Variables:** Set all required production variables (`DATABASE_URL`, `SITE_BASE_URL`, Google Maps keys, and any optional Google Reviews or admin variables) through your hosting provider's secret/environment settings. See `deployment/DEPLOYMENT.md` for additional deployment notes.

## Security and Privacy

- **Keep credentials private:** Store all secrets, tokens, and passcodes strictly in environment variables or your hosting provider's secret manager.
- **Never commit `.env` files:** `.env*` files (except `.env.example`) and the local `/data/` directory are excluded in `.gitignore` and must never be committed to version control.
- **Protect API keys and database credentials:** Keep database URLs, OAuth client secrets, refresh tokens, and admin passcodes server-side only (never prefix them with `VITE_`). Restrict browser Google Maps API keys by HTTP referrer and allowed APIs.
- **Protect customer enquiry data:** Never log, commit, or publicly expose customer enquiry records or personal contact details. Always protect administrative enquiry access with a strong `LEAD_ADMIN_PASSCODE` when enabled.
