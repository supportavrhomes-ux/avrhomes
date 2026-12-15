import { Router } from 'express';

/**
 * Verified Google Business Profile for AVR HOMES (Mogappair West, Chennai).
 * - Business Name: AVR Homes
 * - Place ID: ChIJC0X0v-ZjUjoRE5v4clWgfVA
 * - Address: HIG 1st Floor, No:192, 7th Cross St, Mogappair West, Nolambur, Mogappair, Chennai, Tamil Nadu 600095
 * - Phone: 07397 287 999
 * - Official Website: https://www.avrhomes.in/
 */
const VERIFIED_AVR_HOMES_PLACE_ID =
  (process.env.GOOGLE_PLACES_AVR_HOMES_ID || '').trim() || 'ChIJC0X0v-ZjUjoRE5v4clWgfVA';

const VERIFIED_GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=5799968183984626451';

// Official Places API (New) Place Details field mask (fallback when GBP OAuth is not yet provisioned)
const PLACES_FIELD_MASK = [
  'id',
  'displayName',
  'formattedAddress',
  'rating',
  'userRatingCount',
  'reviews',
  'googleMapsUri',
  'googleMapsLinks',
].join(',');

// Short in-memory TTL cache (10 minutes) — zero persistent disk storage of review content
const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000;
const GBP_PAGE_SIZE = 50;
const GBP_MAX_PAGES = 40; // Safety ceiling (2,000 reviews max)
const SAFE_RESOURCE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

type GbpStarRatingEnum = 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE' | 'STAR_RATING_UNSPECIFIED';

export interface GbpRawReview {
  name?: string;
  reviewId?: string;
  reviewer?: {
    displayName?: string;
    isAnonymous?: boolean;
    profilePhotoUrl?: string;
  };
  starRating?: GbpStarRatingEnum | number;
  comment?: string;
  createTime?: string;
  updateTime?: string;
}

export interface GbpReviewsPageResponse {
  reviews?: GbpRawReview[];
  averageRating?: number;
  totalReviewCount?: number;
  nextPageToken?: string;
  error?: {
    code?: number;
    status?: string;
    message?: string;
  };
}

interface GooglePlaceReviewRaw {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string; languageCode?: string };
  originalText?: { text?: string; languageCode?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
  publishTime?: string;
  googleMapsUri?: string;
}

interface GooglePlaceDetailsRaw {
  id?: string;
  displayName?: { text?: string; languageCode?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  reviews?: GooglePlaceReviewRaw[];
  googleMapsUri?: string;
  googleMapsLinks?: {
    placeUri?: string;
    reviewsUri?: string;
  };
  error?: {
    code?: number;
    status?: string;
    message?: string;
  };
}

export interface NormalizedGoogleReview {
  id: string;
  rating: number;
  text: string;
  authorName: string;
  authorUri: string | null;
  publishTime: string | null;
  relativePublishTimeDescription: string | null;
  googleMapsUri: string | null;
}

export type ReviewRetrievalSource = 'google_business_profile_api' | 'places_api_fallback';

export interface GoogleReviewsPayload {
  ok: true;
  source: ReviewRetrievalSource;
  gbpAuthorized: boolean;
  placeId: string;
  businessName: string;
  formattedAddress: string;
  overallRating: number | null;
  totalReviewCount: number | null;
  pagesRetrieved: number;
  retrievedReviewCount: number;
  fiveStarRetrievedCount: number;
  fourStarRetrievedCount: number;
  excludedLowerStarCount: number;
  duplicateReviewsRemoved: number;
  displayedReviewCount: number;
  googleMapsUri: string;
  reviewsUri: string;
  limitationNote: string | null;
  reviews: NormalizedGoogleReview[];
  fetchedAt: string;
}

let cachedPayload: { data: GoogleReviewsPayload; expiresAt: number } | null = null;
let inFlightFetch: Promise<GoogleReviewsPayload> | null = null;
let cachedOAuthToken: { accessToken: string; expiresAt: number } | null = null;

class ReviewsApiError extends Error {
  statusCode: number;
  code: string;

