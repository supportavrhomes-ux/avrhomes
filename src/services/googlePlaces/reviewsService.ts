import type { GoogleCustomerReview, GoogleReviewsData } from '../../types/reviews';
import { AVR_HOMES_GOOGLE_PLACE } from './placesConfig';

interface ReviewsApiResponse extends Partial<GoogleReviewsData> {
  ok?: boolean;
  code?: string;
  error?: string;
}

// Session-level memory cache & in-flight deduplication to avoid repeated API calls during internal navigation
let cachedReviewsData: GoogleReviewsData | null = null;
let inFlightRequest: Promise<GoogleReviewsData> | null = null;

export class GoogleReviewsFetchError extends Error {
  code: string;

  constructor(message: string, code: string) {
    super(message);
    this.code = code;
  }
}

export function getCachedGoogleReviews(): GoogleReviewsData | null {
  return cachedReviewsData;
}

export async function fetchAvrHomesGoogleReviews(): Promise<GoogleReviewsData> {
  if (cachedReviewsData) {
    return cachedReviewsData;
  }

  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async () => {
    const response = await fetch(AVR_HOMES_GOOGLE_PLACE.reviewsEndpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new GoogleReviewsFetchError(
        'Live Google reviews service is currently unavailable.',
        'INVALID_RESPONSE',
      );
    }

    const payload = (await response.json()) as ReviewsApiResponse;

    if (response.status === 429 || payload.code === 'QUOTA_EXHAUSTED') {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      throw new GoogleReviewsFetchError(
        'Google API daily quota has been reached. You can still read all verified reviews directly on Google Maps.',
        'QUOTA_EXHAUSTED',
      );
    }

    if (!response.ok || !payload.ok) {
      throw new GoogleReviewsFetchError(
        payload.error || 'Unable to load live Google customer reviews right now.',
        payload.code || 'FETCH_FAILED',
      );
    }

    // Defensive deduplication + strict 4-star & 5-star review filter
    const seenIds = new Set<string>();
    const verifiedFourAndFiveStar: GoogleCustomerReview[] = [];

    if (Array.isArray(payload.reviews)) {
      for (const review of payload.reviews) {
        if (review.rating !== 4 && review.rating !== 5) continue;
        if (review.id && seenIds.has(review.id)) continue;
        if (review.id) seenIds.add(review.id);
        verifiedFourAndFiveStar.push(review);
      }
    }

    const normalized: GoogleReviewsData = {
      source:
        payload.source === 'google_business_profile_api'
          ? 'google_business_profile_api'
          : 'places_api_fallback',
      gbpAuthorized: Boolean(payload.gbpAuthorized),
      placeId: payload.placeId || AVR_HOMES_GOOGLE_PLACE.placeId,
      businessName: payload.businessName || AVR_HOMES_GOOGLE_PLACE.businessName,
      formattedAddress: payload.formattedAddress || '',
      overallRating: typeof payload.overallRating === 'number' ? payload.overallRating : null,
      totalReviewCount:
        typeof payload.totalReviewCount === 'number' ? payload.totalReviewCount : null,
      pagesRetrieved: typeof payload.pagesRetrieved === 'number' ? payload.pagesRetrieved : 1,
      retrievedReviewCount:
        typeof payload.retrievedReviewCount === 'number'
          ? payload.retrievedReviewCount
          : verifiedFourAndFiveStar.length,
      fiveStarRetrievedCount:
        typeof payload.fiveStarRetrievedCount === 'number'
          ? payload.fiveStarRetrievedCount
          : verifiedFourAndFiveStar.filter((r) => r.rating === 5).length,
      fourStarRetrievedCount:
        typeof payload.fourStarRetrievedCount === 'number'
          ? payload.fourStarRetrievedCount
          : verifiedFourAndFiveStar.filter((r) => r.rating === 4).length,
      excludedLowerStarCount:
        typeof payload.excludedLowerStarCount === 'number' ? payload.excludedLowerStarCount : 0,
      duplicateReviewsRemoved:
        typeof payload.duplicateReviewsRemoved === 'number' ? payload.duplicateReviewsRemoved : 0,
      displayedReviewCount: verifiedFourAndFiveStar.length,
      googleMapsUri: payload.googleMapsUri || AVR_HOMES_GOOGLE_PLACE.verifiedGoogleMapsUrl,
      reviewsUri:
        payload.reviewsUri ||
        payload.googleMapsUri ||
        AVR_HOMES_GOOGLE_PLACE.verifiedGoogleMapsUrl,
      limitationNote: typeof payload.limitationNote === 'string' ? payload.limitationNote : null,
      reviews: verifiedFourAndFiveStar,
      fetchedAt: payload.fetchedAt || new Date().toISOString(),
    };

    cachedReviewsData = normalized;
    return normalized;
  })().finally(() => {
    inFlightRequest = null;
  });

  return inFlightRequest;
}
