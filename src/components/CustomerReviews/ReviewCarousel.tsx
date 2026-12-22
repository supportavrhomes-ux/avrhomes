import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GoogleCustomerReview } from '../../types/reviews';
import { ReviewCard } from './ReviewCard';

interface ReviewCarouselProps {
  reviews: GoogleCustomerReview[];
}

const DESKTOP_SPEED_PX_PER_SEC = 44;
const MOBILE_SPEED_PX_PER_SEC = 34;

/**
 * Seamless infinite right-to-left review carousel with full user control:
 * - Continuous GPU-smooth horizontal glide driven by requestAnimationFrame + scrollLeft.
 * - Duplicates the track visually (aria-hidden) for zero blank space and zero loop jumps.
 * - Pauses smoothly on hover, keyboard focus, touch swipe, review expansion, or off-screen.
 * - Supports native manual horizontal scrolling, mobile touch swipe, and Left/Right buttons.
 * - Respects prefers-reduced-motion by disabling auto-scroll and showing only the unique sequence.
 */
export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const primarySetRef = useRef<HTMLDivElement>(null);

  const halfWidthRef = useRef(0);
  const posRef = useRef(0);
  const hoverPausedRef = useRef(false);
  const focusPausedRef = useRef(false);
  const touchPausedRef = useRef(false);
  const manualSteppingRef = useRef(false);
  const inViewRef = useRef(true);
  const expandedCountRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Defensive deduplication + strict 4-star & 5-star preservation
  const uniqueReviews = useMemo(() => {
    const seen = new Set<string>();
    return reviews.filter((review) => {
      if (review.rating !== 4 && review.rating !== 5) return false;
      if (!review.text.trim()) return false;
      if (seen.has(review.id)) return false;
      seen.add(review.id);
      return true;
    });
  }, [reviews]);

  const handleExpandChange = useCallback((expanded: boolean) => {
    expandedCountRef.current = Math.max(0, expandedCountRef.current + (expanded ? 1 : -1));
  }, []);

  // Track reduced-motion media query live
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Cache exact primary-set pixel width via ResizeObserver (zero forced layout in rAF)
  useEffect(() => {
    const primary = primarySetRef.current;
    if (!primary) return;

    const measure = () => {
      halfWidthRef.current = primary.offsetWidth;
    };
    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(primary);
    return () => observer.disconnect();
  }, [uniqueReviews.length]);

  const startRafRef = useRef<(() => void) | null>(null);

  // Pause animation automatically when scrolled off-screen
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? true;
        inViewRef.current = isVisible;
        if (isVisible) {
          startRafRef.current?.();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // Seamless infinite wrap helper for both auto-scroll and manual/touch scroll
  const wrapScrollIfNeeded = useCallback(() => {
    const viewport = viewportRef.current;
    const halfWidth = halfWidthRef.current;
    if (!viewport || halfWidth <= 0 || reducedMotion) return;

    if (viewport.scrollLeft >= halfWidth) {
      viewport.scrollLeft -= halfWidth;
      posRef.current = viewport.scrollLeft;
    } else if (viewport.scrollLeft < 0) {
      viewport.scrollLeft += halfWidth;
      posRef.current = viewport.scrollLeft;
    }
  }, [reducedMotion]);

  // Continuous right-to-left rAF glide loop (stops scheduling while off-screen)
  useEffect(() => {
    if (reducedMotion || uniqueReviews.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      rafId = 0;
      if (!inViewRef.current) {
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const viewport = viewportRef.current;
      const halfWidth = halfWidthRef.current;
      const isPaused =
        hoverPausedRef.current ||
        focusPausedRef.current ||
        touchPausedRef.current ||
        manualSteppingRef.current ||
        expandedCountRef.current > 0;

      if (viewport && halfWidth > 0 && !isPaused) {
        const speed = window.innerWidth < 640 ? MOBILE_SPEED_PX_PER_SEC : DESKTOP_SPEED_PX_PER_SEC;
        posRef.current += speed * dt;

        if (posRef.current >= halfWidth) {
          posRef.current -= halfWidth;
        }
        viewport.scrollLeft = posRef.current;
      }

      rafId = window.requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (rafId === 0 && inViewRef.current) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(step);
      }
    };

    startRafRef.current = startLoop;
    startLoop();
    return () => {
      startRafRef.current = null;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, uniqueReviews.length]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const scheduleManualResume = useCallback((delayMs = 900) => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      const viewport = viewportRef.current;
      if (viewport) {
        wrapScrollIfNeeded();
        posRef.current = viewport.scrollLeft;
      }
      touchPausedRef.current = false;
      manualSteppingRef.current = false;
      resumeTimerRef.current = null;
    }, delayMs);
  }, [wrapScrollIfNeeded]);

  if (uniqueReviews.length === 0) return null;

  const cardSlotClass = 'w-[calc(100vw-2.5rem)] max-w-[356px] sm:max-w-none sm:w-[340px] lg:w-[390px] shrink-0';

  return (
    <div
      className="relative"
      aria-roledescription="carousel"
      aria-label={`Verified Google customer reviews (${uniqueReviews.length} unique reviews)`}
    >
      {/* Masked Viewport with Native Scroll, Touch Swipe & Subtle Edge Fades */}
      <div className="relative">
        <div
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#F5F1E9] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#F5F1E9] to-transparent"
          aria-hidden="true"
        />

        <div
          ref={viewportRef}
          className="avr-reviews-scroller overflow-x-auto pb-2"
          onMouseEnter={() => {
            hoverPausedRef.current = true;
          }}
          onMouseLeave={() => {
            const viewport = viewportRef.current;
            if (viewport) {
              wrapScrollIfNeeded();
              posRef.current = viewport.scrollLeft;
            }
            hoverPausedRef.current = false;
          }}
          onFocus={() => {
            focusPausedRef.current = true;
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              const viewport = viewportRef.current;
              if (viewport) {
                wrapScrollIfNeeded();
                posRef.current = viewport.scrollLeft;
              }
              focusPausedRef.current = false;
            }
          }}
          onTouchStart={() => {
            touchPausedRef.current = true;
            if (resumeTimerRef.current !== null) {
              window.clearTimeout(resumeTimerRef.current);
              resumeTimerRef.current = null;
            }
          }}
          onTouchEnd={() => {
            scheduleManualResume(1400);
          }}
          onTouchCancel={() => {
            scheduleManualResume(600);
          }}
          onWheel={() => {
            manualSteppingRef.current = true;
            scheduleManualResume(1200);
          }}
          onScroll={() => {
            if (
              hoverPausedRef.current ||
              touchPausedRef.current ||
              manualSteppingRef.current ||
              focusPausedRef.current
            ) {
              wrapScrollIfNeeded();
              if (viewportRef.current) {
                posRef.current = viewportRef.current.scrollLeft;
              }
            }
          }}
        >
          <div ref={trackRef} className="flex w-max items-stretch">
            {/* Primary Accessible Sequence — Exact Unique Verified Google Reviews */}
            <div ref={primarySetRef} role="list" className="flex shrink-0 items-stretch gap-6 pr-6">
              {uniqueReviews.map((review) => (
                <div key={review.id} role="listitem" className={cardSlotClass}>
                  <ReviewCard review={review} onExpandChange={handleExpandChange} />
                </div>
              ))}
            </div>

            {/* Seamless Infinite Loop Mirror (Hidden from Screen Readers, Tab Order & Reduced Motion) */}
            {!reducedMotion && (
              <div aria-hidden="true" className="avr-reviews-clone flex shrink-0 items-stretch gap-6 pr-6">
                {uniqueReviews.map((review) => (
                  <div key={`loop-${review.id}`} className={cardSlotClass}>
                    <ReviewCard
                      review={review}
                      decorative
                      onExpandChange={handleExpandChange}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
