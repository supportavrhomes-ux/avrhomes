import { CORPORATE_CONFIG } from '../../config/siteConfig';

const FACEBOOK_URL =
  CORPORATE_CONFIG.socials.find((s) => s.name === 'Facebook')?.href ??
  'https://www.facebook.com/avrpropertieschennai';

export function FacebookSocialButton() {
  return (
    <a
      href={FACEBOOK_URL}
      className="avr-social-button avr-facebook"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit AVR HOMES on Facebook"
    >
      <span className="avr-social-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.4V13h2.8v8h3.3Z" />
        </svg>
      </span>
      <span className="avr-social-label">Facebook</span>
    </a>
  );
}
