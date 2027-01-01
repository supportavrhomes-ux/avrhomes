import { useEffect } from 'react';
import { CORPORATE_CONFIG } from '../../config/siteConfig';
import {
  HOME_OG_IMAGE,
  buildCanonicalUrl,
  normalizeCanonicalPath,
  resolveSocialImage,
  toAbsoluteUrl,
} from '../../seo/socialMeta';

export { normalizeCanonicalPath, toAbsoluteUrl };

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  const matches = Array.from(
    document.head.querySelectorAll<HTMLMetaElement>(`meta[${attr}="${key}"]`),
  );
  const el = matches[0] ?? document.createElement('meta');
  // Remove any accidental duplicates so every tag appears at most once
  for (let i = 1; i < matches.length; i += 1) {
    matches[i].remove();
  }
  el.setAttribute(attr, key);
  el.setAttribute('content', content);
  if (matches.length === 0) {
    document.head.appendChild(el);
  }
}

function removeMeta(attr: 'name' | 'property', key: string) {
  document.head.querySelectorAll<HTMLMetaElement>(`meta[${attr}="${key}"]`).forEach((el) => {
    el.remove();
  });
}

export function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogImage = HOME_OG_IMAGE.path,
  ogImageAlt = `${CORPORATE_CONFIG.brandName} — Residential Apartments, Duplex Villas & Plots in Chennai`,
  ogImageWidth,
  ogImageHeight,
  ogImageType,
  ogType = 'website',
  noIndex = false,
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const canonicalUrl = buildCanonicalUrl(canonicalPath);
    const socialImage = resolveSocialImage(ogImage, ogImageAlt, {
      width: ogImageWidth,
      height: ogImageHeight,
      type: ogImageType,
    });

    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', CORPORATE_CONFIG.brandName);
    upsertMeta('property', 'og:image', socialImage.url);
    upsertMeta('property', 'og:image:secure_url', socialImage.secureUrl);
    upsertMeta('property', 'og:image:type', socialImage.type);
    upsertMeta('property', 'og:image:width', String(socialImage.width));
    upsertMeta('property', 'og:image:height', String(socialImage.height));
    upsertMeta('property', 'og:image:alt', socialImage.alt);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', socialImage.url);
    upsertMeta('name', 'twitter:image:alt', socialImage.alt);

    const existingCanonicals = Array.from(
      document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
    );
    if (noIndex) {
      existingCanonicals.forEach((el) => el.remove());
      removeMeta('property', 'og:url');
    } else {
      const canonical = existingCanonicals[0] ?? document.createElement('link');
      for (let i = 1; i < existingCanonicals.length; i += 1) {
        existingCanonicals[i].remove();
      }
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', canonicalUrl);
      if (existingCanonicals.length === 0) {
        document.head.appendChild(canonical);
      }
      upsertMeta('property', 'og:url', canonicalUrl);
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
  }, [
    title,
    description,
    canonicalPath,
    ogImage,
    ogImageAlt,
    ogImageWidth,
    ogImageHeight,
    ogImageType,
    ogType,
    noIndex,
    structuredData,
  ]);

  return null;
}
