# AVR HOMES — Social Media Source Research & Verification Records

**Last Inspected:** 2026-11-27  
**Purpose:** Separate persistent source records for AVR HOMES' three official social-media profiles, cross-checked against the eight official project brochures and the live website codebase.

---

## Record 1 — YouTube

- **Source URL:** `https://www.youtube.com/@avrhomeschennai`
- **Resolved Channel URL:** `https://www.youtube.com/channel/UCl-Y_kenD9z5n9FrU5ndD-A`
- **Inspection Status:** **Fully publicly accessible** (`HTTP 200` on channel Home, `/about`, `/videos`, `/shorts`, `/playlists`, `/posts`, official Atom RSS feed, oEmbed API, `youtube-nocookie.com/embed/*`, and video thumbnails).

### Channel Identity & Bio Extracted
- **Channel Title:** `AVR Homes` (`@avrhomeschennai`)
- **Country:** India · **Joined:** Apr 28, 2026 · **Public Video Count:** 4 videos
- **Tagline / Positioning:** `"AVR Homes – Building Dreams, Delivering Value"` (and logo tagline `"AVR HOMES · Creating Dreams"` visible in video frames)
- **Experience:** `"over 12+ years of trusted experience"`
- **Service Footprint Stated Verbatim:** Anna Nagar, Mogappair, Nolambur, Maduravoyal, Ayanambakkam, Athipet, and Porur
- **Core Focus Areas Stated Verbatim:**
  - Premium quality construction materials
  - Experienced site engineers & expert planning
  - Spacious, thoughtfully designed homes
  - Best pricing with complete customer satisfaction
- **Contact Information Published:**
  - Phone: `+91 7200003937` · `+91 7397287999`
  - Location: `Mogappair West, Chennai`
  - Official Website (in video descriptions): `https://www.avrhomes.in/`

### All 4 Public Videos Inspected & Cross-Checked

| # | Video URL | Published | Format | YouTube Title | Verified Project Attribution | Cross-Check vs. Official Brochures |
|---|---|---|---|---|---|---|
| 1 | `https://www.youtube.com/watch?v=bjjIK46qbv0` | 2026-08-06 | Regular Video (16:9) | `Youtube videos` | **AVR Aura** (`/projects/avr-aura`) | Hashtags `#AVRAura #3BHKFlats #MogappairWest #EachFloorOneFlat #QualityConstruction` and contact `73972 87999` match `AVR_Aura_-_CP_cdbf61c7.pdf` (3BHK, Mogappair West, One Flat Per Floor, `7397287999`). |
| 2 | `https://www.youtube.com/shorts/wjvaz8R6L7I` | 2026-04-28 | YouTube Short | `Find Your Dream Home in Mogappair West \| 2 & 3 BHK Flats \| AVR Homes` | **AVR Grand** (`/projects/avr-grand`) | Thumbnail visually verified: explicitly displays `AVR GRAND · MOGAPPAIR WEST · JASWANTH NAGAR · LUXURIOUS 3BHK · 1300 SQ.FT · READY TO MOVE · 7397287999`. Matches `AVR_Grand_-_02_V2_c1136421.pdf` (3BHK, 1300 Sq.Ft, Ready to Move, Mogappair West) and supplies verified sub-locality **Jaswanth Nagar, Mogappair West**. Discrepancy noted: upload title generically says `2 & 3 BHK`, whereas video visual and brochure confirm 3BHK only; description lists `7200003937` while thumbnail displays `7397287999` (both official AVR HOMES numbers). |
| 3 | `https://www.youtube.com/watch?v=YW3slEX9JOQ` | 2026-04-30 | Regular Video | `Namma Mogappair -la Ungal Perfect Home \| AVR CROWN \| #dreamhome ❤️` | **Other AVR Project (AVR Crown)** — NOT assigned to any of the 8 project pages | Separate 3BHK project in Mogappair (`AVR Crown`) not included in the 8 brochure landing pages. Displayed only in the corporate YouTube channel section clearly labeled `Other AVR Project · AVR Crown`. |
| 4 | `https://www.youtube.com/watch?v=jXlFIKSQvtc` | 2026-04-29 | Regular Video | `Dream Home \| AVR OMEGA \| 2 & 3 BHK Flats in Chennai \| #chennai` | **Other AVR Project (AVR Omega)** — NOT assigned to any of the 8 project pages | Separate 2 & 3 BHK project (`AVR Omega`) not included in the 8 brochure landing pages. Displayed only in the corporate YouTube channel section clearly labeled `Other AVR Project · AVR Omega`. |