  constructor(message: string, statusCode: number, code: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export function parseStarRating(value: GbpStarRatingEnum | number | undefined): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.round(value);
  }
  switch (value) {
    case 'FIVE':
      return 5;
    case 'FOUR':
      return 4;
    case 'THREE':
      return 3;
    case 'TWO':
      return 2;
    case 'ONE':
      return 1;
    default:
      return 0;
  }
}

function sanitizeHttpsUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function getGbpOAuthEnvConfig() {
  const clientId = (process.env.GOOGLE_GBP_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_GBP_CLIENT_SECRET || '').trim();
  const refreshToken = (process.env.GOOGLE_GBP_REFRESH_TOKEN || '').trim();
  const accountId = (process.env.GOOGLE_GBP_ACCOUNT_ID || '').trim();
  const locationId = (process.env.GOOGLE_GBP_LOCATION_ID || '').trim();

  const hasOAuth = Boolean(clientId && clientSecret && refreshToken);
  return { clientId, clientSecret, refreshToken, accountId, locationId, hasOAuth };
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetches with bounded exponential backoff on HTTP 429 / 503 transient errors.
 */
async function fetchWithRetry(url: string, init: RequestInit, maxRetries = 2): Promise<Response> {
  let attempt = 0;
  while (true) {
    const response = await fetch(url, init);
    if ((response.status === 429 || response.status === 503) && attempt < maxRetries) {
      const retryAfterHeader = response.headers.get('retry-after');
      const retrySec = retryAfterHeader ? Number(retryAfterHeader) : NaN;
      const delayMs = Number.isFinite(retrySec) && retrySec > 0
        ? Math.min(retrySec * 1000, 4000)
        : 600 * Math.pow(2, attempt);
      attempt += 1;
      await sleep(delayMs);
      continue;
    }
    return response;
  }
}

async function getGbpAccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string,
): Promise<string> {
  if (cachedOAuthToken && cachedOAuthToken.expiresAt > Date.now()) {
    return cachedOAuthToken.accessToken;
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: 'refresh_token',
  });

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const json = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  };

  if (!res.ok || !json.access_token) {
    throw new ReviewsApiError(
      json.error_description || json.error || 'Google Business Profile OAuth token refresh failed.',
      401,
      'GBP_OAUTH_FAILED',
    );
  }

  const ttlMs = Math.max(60, (json.expires_in ?? 3600) - 60) * 1000;
  cachedOAuthToken = {
    accessToken: json.access_token,
    expiresAt: Date.now() + ttlMs,
  };
  return json.access_token;
}

