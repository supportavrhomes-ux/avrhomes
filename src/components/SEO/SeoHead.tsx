import { useEffect } from 'react';
import { CORPORATE_CONFIG } from '../../config/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  const trimmed = pathOrUrl.trim();
  if (!trimmed) return `${CORPORATE_CONFIG.mainDomain}/images/corporate/hero-cinematic.jpg`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${CORPORATE_CONFIG.mainDomain}${normalized}`;
}

export function normalizeCanonicalPath(canonicalPath: string): string {
  const stripped = canonicalPath.split(/[?#]/)[0].trim();
  if (!stripped || stripped === '/') return '/';
  const withLeadingSlash = stripped.startsWith('/') ? stripped : `/${stripped}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

export function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogImage = '/images/corporate/hero-cinematic.jpg',
  ogImageAlt = `${CORPORATE_CONFIG.brandName} — Residential Apartments, Duplex Villas & Plots in Chennai`,
  ogType = 'website',
  noIndex = false,
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const normalizedPath = normalizeCanonicalPath(canonicalPath);
    const canonicalUrl = `${CORPORATE_CONFIG.mainDomain}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const absoluteOgImage = toAbsoluteUrl(ogImage);

    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', CORPORATE_CONFIG.brandName);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteOgImage);
    upsertMeta('property', 'og:image:alt', ogImageAlt);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteOgImage);
    upsertMeta('name', 'twitter:image:alt', ogImageAlt);

    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (noIndex) {
      if (existingCanonical) existingCanonical.remove();
      removeMeta('property', 'og:url');
    } else {
      const canonical = existingCanonical ?? document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', canonicalUrl);
      if (!existingCanonical) document.head.appendChild(canonical);
    }

    const existingScript = document.getElementById('avr-structured-data') as HTMLScriptElement | null;
    if (!noIndex && structuredData) {
      const script = existingScript ?? document.createElement('script');
      script.id = 'avr-structured-data';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, canonicalPath, ogImage, ogImageAlt, ogType, noIndex, structuredData]);

  return null;
}
