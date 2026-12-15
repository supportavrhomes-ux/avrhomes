import { Star } from 'lucide-react';

interface GoogleRatingSummaryProps {
  overallRating: number | null;
  totalReviewCount: number | null;
  retrievedReviewCount: number;
  displayedReviewCount: number;
}

function GoogleMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.57.38-2.29V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4.01 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  );
}

export function StarRatingDisplay({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' }) {
  const starCls = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const clamped = Math.max(0, Math.min(5, rating));

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`${clamped.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const fillFraction = Math.max(0, Math.min(1, clamped - (index - 1)));
        const fillPercent = Math.round(fillFraction * 100);

        return (
          <span key={index} className={`relative inline-block ${starCls}`}>
            <Star className={`${starCls} text-[#D8C8B3] stroke-[1.4]`} />
            {fillPercent > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <Star className={`${starCls} fill-[#A65F45] text-[#A65F45] stroke-[1.4]`} />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function GoogleRatingSummary({
  overallRating,
  totalReviewCount,
  retrievedReviewCount,
  displayedReviewCount,
}: GoogleRatingSummaryProps) {
  return (
    <div className="border border-[#D8C8B3] bg-[#FFFFFF] px-6 py-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
      {/* Overall Live Google Rating */}
      <div className="flex items-baseline gap-2.5 sm:border-r sm:border-[#D8C8B3] sm:pr-7">
        <span className="font-serif text-4xl sm:text-5xl font-light text-[#292B27] leading-none tabular-nums">
          {overallRating !== null ? overallRating.toFixed(1) : '—'}
        </span>
        <span className="text-xs font-light uppercase tracking-[0.14em] text-[#5A5C56]">/ 5.0</span>
      </div>

      {/* Visual Stars, Total Count & Transparent API Selection Note */}
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          {overallRating !== null && <StarRatingDisplay rating={overallRating} size="md" />}
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#292B27]">
            <GoogleMark />
            Google Business Profile
          </span>
        </div>

        <p className="text-sm font-normal text-[#292B27] tabular-nums">
          {totalReviewCount !== null ? (
            <>
              Overall rating across{' '}
              <span className="font-medium">{totalReviewCount.toLocaleString('en-IN')} Google reviews</span>
            </>
          ) : (
            'Verified Google Business listing'
          )}
        </p>

        {displayedReviewCount > 0 && (
          <p className="text-xs font-light text-[#5A5C56] leading-relaxed">
            Displaying {displayedReviewCount} verified 4★ &amp; 5★{' '}
            {displayedReviewCount === 1 ? 'review' : 'reviews'} selected from {retrievedReviewCount}{' '}
            recent {retrievedReviewCount === 1 ? 'review' : 'reviews'} returned by Google Places API.
          </p>
        )}
      </div>
    </div>
  );
}
