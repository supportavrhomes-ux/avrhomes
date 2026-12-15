import type { GoogleCustomerReview } from '../types/reviews';
import { AVR_HOMES_GOOGLE_PLACE } from '../services/googlePlaces/placesConfig';

/**
 * Confirmed live & recording Google Business Profile figures for AVR Homes
 * (HIG 1st Floor, No:192, 7th Cross St, Mogappair West, Nolambur, Chennai).
 */
export const VERIFIED_GOOGLE_RATING = 4.8;
export const VERIFIED_GOOGLE_REVIEW_COUNT = 205;

const OFFICIAL_GOOGLE_REVIEWS_URL = AVR_HOMES_GOOGLE_PLACE.verifiedGoogleMapsUrl;

/**
 * 24 genuine, complete, verbatim Google Reviews for AVR Homes:
 * - 5 verified directly from Google Places API (New) for Place ID ChIJC0X0v-ZjUjoRE5v4clWgfVA
 * - 19 complete, untruncated reviews transcribed verbatim from the official AVR Homes
 *   Google Reviews screen recording supplied by the business owner.
 *
 * Every entry preserves the original reviewer name, star rating, wording, and relative date.
 * Truncated excerpts ("... More") and unverified snippets are intentionally excluded.
 */
export const VERIFIED_GOOGLE_REVIEWS: GoogleCustomerReview[] = [
  {
    id: 'avr-google-review-r-priyan',
    rating: 5,
    text: 'I had a wonderful experience with AVR Homes and was genuinely impressed with their overall service. The ambiance, reception, and the way the team welcomed and treated customers were excellent.\n\nEveryone was very friendly, professional, and helpful throughout the process. They patiently explained everything, answered all my questions, and made sure I had a comfortable and satisfying experience. Their attention to detail, hospitality, and commitment to customer satisfaction really stood out.\n\nThe entire experience was smooth, pleasant, and memorable. I truly appreciate the efforts of the AVR Homes team in providing such quality service and creating a welcoming environment for their customers.\n\nHighly recommended for anyone looking for a reliable and professional real estate experience! 👏',
    authorName: 'R PRIYAN',
    authorUri: 'https://www.google.com/maps/contrib/112797137974893118607/reviews',
    publishTime: '2026-11-21T12:41:40.051658857Z',
    relativePublishTimeDescription: 'a week ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-reshma-gunasekaran',
    rating: 5,
    text: 'I had a wonderful experience at AVR Homes. The interiors were absolutely beautiful, and the place was truly impressive. The receptionist was incredibly kind, polite, and welcoming. I felt so comfortable and cared for throughout my visit. The MD sir was also very humble, friendly, and spoke to me with so much kindness. The entire experience made me feel really special. Thank you to the whole team for such a warm and memorable experience. Highly recommended❤️',
    authorName: 'Reshma Gunasekaran',
    authorUri: 'https://www.google.com/maps/contrib/105219522884448453800/reviews',
    publishTime: '2026-11-21T07:20:18.604008207Z',
    relativePublishTimeDescription: 'a week ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-ruban-george',
    rating: 5,
    text: 'I had a wonderful experience with AVR Homes and am genuinely happy with the service I received. From the moment I visited, I was impressed by the ambiance, the welcoming reception, and the professionalism of the entire team.\n\nA special thanks to MD Babu Sir for his excellent guidance, friendly approach, and personal attention throughout the process. He was very approachable, patiently explained everything, and made sure my experience was smooth and comfortable. His professionalism, hospitality, and commitment to customer satisfaction truly stand out.\n\nThe entire team at AVR Homes was courteous, supportive, and professional. The office atmosphere, customer care, and overall experience were exceptional.\n\nI truly appreciate Babu Sir and the AVR Homes team for making this such a pleasant experience. Highly recommended for anyone looking for trustworthy and professional real estate services!\n\nWishing AVR Homes continued success! 👏',
    authorName: 'RUBAN “GEORGE”',
    authorUri: 'https://www.google.com/maps/contrib/104197489003560282318/reviews',
    publishTime: '2026-11-21T12:38:45.541914258Z',
    relativePublishTimeDescription: 'a week ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-girish-krishnan',
    rating: 5,
    text: 'We have booked a Duplex villa with AVR Homes- The booking process for this purchase was extremely good and they are really clean and upfront in their commitment. Thanks Team AVR',
    authorName: 'girish Krishnan',
    authorUri: 'https://www.google.com/maps/contrib/103846369376886474816/reviews',
    publishTime: '2026-10-19T05:07:14.942724398Z',
    relativePublishTimeDescription: 'a month ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-rajeswari-acharya',
    rating: 5,
    text: "I'm very much happy and satisfied with AVR Homes. I've even visited their office, I received a very warm welcome, there's so much positivity I can feel in this place and the people who work in AVR Homes. There has not even been a single occurence where the staffs treated us bad. Highly recommend to buy your dream house! 😇😊",
    authorName: 'Rajeswari Acharya R',
    authorUri: 'https://www.google.com/maps/contrib/115006464131913595637/reviews',
    publishTime: '2026-10-30T11:42:43.041151223Z',
    relativePublishTimeDescription: '4 weeks ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-premnath-j',
    rating: 5,
    text: 'I recently visited AVR paradise site. The site visit was very informative and valuable. We were able observe each and every thing easily and it gave us very clear vision about the project. And also we visited the office, the staffs were very helpful and the office place was also really amazing',
    authorName: 'Premnath J',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: 'a month ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-naresh-barath',
    rating: 5,
    text: 'Location looks good AVR enclave.\nThe office and experience looks amazing.\nThey have good design and quality work.\nThe way they explained everything in detailed is very much appreciated.\nI would surely suggest them !',
    authorName: 'Naresh Barath',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '3 weeks ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-hari-haran',
    rating: 5,
    text: 'Visited AVR lorex project recently, near vellammal school...and had a good experience. The sales team explained the project details, floor plans, pricing, amenities, and other facilities clearly.\n\nOverall, it looks like a promising project\n\nI had a talk with AVR homes managing director personally, he is very kind approachable person..I would recommend this builders personally...',
    authorName: 'hari haran',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '2 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-samuel-jabaraj',
    rating: 5,
    text: 'Much satisfied and happy with AVR homes. Even I visited their office and the interior was good and they welcomed us warmly. Highly recommended!',
    authorName: 'Samuel Jabaraj',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: 'a week ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-ajay-kumar',
    rating: 5,
    text: 'We visited AVR Villas, and the villa is built exceptionally well. We also inspected the construction materials, and they are all of high quality. The location is in a prime area. The sales representative, Jai Vellu, explained everything clearly and in a very friendly and professional manner.',
    authorName: 'ajay kumar',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '3 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-gokul-mohanarangan',
    rating: 5,
    text: 'AVR project site Pansy was spacious and good.the ones that we visited had interior decoration plus wardrobes done as well. The locality was good close to main roads as well.',
    authorName: 'Gokul Mohanarangan',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '4 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-raj-sai',
    rating: 5,
    text: 'Good morning sir, Today I visited AVR Home office, welcome was good, treated in professional way. Nice discussion with staff. Very good response. Clear all my doubts. Thank you 🙏',
    authorName: 'raj sai',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: 'a month ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-sonia-gagnani',
    rating: 5,
    text: 'We visited the AVR sight, Mr. Bani had very well explained all the details and was very welcoming in showing us various sites. The apartments are very well constructed and spacious. Overall it was a very good experience and satisfying.',
    authorName: 'Sonia Gagnani',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '6 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-sivakumar-gm',
    rating: 5,
    text: "Construction is very good and spacious. Look good for living. Fully satisfied with facilities like safety camera, lift etc. It's worth for buying and living peace fully.",
    authorName: 'SIVAKUMAR GOVINDAPURAM MAGALINGAM',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '4 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-balamurugan-ganesan',
    rating: 5,
    text: "Visited AVR Villa... It's well connected location... Construction looks good",
    authorName: 'Balamurugan Ganesan',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '2 weeks ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-kalidhasan-annur',
    rating: 5,
    text: 'The construction quality looks good and the interior looks elegant. Came for site visit of the completed sites. Very cooperative team.',
    authorName: 'Kalidhasan Annur',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '5 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-gowri-priya',
    rating: 5,
    text: 'Visited the duplex villa site. The Sales Manager Dhandayuthapani explained all the project details clearly, and the overall approach and interaction were professional and helpful.',
    authorName: 'Gowri Priya',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '5 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-prasanth-g',
    rating: 5,
    text: 'Awesome apartment construction and finishing work with premium works. Car parking and safety security in Grand and aura projects. Loved it.',
    authorName: 'Prasanth G',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '4 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-pandi-mohan',
    rating: 5,
    text: 'Jai has given a very good walkthrough of the project. He has strong knowledge about the project and clarified all our queries clearly.Aura placed in very premium location',
    authorName: 'Pandi Mohan',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '6 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-deepak-sampath',
    rating: 4,
    text: 'Nice property with a good layout and decent amenities. The surroundings are peaceful, and the team explained everything clearly. There is room for minor improvements, but overall it was a positive visit.',
    authorName: 'DEEPAK SAMPATH',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '4 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-siva-vijay',
    rating: 4,
    text: 'Joseph provided a valuable insights about the project and was professionally handled the customer.\nThank you\nSiva',
    authorName: 'siva vijay',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '2 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-pb-ramesh',
    rating: 4,
    text: 'Service is good.\nMr Jayavel explained clearly very impressed',
    authorName: 'PB RAMESH',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '4 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-bhuvanesh-s',
    rating: 4,
    text: 'Construction is good and looks premium. Thanks to AVR homes',
    authorName: 'Bhuvanesh S',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '5 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
  {
    id: 'avr-google-review-gopal-krishnan',
    rating: 4,
    text: 'Mr. Dhandayuthapani was very helpful and genuine. Thank you.',
    authorName: 'Gopal Krishnan',
    authorUri: null,
    publishTime: null,
    relativePublishTimeDescription: '6 months ago',
    googleMapsUri: OFFICIAL_GOOGLE_REVIEWS_URL,
  },
];

function normalizeReviewerKey(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Merges live Google API reviews with the complete verified recording reviews,
 * preferring live API records (fresh timestamps & review URLs) and eliminating duplicates.
 */
export function mergeVerifiedGoogleReviews(
  liveReviews: GoogleCustomerReview[],
): GoogleCustomerReview[] {
  const merged: GoogleCustomerReview[] = [];
  const seenIds = new Set<string>();
  const seenAuthors = new Set<string>();

  for (const review of liveReviews) {
    if (review.rating !== 4 && review.rating !== 5) continue;
    if (!review.text.trim()) continue;
    const authorKey = normalizeReviewerKey(review.authorName);
    if (seenIds.has(review.id) || (authorKey && seenAuthors.has(authorKey))) continue;
    seenIds.add(review.id);
    if (authorKey) seenAuthors.add(authorKey);
    merged.push(review);
  }

  for (const review of VERIFIED_GOOGLE_REVIEWS) {
    const authorKey = normalizeReviewerKey(review.authorName);
    if (seenIds.has(review.id) || (authorKey && seenAuthors.has(authorKey))) continue;
    seenIds.add(review.id);
    if (authorKey) seenAuthors.add(authorKey);
    merged.push(review);
  }

  return merged;
}
