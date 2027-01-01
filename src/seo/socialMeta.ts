import { CORPORATE_CONFIG } from '../config/siteConfig';
import type { ProjectSlug } from '../types/project';

export interface SocialImageSpec {
  path: string;
  width: number;
  height: number;
  type: 'image/jpeg' | 'image/png' | 'image/webp';
}

export interface ResolvedSocialImage {
  path: string;
  url: string;
  secureUrl: string;
  width: number;
  height: number;
  type: string;
  alt: string;
}

/**
 * Existing verified homepage social-sharing image (kept untouched).
 */
export const HOME_OG_IMAGE: SocialImageSpec = {
  path: '/images/corporate/hero-cinematic.jpg',
  width: 1672,
  height: 941,
  type: 'image/jpeg',
};

/**
 * Dedicated 1200×630 progressive JPEG social-sharing previews generated from each
 * project's real architectural elevation photograph and the official AVR HOMES logo.
 * Kept under ~170 KB each for reliable, fast fetching across WhatsApp, Facebook,
 * LinkedIn, Telegram, X (Twitter), and iMessage.
 */
export const PROJECT_OG_IMAGES: Record<ProjectSlug, SocialImageSpec> = {
  'avr-aura': {
    path: '/images/og/avr-aura-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-lorex': {
    path: '/images/og/avr-lorex-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-luxe': {
    path: '/images/og/avr-luxe-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-vista': {
    path: '/images/og/avr-vista-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-grand': {
    path: '/images/og/avr-grand-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-pansy': {
    path: '/images/og/avr-pansy-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-malar-enclave': {
    path: '/images/og/avr-malar-enclave-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-duplex-villa': {
    path: '/images/og/avr-duplex-villa-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-paradise': {
    path: '/images/og/avr-paradise-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
  'avr-enclave': {
    path: '/images/og/avr-enclave-16x9.jpg',
    width: 1200,
    height: 675,
    type: 'image/jpeg',
  },
};

const KNOWN_SOCIAL_SPECS: Record<string, SocialImageSpec> = {
  [HOME_OG_IMAGE.path]: HOME_OG_IMAGE,
  ...Object.values(PROJECT_OG_IMAGES).reduce<Record<string, SocialImageSpec>>((acc, spec) => {
    acc[spec.path] = spec;
    return acc;
  }, {}),
};

export function getProjectOgImage(slug: ProjectSlug): SocialImageSpec {
  return PROJECT_OG_IMAGES[slug] ?? HOME_OG_IMAGE;
}

export function normalizeCanonicalPath(canonicalPath: string): string {
  const stripped = canonicalPath.split(/[?#]/)[0].trim();
  if (!stripped || stripped === '/') return '/';
  const withLeadingSlash = stripped.startsWith('/') ? stripped : `/${stripped}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

export function buildCanonicalUrl(canonicalPath: string): string {
  const normalizedPath = normalizeCanonicalPath(canonicalPath);
  return `${CORPORATE_CONFIG.mainDomain}${normalizedPath === '/' ? '/' : normalizedPath}`;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  const trimmed = pathOrUrl.trim();
  if (!trimmed) return `${CORPORATE_CONFIG.mainDomain}${HOME_OG_IMAGE.path}`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${CORPORATE_CONFIG.mainDomain}${normalized}`;
}

function inferMimeType(pathOrUrl: string): string {
  const clean = pathOrUrl.split(/[?#]/)[0].toLowerCase();
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

export function resolveSocialImage(
  pathOrUrl: string,
  alt: string,
  overrides?: { width?: number; height?: number; type?: string },
): ResolvedSocialImage {
  const trimmed = pathOrUrl.trim() || HOME_OG_IMAGE.path;
  const normalizedKey = trimmed.startsWith('/')
    ? trimmed
    : trimmed.startsWith(CORPORATE_CONFIG.mainDomain)
      ? trimmed.slice(CORPORATE_CONFIG.mainDomain.length)
      : trimmed;
  const known = KNOWN_SOCIAL_SPECS[normalizedKey];
  const url = toAbsoluteUrl(trimmed);
  const secureUrl = url.replace(/^http:\/\//i, 'https://');

  return {
    path: normalizedKey,
    url,
    secureUrl,
    width: overrides?.width ?? known?.width ?? 1200,
    height: overrides?.height ?? known?.height ?? 630,
    type: overrides?.type ?? known?.type ?? inferMimeType(trimmed),
    alt,
  };
}
