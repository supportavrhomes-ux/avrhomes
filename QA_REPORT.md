# AVR HOMES — Visual, Content, Functional & Security QA Report

## 1. Attachment Mapping & Source Verification

All 17 attached files (8 project brochures + 9 approved website design references) were inspected and mapped directly to their dedicated modules with zero cross-project contamination:

| # | Website / Route | Official Brochure PDF | Approved Visual Design Reference | Media Extracted |
|---|---|---|---|---|
| 00 | Corporate (`/`) | Company About Us across all 8 PDFs | `AVR_Homes__Building_Aspirations_in_Chennai_247c6a0b.png` | Original logo, favicon package, Chennai skyline, hero visual |
| 01 | AVR Aura (`/projects/avr-aura`) | `AVR_Aura_-_CP_cdbf61c7.pdf` | `AVR_Aura__Refined_Living_in_Mogappair_b1be4263.png` | Brochure elevations + balcony detail |
| 02 | AVR Lorex (`/projects/avr-lorex`) | `AVR_Lorex_-_CP_a3643a99.pdf` | `AVR_Lorex__Elevated_Luxury_Living_eda73362.png` | Day/twilight/dusk elevations + balcony detail |
| 03 | AVR Luxe (`/projects/avr-luxe`) | `Avr_Luxe_cp_pdf_fe8f69aa.pdf` | `AVR_Luxe__Modern_Living_in_Mogappair_West_93cc0aea.png` | Day/evening elevations + balcony detail |
| 04 | AVR Vista (`/projects/avr-vista`) | `AVR_Vista_78cf0177.pdf` | `AVR_Vista_Real_Estate_Landing_Page_f10d87dc.png` | Authentic Vista brochure elevations (replaced design placeholder) |
| 05 | AVR Grand (`/projects/avr-grand`) | `AVR_Grand_-_02_V2_c1136421.pdf` | `AVR_Grand_Real_Estate_Landing_Page_fa517114.png` | Night/sunset/dusk elevations + **6 actual site photographs** + 1 labelled concept |
| 06 | AVR Pansy (`/projects/avr-pansy`) | `Pansy_broucher_cp_121f657e.pdf` | `AVR_Pansy_Luxury_Real_Estate_Landing_Page_e76cabf8.png` | Day/evening elevations + **5 brochure interior renders** |
| 07 | AVR Malar Enclave (`/projects/avr-malar-enclave`) | `Luxury_AVR_Malar_Enclave_91dc57c4.pdf` | `AVR_Malar_Enclave_Real_Estate_Showcase_6cc2e5f0.png` | Day/sunset/night elevations + balcony detail |
| 08 | AVR Duplex Villa (`/projects/avr-duplex-villa`) | `AVR_-_Duplex_Villa_cp_1d36638c.pdf` | `AVR_Duplex_Villa_Luxury_Landing_Page_764faa08.png` | Night elevation + facade detail + **8 villa interior room views** |

> **Missing Optional Attachment:** `AVR_Homes_All_Locations_Nearby_Amenities_Report.docx` was not present among the uploaded workspace files. Only landmarks and travel times verified inside the 8 official PDF brochures were published.

## 2. Live Functional QA Results (Executed Against `http://127.0.0.1:3000`)

| Test Case | Endpoint / Target | Result |
|---|---|---|
| Corporate & 8 Project Routes | `/`, `/projects/avr-aura` … `/projects/avr-duplex-villa` | **PASS** — All 9 routes return HTTP 200 |
| SEO Crawling Files | `/robots.txt`, `/sitemap.xml` | **PASS** — HTTP 200, valid sitemap & robots directives |
| Original Brand Logo & Favicon Package | `/logo/avr-homes-logo.png`, `/favicon/favicon.ico`, `/favicon/favicon.svg` | **PASS** — HTTP 200, extracted directly from official brochure artwork |
| Project-Specific Brochure Downloads | `/api/brochures/<slug>` (all 8 slugs) | **PASS** — HTTP 200, `Content-Type: application/pdf`, exact `Content-Disposition` filename, valid `%PDF` header |
| Lead Capture Validation | `POST /api/enquiries` (invalid fields) | **PASS** — HTTP 400 with field-level validation messages |
| Honeypot Spam Protection | `POST /api/enquiries` (filled hidden honeypot) | **PASS** — HTTP 400 rejected |
| Enquiry Submission (No Auto-Download) | `POST /api/enquiries` (`actionSource: "enquiry"`) | **PASS** — HTTP 201, persisted lead ID returned, `brochureDownloadUrl: null` |
| Brochure Download Submission | `POST /api/enquiries` (`actionSource: "brochure_download"`) | **PASS** — HTTP 201, persisted lead ID + exact `/api/brochures/<slug>` URL returned |
| Admin Lead Export Access Check | `GET /api/enquiries` (unauthenticated) | **PASS** — Blocked (HTTP 503 when passcode unset / HTTP 401 on invalid Bearer token) |
| HTTP Security Headers | `/api/health` response headers | **PASS** — `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Resource-Policy` |
| TypeScript & Production Build | `tsc --noEmit` & `vite build` | **PASS** — Zero compilation or type errors |

## 3. Visual & Layout Audit Notes

- Brand palette strictly preserves deep navy (`#081C38`), warm gold (`#D4A64E` / `#E4BD6B`), ivory/cream (`#FBF6EE` / `#FDFBF7`), and supporting charcoal (`#1A202C` / `#374151`).
- Typography strictly uses **Cormorant Garamond** for display headings and **Inter** for navigation, labels, forms, and body text.
- Each project preserves its approved section order (including AVR Vista's light columns + Location Overview ribbon, AVR Grand's light columns + actual site photograph gallery, AVR Pansy's dark 8-category location grid, and AVR Duplex Villa's gallery-before-location composition).
- **Screenshot Note:** Automated headless browser screenshot capture was not available in this build container; live visual inspection should be performed in the AI Studio preview pane at desktop (1440px), tablet (768px), and mobile (390px) viewports before final production launch.
