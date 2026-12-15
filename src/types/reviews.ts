export interface GoogleCustomerReview {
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

export interface GoogleReviewsData {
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
  reviews: GoogleCustomerReview[];
  fetchedAt: string;
}

export type GoogleReviewsLoadStatus = 'loading' | 'ready' | 'empty' | 'error';

export interface GoogleReviewsState {
  status: GoogleReviewsLoadStatus;
  data: GoogleReviewsData | null;
  errorMessage: string | null;
  errorCode: string | null;
}
