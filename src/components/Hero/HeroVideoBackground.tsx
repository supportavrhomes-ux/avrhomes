import { useEffect, useRef, useState } from 'react';

interface HeroVideoBackgroundProps {
  src: string;
  poster: string;
  alt: string;
}

/**
 * Full-bleed responsive hero background video with instant poster fallback,
 * guaranteed muted inline autoplay, graceful autoplay-restriction handling,
 * and automatic pause when off-screen or when the browser tab is hidden.
 */
export function HeroVideoBackground({ src, poster, alt }: HeroVideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || hasError) return;

    // Explicitly enforce muted DOM property so Safari/iOS allows silent autoplay
    video.defaultMuted = true;
    video.muted = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    let isInViewport = true;

    const syncPlayback = () => {
      if (!video) return;
      if (isInViewport && !document.hidden) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Gracefully retain poster frame if browser power-saving blocks autoplay
          });
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isInViewport = entry.isIntersecting;
              syncPlayback();
            },
            { threshold: 0.05 },
          )
        : null;

    observer?.observe(container);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [hasError]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#1E201D]">
      {/* Immediate fallback / poster image preventing blank or black frames */}
      <img
        src={poster}
        alt={alt}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {!hasError && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setHasError(true)}
          className="relative h-full w-full object-cover object-center pointer-events-none"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
