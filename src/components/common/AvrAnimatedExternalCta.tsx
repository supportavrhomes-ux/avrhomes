import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.03 2C6.5 2 2.02 6.48 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm0 18.22c-1.56 0-3.09-.42-4.42-1.21l-.32-.19-3.04.8.81-2.96-.21-.33a8.2 8.2 0 0 1-1.26-4.33c0-4.53 3.69-8.22 8.24-8.22 2.2 0 4.27.86 5.82 2.41a8.17 8.17 0 0 1 2.41 5.81c0 4.53-3.69 8.22-8.23 8.22Zm4.51-6.16c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.47c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.47-.29Z" />
    </svg>
  );
}

export function YouTubePlayIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"
      />
    </svg>
  );
}

export type AvrAnimatedExternalCtaVariant = 'whatsapp' | 'youtube';

export interface AvrAnimatedExternalCtaProps {
  variant: AvrAnimatedExternalCtaVariant;
  href: string;
  label?: string;
  ariaLabel: string;
  fullWidth?: boolean;
  className?: string;
}

const DEFAULT_LABELS: Record<AvrAnimatedExternalCtaVariant, string> = {
  whatsapp: 'ENQUIRE ON WHATSAPP',
  youtube: 'WATCH ON YOUTUBE',
};

/**
 * Shared animated pill CTA extracted from the approved AVR HOMES homepage WhatsApp CTA.
 * Reuses the exact Warm Ivory capsule, rotating Terracotta outline ring, staggered character
 * hover wave, scaling platform icon, and animated external-link arrow for WhatsApp and YouTube CTAs.
 */
export function AvrAnimatedExternalCta({
  variant,
  href,
  label,
  ariaLabel,
  fullWidth = false,
  className = '',
}: AvrAnimatedExternalCtaProps) {
  const displayLabel = (label ?? DEFAULT_LABELS[variant]).toUpperCase();
  const wrapClasses = [
    'avr-whatsapp-button-wrap',
    fullWidth ? 'avr-whatsapp-button-wrap-full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const platformClass = variant === 'youtube' ? 'avr-youtube-cta' : 'avr-whatsapp-cta';

  return (
    <div className={wrapClasses}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={`avr-whatsapp-button ${platformClass} ${className}`.trim()}
      >
        <span className="avr-whatsapp-outline" aria-hidden="true" />

        <span className="avr-whatsapp-icon" aria-hidden="true">
          {variant === 'youtube' ? <YouTubePlayIcon /> : <WhatsAppIcon />}
        </span>

        <span className="avr-whatsapp-label" aria-label={displayLabel}>
          {displayLabel.split('').map((char, index) => (
            <span
              key={index}
              aria-hidden="true"
              style={{ '--i': index } as CSSProperties}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>

        <span className="avr-whatsapp-arrow" aria-hidden="true">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </a>
    </div>
  );
}
