import { useEffect, useMemo, useState } from 'react';
import { RevealText } from '../common/MotionPrimitives';
import {
  fetchAvrHomesGoogleReviews,
  getCachedGoogleReviews,
} from '../../services/googlePlaces/reviewsService';
import {
  mergeVerifiedGoogleReviews,
  VERIFIED_GOOGLE_REVIEWS,
} from '../../data/verifiedGoogleReviews';
import type { GoogleReviewsData } from '../../types/reviews';
import { ReviewCarousel } from './ReviewCarousel';

export function CustomerReviews() {
  const [liveData, setLiveData] = useState<GoogleReviewsData | null>(() =>
    getCachedGoogleReviews(),
  );

  useEffect(() => {
    if (liveData) return;

    let cancelled = false;
    fetchAvrHomesGoogleReviews()
      .then((data) => {
        if (!cancelled) setLiveData(data);
      })
      .catch(() => {
        // Silently keep the verified Google Reviews dataset when live API is temporarily unavailable
      });

    return () => {
      cancelled = true;
    };
  }, [liveData]);

  const mergedReviews = useMemo(
    () =>
      liveData?.reviews?.length
        ? mergeVerifiedGoogleReviews(liveData.reviews)
        : VERIFIED_GOOGLE_REVIEWS,
    [liveData],
  );

  return (
    <section
      id="reviews"
      className="bg-[#F5F1E9] py-20 md:py-28 border-t border-[#D8C8B3] scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Editorial Header */}
        <div className="pb-10 border-b border-[#D8C8B3]">
          <div className="max-w-2xl">
            <RevealText delay={0.05}>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-[54px] font-light text-[#292B27] leading-[1.06]">
                What Our Customers Say
              </h2>
            </RevealText>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl font-light text-[#A65F45]">
              Stories Built On Trust.
            </p>
          </div>
        </div>

        {/* Continuous Infinite Looping Google Customer Reviews Carousel */}
        <div className="mt-10">
          <ReviewCarousel reviews={mergedReviews} />
        </div>
      </div>
    </section>
  );
}