---

## Record 2 — Facebook

- **Source URL:** `https://www.facebook.com/avrpropertieschennai`
- **Inspection Status:** **Inaccessible / Login-Gated to Unauthenticated Inspection**
  - Direct fetch of `https://www.facebook.com/avrpropertieschennai` redirected to `https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2Favrpropertieschennai` (`HTTP 400`).
  - Mobile fallback `https://mbasic.facebook.com/avrpropertieschennai` redirected to `https://mbasic.facebook.com/login.php?...` (error/login gate).
  - Public search queries (`site:facebook.com/avrpropertieschennai` and `"avrpropertieschennai"`) returned zero indexed posts, captions, photos, or about-section fields from the Facebook page.
- **Website Integration Taken:**
  - Replaced placeholder root link (`https://www.facebook.com/`) in `src/config/siteConfig.ts` with the exact official profile URL `https://www.facebook.com/avrpropertieschennai`.
  - Zero posts, captions, photos, or claims were fabricated or assumed from Facebook.

---

## Record 3 — Instagram

- **Source URL:** `https://www.instagram.com/avr_homes/`
- **Inspection Status:** **Inaccessible / Login-Gated & Rate-Limited to Unauthenticated Inspection**
  - Direct fetch of `https://www.instagram.com/avr_homes/` redirected to `https://www.instagram.com/accounts/login/?next=%2Favr_homes%2F`.
  - Public web profile endpoint (`i.instagram.com/api/v1/users/web_profile_info/?username=avr_homes`) returned `HTTP 429`.
  - Public search queries (`site:instagram.com/avr_homes`, `"instagram.com/avr_homes"`) returned zero directly indexed posts, reels, captions, or photos.
- **Website Integration Taken:**
  - Replaced placeholder root link (`https://www.instagram.com/`) in `src/config/siteConfig.ts` with the exact official profile URL `https://www.instagram.com/avr_homes/`.
  - Zero posts, reels, captions, or photos were fabricated or assumed from Instagram.

---

## Summary of Cross-Check Against All 8 Project Landing Pages

| Project | Brochure Locality | Verified Social Media Additions | Content Integrity Check |
|---|---|---|---|
| **AVR Aura** | Mogappair West, Chennai | Official YouTube presentation (`bjjIK46qbv0`) embedded in Gallery | 3BHK, Each Floor 1 Flat, Mogappair West, `7397287999` confirmed across brochure + YouTube |
| **AVR Lorex** | Mogappair West Extension, Chennai | None published publicly on accessible YouTube channel | Brochure-verified only; no videos or claims fabricated |
| **AVR Luxe** | Mogappair West – Eri Scheme, Chennai | None published publicly on accessible YouTube channel | Brochure-verified only; no videos or claims fabricated |
| **AVR Vista** | Mogappair West, Chennai | None published publicly on accessible YouTube channel | Brochure-verified only; no videos or claims fabricated |
| **AVR Grand** | Mogappair West, Chennai (YouTube adds sub-locality: Jaswanth Nagar) | Official YouTube Short (`wjvaz8R6L7I`) embedded in Gallery + sub-locality `Jaswanth Nagar, Mogappair West` added to Overview | 3BHK, 1300 Sq.Ft, Ready to Move, Mogappair West confirmed across brochure + YouTube Short |
| **AVR Pansy** | Mogappair West / Vignesh Nagar, Nolambur, Chennai | None published publicly on accessible YouTube channel | Brochure-verified only; no videos or claims fabricated |
| **AVR Malar Enclave** | Mugalivakkam – Lakshmi Nagar, Porur, Chennai | None published publicly on accessible YouTube channel | Brochure-verified only; no videos or claims fabricated |
| **AVR Duplex Villa** | Mogappair West @ Nolambur, Chennai | None published publicly on accessible YouTube channel | Brochure-verified only; no videos or claims fabricated |
