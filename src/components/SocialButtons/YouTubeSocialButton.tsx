import { CORPORATE_CONFIG } from '../../config/siteConfig';

const YOUTUBE_URL =
  CORPORATE_CONFIG.socials.find((s) => s.name === 'YouTube')?.href ??
  'https://www.youtube.com/@avrhomeschennai';

export function YouTubeSocialButton() {
  return (
    <a
      href={YOUTUBE_URL}
      className="avr-social-button avr-youtube"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit AVR HOMES on YouTube"
    >
      <span className="avr-social-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8Z" />
          <path className="avr-youtube-play" d="m9.6 15.6 6.2-3.6-6.2-3.6v7.2Z" />
        </svg>
      </span>
      <span className="avr-social-label">YouTube</span>
    </a>
  );
}
