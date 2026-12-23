import { ResponsiveImage } from './ResponsiveImage';

interface BrandLogoProps {
  compact?: boolean;
  variant?: 'light' | 'dark';
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
}

/**
 * Complete approved original AVR HOMES brand logo artwork (blue house emblem,
 * bold AVR HOMES wordmark, orange accent rules, and "Creating Dreams" tagline).
 * Preserves original proportions, typography, and brand colors without HTML text recreation.
 * Renders genuinely transparent PNGs tailored for light (#F5F1E9) and dark (#292B27) surfaces
 * with no background panel, card, or rectangular border.
 */
export function BrandLogo({
  compact = false,
  variant = 'light',
  loading = 'eager',
  decoding = 'async',
}: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';

  const imgClassName = compact
    ? 'h-[70px] sm:h-[80px] md:h-[88px] lg:h-[94px] w-auto max-w-none object-contain shrink-0 block select-none'
    : 'h-[96px] sm:h-[108px] lg:h-[120px] w-auto max-w-none object-contain shrink-0 block select-none';

  return (
    <span className="inline-flex items-center shrink-0">
      <ResponsiveImage
        src={isDarkSurface ? '/logo/avr-homes-footer-logo.png' : '/logo/avr-homes-header-logo.png'}
        alt="AVR HOMES — Creating Dreams"
        width={487}
        height={380}
        loading={loading}
        decoding={decoding}
        className={imgClassName}
      />
    </span>
  );
}

export function EditorialRule({
  label,
  dark = false,
  centered = false,
}: {
  label: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={`inline-flex max-w-full items-center gap-3.5 ${centered ? 'justify-center' : ''}`}
    >
      {centered && (
        <span
          className={`h-px w-8 shrink-0 ${dark ? 'bg-[#F2E5CE]/55' : 'bg-[#8F4B32]/45'}`}
          aria-hidden="true"
        />
      )}
      <span
        className={`font-sans text-[11px] font-semibold uppercase tracking-[0.22em] leading-snug ${
          dark ? 'text-[#F2E5CE]' : 'text-[#8F4B32]'
        }`}
      >
        {label}
      </span>
      <span
        className={`h-px w-8 shrink-0 ${dark ? 'bg-[#F2E5CE]/55' : 'bg-[#8F4B32]/45'}`}
        aria-hidden="true"
      />
    </div>
  );
}

export function SkylineLineArt({
  className = 'w-full h-14',
  stroke = '#D8C8B3',
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 900 90"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke={stroke} strokeWidth="0.9" strokeOpacity="0.45">
        <line x1="10" y1="84" x2="890" y2="84" />
        <rect x="45" y="46" width="32" height="38" />
        <line x1="53" y1="54" x2="53" y2="78" />
        <line x1="61" y1="54" x2="61" y2="78" />
        <line x1="69" y1="54" x2="69" y2="78" />
        <rect x="92" y="30" width="42" height="54" />
        <path d="M100 30V22H126V30" />
        <rect x="150" y="52" width="28" height="32" />
        <rect x="195" y="20" width="46" height="64" />
        <line x1="205" y1="30" x2="231" y2="30" />
        <line x1="205" y1="40" x2="231" y2="40" />
        <line x1="205" y1="50" x2="231" y2="50" />
        <line x1="205" y1="60" x2="231" y2="60" />
        <rect x="260" y="38" width="38" height="46" />
        <rect x="315" y="14" width="52" height="70" />
        <path d="M341 4V14" />
        <line x1="326" y1="24" x2="356" y2="24" />
        <line x1="326" y1="34" x2="356" y2="34" />
        <line x1="326" y1="44" x2="356" y2="44" />
        <line x1="326" y1="54" x2="356" y2="54" />
        <rect x="385" y="42" width="34" height="42" />
        <rect x="438" y="26" width="44" height="58" />
        <rect x="500" y="18" width="50" height="66" />
        <line x1="512" y1="28" x2="538" y2="28" />
        <line x1="512" y1="38" x2="538" y2="38" />
        <line x1="512" y1="48" x2="538" y2="48" />
        <rect x="568" y="44" width="36" height="40" />
        <rect x="622" y="24" width="48" height="60" />
        <rect x="688" y="36" width="34" height="48" />
        <rect x="740" y="20" width="46" height="64" />
        <rect x="804" y="46" width="38" height="38" />
      </g>
    </svg>
  );
}
