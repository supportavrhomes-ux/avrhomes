/**
 * Verified Google Business Profile configuration for AVR HOMES.
 *
 * Listing Verification (Google Places API New):
 * - Business Name: AVR Homes
 * - Place ID: ChIJC0X0v-ZjUjoRE5v4clWgfVA
 * - Address: HIG 1st Floor, No:192, 7th Cross St, Mogappair West, Nolambur,
 *            Mogappair, Chennai, Tamil Nadu 600095, India
 * - Phone: +91 73972 87999
 * - Official Website: https://www.avrhomes.in
 */
export const AVR_HOMES_GOOGLE_PLACE = {
  placeId: 'ChIJC0X0v-ZjUjoRE5v4clWgfVA',
  businessName: 'AVR Homes',
  locality: 'Mogappair, Chennai',
  verifiedGoogleMapsUrl: 'https://maps.google.com/?cid=5799968183984626451',
  reviewsEndpoint: '/api/google-reviews',
  allowedStarRatings: [4, 5] as const,
} as const;
