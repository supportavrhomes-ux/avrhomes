import { CORPORATE_CONFIG } from '../../config/siteConfig';

const INSTAGRAM_URL =
  CORPORATE_CONFIG.socials.find((s) => s.name === 'Instagram')?.href ??
  'https://www.instagram.com/avr__homes/';

export function InstagramSocialButton() {
  return (
    <a
      href={INSTAGRAM_URL}
      className="avr-social-button avr-instagram"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit AVR HOMES on Instagram"
    >
      <span className="avr-social-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
        </svg>
      </span>
      <span className="avr-social-label">Instagram</span>
    </a>
  );
}
