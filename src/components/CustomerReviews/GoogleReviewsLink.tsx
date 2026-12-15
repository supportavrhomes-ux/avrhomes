import { ArrowUpRight } from 'lucide-react';
import { AVR_HOMES_GOOGLE_PLACE } from '../../services/googlePlaces/placesConfig';

interface GoogleReviewsLinkProps {
  href?: string;
  className?: string;
}

export function GoogleReviewsLink({
  href = AVR_HOMES_GOOGLE_PLACE.verifiedGoogleMapsUrl,
  className = '',
}: GoogleReviewsLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View All Google Reviews for AVR Homes on Google Maps (opens in a new tab)"
      className={`inline-flex items-center justify-center gap-2 border border-[#292B27] bg-transparent hover:bg-[#292B27] hover:text-[#F5F1E9] text-[#292B27] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 whitespace-nowrap ${className}`}
    >
      <span>View All Google Reviews</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
    </a>
  );
}