async function resolveGbpAccountAndLocation(
  accessToken: string,
  configuredAccountId: string,
  configuredLocationId: string,
): Promise<{ accountId: string; locationId: string }> {
  const cleanId = (raw: string, prefix: string) => raw.replace(new RegExp(`^${prefix}/`), '').trim();

  let accountId = cleanId(configuredAccountId, 'accounts');
  let locationId = cleanId(configuredLocationId, 'locations');

  if (!accountId) {
    const accRes = await fetchWithRetry('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const accData = (await accRes.json().catch(() => ({}))) as {
      accounts?: Array<{ name?: string; accountName?: string }>;
    };
    if (!accRes.ok || !accData.accounts?.length) {
      throw new ReviewsApiError(
        'No authorized Google Business Profile accounts were found for these OAuth credentials.',
        403,
        'GBP_ACCOUNT_NOT_FOUND',
      );
    }
    accountId = cleanId(accData.accounts[0].name || '', 'accounts');
  }

  if (!SAFE_RESOURCE_ID_RE.test(accountId)) {
    throw new ReviewsApiError('Invalid Google Business Profile account ID.', 400, 'GBP_INVALID_ID');
  }

  if (!locationId) {
    const locUrl =
      `https://mybusinessbusinessinformation.googleapis.com/v1/accounts/${encodeURIComponent(accountId)}/locations` +
      `?readMask=name,title,metadata`;
    const locRes = await fetchWithRetry(locUrl, {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const locData = (await locRes.json().catch(() => ({}))) as {
      locations?: Array<{
        name?: string;
        title?: string;
        metadata?: { placeId?: string };
      }>;
    };

    const matched = (locData.locations || []).find(
      (loc) =>
        loc.metadata?.placeId === VERIFIED_AVR_HOMES_PLACE_ID ||
        (loc.title || '').toLowerCase().includes('avr homes'),
    );

    if (!matched?.name) {
      throw new ReviewsApiError(
        'Verified AVR Homes location could not be matched under the authorized Google Business Profile account.',
        404,
        'GBP_LOCATION_NOT_FOUND',
      );
    }
    locationId = cleanId(matched.name, 'locations');
  }

  if (!SAFE_RESOURCE_ID_RE.test(locationId)) {
    throw new ReviewsApiError('Invalid Google Business Profile location ID.', 400, 'GBP_INVALID_ID');
  }

  return { accountId, locationId };
}

/**
 * Paginates Google Business Profile API `accounts.locations.reviews.list` (pageSize=50 + nextPageToken),
 * deduplicates reviews, and filters strictly to 4-star & 5-star reviews.
 * Exported so automated pagination verification tests can validate multi-page reconciliation.
 */
export async function aggregatePaginatedGbpReviews(
  fetchPage: (pageToken?: string) => Promise<GbpReviewsPageResponse>,
): Promise<GoogleReviewsPayload> {
  const seenReviewIds = new Set<string>();
  const seenPageTokens = new Set<string>();

  let nextPageToken: string | undefined = undefined;
  let pagesRetrieved = 0;
  let overallRating: number | null = null;
  let totalReviewCount: number | null = null;
  let retrievedReviewCount = 0;
  let fiveStarRetrievedCount = 0;
  let fourStarRetrievedCount = 0;
  let excludedLowerStarCount = 0;
  let duplicateReviewsRemoved = 0;
  const eligibleReviews: NormalizedGoogleReview[] = [];

  while (pagesRetrieved < GBP_MAX_PAGES) {
    const page = await fetchPage(nextPageToken);
    pagesRetrieved += 1;

    if (typeof page.averageRating === 'number') {
      overallRating = page.averageRating;
    }
    if (typeof page.totalReviewCount === 'number') {
      totalReviewCount = page.totalReviewCount;
    }

    const items = Array.isArray(page.reviews) ? page.reviews : [];
    for (const item of items) {
      const uniqueKey = (item.reviewId || item.name || '').trim();
      if (uniqueKey) {
        if (seenReviewIds.has(uniqueKey)) {
          duplicateReviewsRemoved += 1;
          continue;
        }
        seenReviewIds.add(uniqueKey);
      }

      retrievedReviewCount += 1;
      const numericRating = parseStarRating(item.starRating);

      if (numericRating === 5) {
        fiveStarRetrievedCount += 1;
      } else if (numericRating === 4) {
        fourStarRetrievedCount += 1;
      } else {
        excludedLowerStarCount += 1;
        continue;
      }

      const reviewText = (item.comment || '').trim();
      if (!reviewText) {
        // Keep star-only ratings counted in totals, but do not fabricate review copy for empty comments
        continue;
      }

      const authorName = item.reviewer?.isAnonymous
        ? 'Google Reviewer'
        : item.reviewer?.displayName?.trim() || 'Google Reviewer';

      eligibleReviews.push({
        id: uniqueKey || `gbp-review-${retrievedReviewCount}`,
        rating: numericRating,
        text: reviewText,
        authorName,
        authorUri: null,
        publishTime: item.updateTime || item.createTime || null,
        relativePublishTimeDescription: null,
        googleMapsUri: VERIFIED_GOOGLE_MAPS_URL,
      });
    }

    const upcomingToken = (page.nextPageToken || '').trim();
    if (!upcomingToken || seenPageTokens.has(upcomingToken)) {
      break;
    }
    seenPageTokens.add(upcomingToken);
    nextPageToken = upcomingToken;
  }

  return {
    ok: true,
    source: 'google_business_profile_api',
    gbpAuthorized: true,
    placeId: VERIFIED_AVR_HOMES_PLACE_ID,
    businessName: 'AVR Homes',
    formattedAddress:
      'HIG 1st Floor, No:192, 7th Cross St, Mogappair West, Nolambur, Mogappair, Chennai, Tamil Nadu 600095, India',
    overallRating,
    totalReviewCount,
    pagesRetrieved,
    retrievedReviewCount,
    fiveStarRetrievedCount,
    fourStarRetrievedCount,
    excludedLowerStarCount,
    duplicateReviewsRemoved,
    displayedReviewCount: eligibleReviews.length,
    googleMapsUri: VERIFIED_GOOGLE_MAPS_URL,
    reviewsUri: VERIFIED_GOOGLE_MAPS_URL,
    limitationNote: null,
    reviews: eligibleReviews,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchAllViaGoogleBusinessProfileApi(): Promise<GoogleReviewsPayload> {
  const { clientId, clientSecret, refreshToken, accountId: envAcc, locationId: envLoc } =
    getGbpOAuthEnvConfig();

  const accessToken = await getGbpAccessToken(clientId, clientSecret, refreshToken);
  const { accountId, locationId } = await resolveGbpAccountAndLocation(
    accessToken,
    envAcc,
    envLoc,
  );

  return aggregatePaginatedGbpReviews(async (pageToken) => {
    const params = new URLSearchParams({
      pageSize: String(GBP_PAGE_SIZE),
    });
    if (pageToken) {
      params.set('pageToken', pageToken);
    }

    const url = `https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(
      accountId,
    )}/locations/${encodeURIComponent(locationId)}/reviews?${params.toString()}`;

    const response = await fetchWithRetry(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
    });

    const data = (await response.json().catch(() => ({}))) as GbpReviewsPageResponse;
    if (!response.ok) {
      throw new ReviewsApiError(
        data?.error?.message || `Google Business Profile API error (${response.status}).`,
        response.status === 429 ? 429 : response.status >= 500 ? 502 : response.status,
        data?.error?.status || 'GBP_API_ERROR',
      );
    }

    return data;
  });
}

async function fetchFallbackViaPlacesApi(apiKey: string, limitationNote: string): Promise<GoogleReviewsPayload> {
  const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
    VERIFIED_AVR_HOMES_PLACE_ID,
  )}?languageCode=en`;

  const response = await fetchWithRetry(endpoint, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': PLACES_FIELD_MASK,
      'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
    },
  });

  const raw = (await response.json().catch(() => ({}))) as GooglePlaceDetailsRaw;

  if (!response.ok) {
    const apiStatus = raw?.error?.status || '';
    const isQuota =
      response.status === 429 ||
      apiStatus === 'RESOURCE_EXHAUSTED' ||
      (raw?.error?.message || '').toLowerCase().includes('quota');

    if (isQuota) {
      throw new ReviewsApiError(
        'Google Places API quota limit reached.',
        429,
        'QUOTA_EXHAUSTED',
      );
    }

    throw new ReviewsApiError(
      raw?.error?.message || `Google Places API request failed with status ${response.status}.`,
      response.status >= 500 ? 502 : response.status,
      apiStatus || 'PLACES_API_ERROR',
    );
  }

  const rawReviews = Array.isArray(raw.reviews) ? raw.reviews : [];
  const seenIds = new Set<string>();

  let retrievedReviewCount = 0;
  let fiveStarRetrievedCount = 0;
  let fourStarRetrievedCount = 0;
  let excludedLowerStarCount = 0;
  let duplicateReviewsRemoved = 0;
  const filteredReviews: NormalizedGoogleReview[] = [];

  for (let i = 0; i < rawReviews.length; i++) {
    const item = rawReviews[i];
    const key = (item.name || '').trim();
    if (key) {
      if (seenIds.has(key)) {
        duplicateReviewsRemoved += 1;
        continue;
      }
      seenIds.add(key);
    }

    retrievedReviewCount += 1;
    const numericRating = typeof item.rating === 'number' ? item.rating : 0;

    if (numericRating === 5) {
      fiveStarRetrievedCount += 1;
    } else if (numericRating === 4) {
      fourStarRetrievedCount += 1;
    } else {
      excludedLowerStarCount += 1;
      continue;
    }

    const reviewText = (item.text?.text ?? item.originalText?.text ?? '').trim();
    if (!reviewText) continue;

    filteredReviews.push({
      id: key || `google-review-${i}`,
      rating: numericRating,
      text: reviewText,
      authorName: item.authorAttribution?.displayName?.trim() || 'Google Reviewer',
      authorUri: sanitizeHttpsUrl(item.authorAttribution?.uri),
      publishTime: item.publishTime || null,
      relativePublishTimeDescription: item.relativePublishTimeDescription || null,
      googleMapsUri: sanitizeHttpsUrl(item.googleMapsUri),
    });
  }

  const googleMapsUri =
    sanitizeHttpsUrl(raw.googleMapsLinks?.placeUri) ||
    sanitizeHttpsUrl(raw.googleMapsUri) ||
    VERIFIED_GOOGLE_MAPS_URL;
  const reviewsUri =
    sanitizeHttpsUrl(raw.googleMapsLinks?.reviewsUri) ||
    googleMapsUri ||
    VERIFIED_GOOGLE_MAPS_URL;

  return {
    ok: true,
    source: 'places_api_fallback',
    gbpAuthorized: false,
    placeId: raw.id || VERIFIED_AVR_HOMES_PLACE_ID,
    businessName: raw.displayName?.text || 'AVR Homes',
    formattedAddress: raw.formattedAddress || '',
    overallRating: typeof raw.rating === 'number' ? raw.rating : null,
    totalReviewCount: typeof raw.userRatingCount === 'number' ? raw.userRatingCount : null,
    pagesRetrieved: 1,
    retrievedReviewCount,
    fiveStarRetrievedCount,
    fourStarRetrievedCount,
    excludedLowerStarCount,
    duplicateReviewsRemoved,
    displayedReviewCount: filteredReviews.length,
    googleMapsUri,
    reviewsUri,
    limitationNote,
    reviews: filteredReviews,
    fetchedAt: new Date().toISOString(),
  };
}

async function resolveReviewsPayload(): Promise<GoogleReviewsPayload> {
  const gbpConfig = getGbpOAuthEnvConfig();
  const placesApiKey = (
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();

  if (gbpConfig.hasOAuth) {
    try {
      return await fetchAllViaGoogleBusinessProfileApi();
    } catch (gbpErr) {
      const reason =
        gbpErr instanceof Error ? gbpErr.message : 'Google Business Profile API request failed.';
      console.error('[AVR HOMES] GBP API error, falling back to Places API:', reason);
      if (placesApiKey) {
        return fetchFallbackViaPlacesApi(
          placesApiKey,
          'Google Business Profile API authorization is currently unavailable; displaying the reviews permitted by Google Places API.',
        );
      }
      throw gbpErr;
    }
  }

  if (!placesApiKey) {
    throw new ReviewsApiError(
      'Neither Google Business Profile OAuth credentials nor a Google Places API key is configured on the server.',
      503,
      'API_KEY_MISSING',
    );
  }

  return fetchFallbackViaPlacesApi(
    placesApiKey,
    'Google Business Profile API OAuth credentials (business.manage scope) are not yet configured on the server; displaying the 5 reviews currently permitted by Google Places API.',
  );
}

const router = Router();

router.get('/', async (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');

  const now = Date.now();
  if (cachedPayload && cachedPayload.expiresAt > now) {
    res.json(cachedPayload.data);
    return;
  }

  try {
    if (!inFlightFetch) {
      inFlightFetch = resolveReviewsPayload().finally(() => {
        inFlightFetch = null;
      });
    }

    const payload = await inFlightFetch;
    cachedPayload = {
      data: payload,
      expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
    };

    res.json(payload);
  } catch (err) {
    if (err instanceof ReviewsApiError) {
      res.status(err.statusCode).json({
        ok: false,
        code: err.code,
        error: err.message,
        googleMapsUri: VERIFIED_GOOGLE_MAPS_URL,
      });
      return;
    }

    console.error('[AVR HOMES] Google reviews route error:', err);
    res.status(502).json({
      ok: false,
      code: 'UPSTREAM_ERROR',
      error: 'Unable to retrieve live Google reviews at the moment.',
      googleMapsUri: VERIFIED_GOOGLE_MAPS_URL,
    });
  }
});

export default router;
