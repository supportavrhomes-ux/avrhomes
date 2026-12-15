# AVR HOMES — Google Maps Platform Setup & Operations Guide

The AVR HOMES ecosystem uses one shared, reusable `ProjectLocationExplorer` component across all eight independent project landing pages, powered by Google Maps Platform via `@vis.gl/react-google-maps`.

## 1. Required Google Cloud APIs

Enable the following APIs in your Google Cloud project:

1. **Maps JavaScript API** — interactive map rendering, `AdvancedMarker`, `LatLngBounds`, and camera framing (`fitBounds`, `panTo`, `setZoom`).
2. **Places API (New)** — live nearby landmark discovery via `Place.searchByText()` with strict field masks.

Directions open the official Google Maps Directions URL (`https://www.google.com/maps/dir/?api=1&...`), which does not require a Directions/Routes API call.

## 2. Environment Variables

Configure these variables in `.env` (or in your hosting provider's environment settings):

```bash
VITE_GOOGLE_MAPS_API_KEY=your_restricted_browser_api_key
VITE_GOOGLE_MAPS_MAP_ID=DEMO_MAP_ID
```

- `VITE_GOOGLE_MAPS_API_KEY`: Browser API key. Never commit live keys to source control.
- `VITE_GOOGLE_MAPS_MAP_ID`: Vector Map ID created in Google Cloud Console > Maps Management (required for `AdvancedMarker`). Defaults to `DEMO_MAP_ID` for development.
- If your runtime injects `GOOGLE_MAPS_API_KEY` instead of `VITE_GOOGLE_MAPS_API_KEY`, both `vite.config.ts` and `GET /api/maps/client-config` support it automatically.

## 3. Recommended API Key Restrictions (Security)

Always restrict browser API keys in Google Cloud Console before production deployment:

- **Application restriction — HTTP referrers (websites)**:
  - `https://www.avrhomes.in/*`
  - `https://avrhomes.in/*`
  - Add your staging/preview origin and `http://localhost:3000/*` for local development.
- **API restrictions — Restrict key to**:
  - Maps JavaScript API
  - Places API (New)

Reference: [Add restrictions to API keys](https://docs.cloud.google.com/api-keys/docs/add-restrictions-api-keys?utm_campaign=gmp_mcp_codeassist_v1_aistudio)

## 4. Cost & Quota Optimization Built Into the App

- **Lazy loading**: The Google Maps JavaScript API is never loaded on the corporate homepage (`/`) and activates only when a visitor scrolls near the `#location` section on a project landing page.
- **Session-only in-memory caching**: Repeated switching between categories or revisiting a project in the same browser session reuses in-memory results without firing duplicate Places API calls (no persistent/localStorage caching, keeping compliance with Google Maps Platform Terms of Service).
- **Debounced category switching**: Rapid clicks across the 9 category tabs are debounced (`220ms`).
- **Minimal field masks**: `Place.searchByText()` requests only `id`, `displayName`, `formattedAddress`, `location`, `rating`, `userRatingCount`, and `primaryTypeDisplayName`, capped at `maxResultCount: 8`.

## 5. Upgrading a Project From Pending Verification to Exact Verified Entrance

Project location configurations live individually in:

```
src/data/projects/locations/
  aura.ts
  lorex.ts
  luxe.ts
  vista.ts
  grand.ts
  pansy.ts
  malar-enclave.ts
  duplex-villa.ts
```

Because official project brochures state localities without GPS coordinates or Place IDs, all eight projects initially set `entranceLocationStatus: 'pending_verification'` so the map never displays a falsely precise entrance pin.

Once AVR HOMES confirms an exact building entrance coordinate pair or Google Maps Place ID for a project, update only that project's file:

```ts
entranceLocationStatus: 'verified',
verifiedEntranceCoordinates: { lat: 13.XXXXXX, lng: 80.XXXXXX }, // or verifiedPlaceId: 'ChIJ...'
verifiedAddress: 'Exact verified street address, Chennai',
```

The shared `ProjectLocationExplorer` automatically switches from the dashed locality area indicator to the exact Terracotta verified entrance marker and uses it as the Directions origin.
