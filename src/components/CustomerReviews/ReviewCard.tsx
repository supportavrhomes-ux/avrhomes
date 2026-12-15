import { memo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { GoogleCustomerReview } from '../../types/reviews';
import { StarRatingDisplay } from './GoogleRatingSummary';

interface ReviewCardProps {
  review: GoogleCustomerReview;
  /** True for non-interactive visual wrap-around clones in the infinite loop track. */
  decorative?: boolean;
  onExpandChange?: (expanded: boolean) => void;
}

const EXPAND_THRESHOLD_CHARS = 210;

function formatPublishDate(publishTime: string | null): string | null {
  if (!publishTime) return null;
  const parsed = new Date(publishTime);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });
}

function GoogleSourceMark() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#5A5C56]">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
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
      Google Review
    </span>
  );
}

export const ReviewCard = memo(function ReviewCard({
  review,
  decorative = false,
  onExpandChange,
}: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false);

  const formattedDate = formatPublishDate(review.publishTime);
  const dateLabel =
    formattedDate && review.relativePublishTimeDescription
      ? `${formattedDate} · ${review.relativePublishTimeDescription}`
      : formattedDate || review.relativePublishTimeDescription;

  const isLong = review.text.length > EXPAND_THRESHOLD_CHARS;

  const toggleExpand = () => {
    const next = !expanded;
    setExpanded(next);
    onExpandChange?.(next);
  };

  return (
    <article
      className="h-full rounded-lg border border-[#D8C8B3] bg-[#FFFFFF] shadow-[0_6px_22px_-12px_rgba(41,43,39,0.12)] hover:border-[#A65F45]/75 hover:shadow-[0_12px_28px_-14px_rgba(41,43,39,0.18)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between"
      aria-hidden={decorative ? true : undefined}
    >
      <div>
        {/* Original Star Rating & Google Reviews Source Indicator */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#D8C8B3]/65">
          <div className="inline-flex items-center gap-2">
            <StarRatingDisplay rating={review.rating} size="sm" />
            <span className="text-xs font-medium text-[#292B27] tabular-nums">
              {review.rating}.0
            </span>
          </div>
          <GoogleSourceMark />
        </div>

        {/* Original Verbatim Customer Review Text */}
        <blockquote className="mt-5">
          <p
            className={`text-sm font-light leading-[1.78] text-[#292B27]/88 whitespace-pre-line ${
              isLong && !expanded ? 'line-clamp-5' : ''
            }`}
          >
            “{review.text}”
          </p>
        </blockquote>

        {isLong && (
          <button
            type="button"
            tabIndex={decorative ? -1 : undefined}
            onClick={toggleExpand}
            className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A65F45] hover:text-[#292B27] transition-colors cursor-pointer"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Reviewer Name & Publication Date */}
      <footer className="mt-6 pt-4 border-t border-[#D8C8B3]/65 flex items-end justify-between gap-3">
        <div className="min-w-0">
          {review.authorUri ? (
            <a
              href={review.authorUri}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={decorative ? -1 : undefined}
              className="block font-serif text-xl font-normal text-[#292B27] hover:text-[#A65F45] transition-colors truncate"
            >
              {review.authorName}
            </a>
          ) : (
            <p className="font-serif text-xl font-normal text-[#292B27] truncate">
              {review.authorName}
            </p>
          )}
          {dateLabel && (
            <p className="mt-0.5 text-[11px] font-light tracking-[0.04em] text-[#5A5C56]">
              {dateLabel}
            </p>
          )}
        </div>

        {review.googleMapsUri && (
          <a
            href={review.googleMapsUri}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={decorative ? -1 : undefined}
            aria-label={`Read ${review.authorName}'s review on Google Reviews`}
            className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#5A5C56] hover:text-[#A65F45] transition-colors shrink-0"
          >
            Google
            <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </footer>
    </article>
  );
});
