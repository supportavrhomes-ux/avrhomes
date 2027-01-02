import fs from 'node:fs';
import path from 'node:path';
import { CORPORATE_CONFIG, getProjectAvailabilityStatus } from '../src/config/siteConfig';
import { CORPORATE_ABOUT, CORPORATE_INSIGHTS, CORPORATE_SERVICES } from '../src/data/corporate';
import { ALL_PROJECTS } from '../src/data/projects';
import { HOME_FAQS } from '../src/data/seoFaqs';
import {
  buildHomeStructuredData,
  buildInsightStructuredData,
  buildPrivacyStructuredData,
  buildProjectStructuredData,
} from '../src/seo/structuredData';
import {
  HOME_OG_IMAGE,
  buildCanonicalUrl,
  getProjectOgImage,
  resolveSocialImage,
} from '../src/seo/socialMeta';
import { getCardWebpSrc, getWebpSrc } from '../src/data/webpManifest';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const ROUTES_OUT_DIR = path.join(DIST_DIR, '__routes');
const GTM_ID = 'GTM-MDPCC4PC';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

interface RouteRenderSpec {
  outFile: string;
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  preloadImage?: string;
  preloadMobileImage?: string;
  structuredData?: Record<string, unknown>;
  bodyHtml: string;
}

function assertUniqueMetaTags(html: string, outFile: string, noIndex: boolean): void {
  const checks: Array<{ label: string; pattern: RegExp; expected: number }> = [
    { label: '<title>', pattern: /<title\b[^>]*>[\s\S]*?<\/title>/gi, expected: 1 },
    { label: 'meta[name="description"]', pattern: /<meta\b[^>]*\bname="description"[^>]*>/gi, expected: 1 },
    { label: 'meta[name="robots"]', pattern: /<meta\b[^>]*\bname="robots"[^>]*>/gi, expected: 1 },
    { label: 'link[rel="canonical"]', pattern: /<link\b[^>]*\brel="canonical"[^>]*>/gi, expected: noIndex ? 0 : 1 },
    { label: 'meta[property="og:locale"]', pattern: /<meta\b[^>]*\bproperty="og:locale"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:type"]', pattern: /<meta\b[^>]*\bproperty="og:type"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:site_name"]', pattern: /<meta\b[^>]*\bproperty="og:site_name"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:title"]', pattern: /<meta\b[^>]*\bproperty="og:title"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:description"]', pattern: /<meta\b[^>]*\bproperty="og:description"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:url"]', pattern: /<meta\b[^>]*\bproperty="og:url"[^>]*>/gi, expected: noIndex ? 0 : 1 },
    { label: 'meta[property="og:image"]', pattern: /<meta\b[^>]*\bproperty="og:image"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:image:secure_url"]', pattern: /<meta\b[^>]*\bproperty="og:image:secure_url"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:image:type"]', pattern: /<meta\b[^>]*\bproperty="og:image:type"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:image:width"]', pattern: /<meta\b[^>]*\bproperty="og:image:width"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:image:height"]', pattern: /<meta\b[^>]*\bproperty="og:image:height"[^>]*>/gi, expected: 1 },
    { label: 'meta[property="og:image:alt"]', pattern: /<meta\b[^>]*\bproperty="og:image:alt"[^>]*>/gi, expected: 1 },
    { label: 'meta[name="twitter:card"]', pattern: /<meta\b[^>]*\bname="twitter:card"[^>]*>/gi, expected: 1 },
    { label: 'meta[name="twitter:title"]', pattern: /<meta\b[^>]*\bname="twitter:title"[^>]*>/gi, expected: 1 },
    { label: 'meta[name="twitter:description"]', pattern: /<meta\b[^>]*\bname="twitter:description"[^>]*>/gi, expected: 1 },
    { label: 'meta[name="twitter:image"]', pattern: /<meta\b[^>]*\bname="twitter:image"[^>]*>/gi, expected: 1 },
    { label: 'meta[name="twitter:image:alt"]', pattern: /<meta\b[^>]*\bname="twitter:image:alt"[^>]*>/gi, expected: 1 },
  ];

  for (const check of checks) {
    const count = (html.match(check.pattern) ?? []).length;
    if (count !== check.expected) {
      throw new Error(
        `[prerender-routes] Expected ${check.label} count ${check.expected} in ${outFile}, found ${count}`,
      );
    }
  }
}

function applyRouteTemplate(templateHtml: string, spec: RouteRenderSpec): string {
  let html = templateHtml;

  const titleEsc = escapeHtml(spec.title);
  const descEsc = escapeHtml(spec.description);
  const socialImage = resolveSocialImage(spec.ogImage, spec.ogImageAlt, {
    width: spec.ogImageWidth,
    height: spec.ogImageHeight,
    type: spec.ogImageType,
  });
  const ogImgEsc = escapeHtml(socialImage.url);
  const ogImgSecureEsc = escapeHtml(socialImage.secureUrl);
  const ogImgTypeEsc = escapeHtml(socialImage.type);
  const ogImgWidthEsc = escapeHtml(String(socialImage.width));
  const ogImgHeightEsc = escapeHtml(String(socialImage.height));
  const ogImgAltEsc = escapeHtml(socialImage.alt);
  const ogType = spec.ogType ?? 'website';

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/i,
    `<meta name="robots" content="${spec.noIndex ? 'noindex, follow' : 'index, follow'}" />`,
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta\n      name="description"\n      content="${descEsc}"\n    />`,
  );

  if (spec.noIndex || !spec.canonicalPath) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>\s*/i, '');
    html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>\s*/i, '');
  } else {
    const canonicalUrl = buildCanonicalUrl(spec.canonicalPath);
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    );
  }

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${titleEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:description" content="${descEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:type" content="${ogType}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image" content="${ogImgEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image:secure_url" content="${ogImgSecureEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image:type" content="${ogImgTypeEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image:width" content="${ogImgWidthEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image:height" content="${ogImgHeightEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image:alt" content="${ogImgAltEsc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${titleEsc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:description" content="${descEsc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:image" content="${ogImgEsc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:image:alt" content="${ogImgAltEsc}" />`,
  );

  if (spec.preloadImage) {
    const webpPreload = getWebpSrc(spec.preloadImage);
    const preloadHref = webpPreload ?? spec.preloadImage;
    const preloadTypeAttr = webpPreload ? ' type="image/webp"' : '';
    const mobileLine = spec.preloadMobileImage
      ? `<link rel="preload" as="image" href="${escapeHtml(spec.preloadMobileImage)}" type="image/webp" media="(max-width: 767px)" />\n    <link rel="preload" as="image" href="${escapeHtml(preloadHref)}"${preloadTypeAttr} media="(min-width: 768px)" />`
      : `<link rel="preload" as="image" href="${escapeHtml(preloadHref)}"${preloadTypeAttr} />`;
    html = html.replace(
      /<link\s+rel="preload"\s+as="image"\s+href="\/logo\/avr-homes-header-logo\.webp"[^>]*\/>/i,
      `${mobileLine}\n    <link rel="preload" as="image" href="/logo/avr-homes-header-logo.webp" type="image/webp" />`,
    );
  }

  if (spec.noIndex || !spec.structuredData) {
    html = html.replace(/<script\s+type="application\/ld\+json"\s+id="avr-structured-data">[\s\S]*?<\/script>\s*/i, '');
  } else {
    const jsonLd = JSON.stringify(spec.structuredData, null, 2).replaceAll('</script', '<\\/script');
    html = html.replace(
      /<script\s+type="application\/ld\+json"\s+id="avr-structured-data">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="avr-structured-data">\n${jsonLd}\n    </script>`,
    );
  }

  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${spec.bodyHtml}</div>`,
  );

  const gtmMatches = html.match(new RegExp(GTM_ID, 'g')) ?? [];
  if (gtmMatches.length !== 1) {
    throw new Error(
      `[prerender-routes] Expected ${GTM_ID} exactly once in ${spec.outFile}, found ${gtmMatches.length}`,
    );
  }

  assertUniqueMetaTags(html, spec.outFile, Boolean(spec.noIndex));

  return html;
}

function renderSharedShell(innerHtml: string): string {
  const projectFooterLinks = ALL_PROJECTS.map(
    (item) =>
      `<a href="/projects/${escapeHtml(item.slug)}" class="block font-serif text-base lg:text-lg font-normal leading-snug text-[#FFFFFF]/92 hover:text-[#F2E5CE] transition-colors">${escapeHtml(item.name)}</a>`,
  ).join('\n');

  const socialLinks = CORPORATE_CONFIG.socials
    .map(
      (s) =>
        `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener noreferrer" class="text-xs font-medium uppercase tracking-[0.16em] text-[#F2E5CE] hover:text-[#FFFFFF] transition-colors">${escapeHtml(s.name)}</a>`,
    )
    .join('\n');

  return `
    <div class="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B27]">
      <header class="sticky top-0 z-40 bg-[#F5F1E9]/95 backdrop-blur-md border-b border-[#D8C8B3]">
        <div class="mx-auto max-w-[1440px] flex items-center justify-between gap-2 sm:gap-5 lg:gap-6 xl:gap-8 px-3 sm:px-7 lg:px-10 xl:px-14 h-[68px] sm:h-[88px] lg:h-[96px]">
          <a href="/" aria-label="AVR HOMES — Creating Dreams" class="inline-flex items-center gap-3 sm:gap-[40px] xl:gap-[60px] shrink-0">
            <span class="inline-flex items-center shrink-0">
              <picture class="contents">
                <source srcset="/logo/avr-homes-header-logo.webp" type="image/webp" />
                <img src="/logo/avr-homes-header-logo.png" alt="AVR HOMES emblem" width="487" height="380" class="h-[44px] sm:h-[58px] lg:h-[66px] w-auto max-w-none object-contain shrink-0 block select-none" />
              </picture>
            </span>
            <span class="flex flex-col items-center justify-center text-center leading-none">
              <span class="text-center pl-[0.11em] sm:pl-[0.14em] font-serif text-[15px] sm:text-[21px] lg:text-[24px] xl:text-[26px] font-medium uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#292B27] leading-[0.95] whitespace-nowrap">AVR HOMES</span>
              <span class="-mt-0.5 w-full text-center pl-[0.05em] font-serif italic text-[10.5px] sm:text-[13px] lg:text-[14px] font-normal tracking-[0.05em] text-[#A65F45] leading-none whitespace-nowrap">Creating Dreams</span>
            </span>
          </a>
          <nav class="avr-nav-menu hidden lg:flex items-center gap-4 xl:gap-6 font-sans text-[11.5px] xl:text-[12px] font-medium uppercase tracking-[0.16em] text-[#292B27]" aria-label="Primary navigation">
            <a href="/" class="whitespace-nowrap shrink-0 hover:text-[#A65F45]">Home</a>
            <a href="/#projects" class="whitespace-nowrap shrink-0 hover:text-[#A65F45]">Projects</a>
            <a href="/#about" class="whitespace-nowrap shrink-0 hover:text-[#A65F45]">About</a>
            <a href="/#services" class="whitespace-nowrap shrink-0 hover:text-[#A65F45]">Services</a>
            <a href="/#insights" class="whitespace-nowrap shrink-0 hover:text-[#A65F45]">Journal</a>
            <a href="/#contact" class="whitespace-nowrap shrink-0 hover:text-[#A65F45]">Contact</a>
          </nav>
        </div>
      </header>
      <main class="flex-1">${innerHtml}</main>
      <footer class="bg-[#292B27] text-[#F5F1E9] border-t border-[#D8C8B3]/35">
        <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-14 pb-8">
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-9 border-b border-[#D8C8B3]/25">
            <div class="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-normal text-[#FFFFFF]/95">
              <a href="${escapeHtml(CORPORATE_CONFIG.phones[0].href)}" class="hover:text-[#F2E5CE] transition-colors">${escapeHtml(CORPORATE_CONFIG.phones[0].formatted)}</a>
              <a href="${escapeHtml(CORPORATE_CONFIG.emailHref)}" class="hover:text-[#F2E5CE] transition-colors">${escapeHtml(CORPORATE_CONFIG.email)}</a>
              <a href="${escapeHtml(CORPORATE_CONFIG.verifiedGoogleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="hover:text-[#F2E5CE] transition-colors">Google Business Profile</a>
            </div>
            <div class="flex flex-wrap items-center gap-5">${socialLinks}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 text-sm">
            <div class="md:col-span-4 space-y-3">
              <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2E5CE]">AVR HOMES · Since ${CORPORATE_CONFIG.foundingYear}</p>
              <p class="text-sm font-normal text-[#F5F1E9]/95 leading-relaxed max-w-sm">Trusted Chennai residential builder since ${CORPORATE_CONFIG.foundingYear} — crafting low-density apartments, independent duplex villas, and clear-title plots.</p>
              <p class="text-xs text-[#F2E5CE]/90">${escapeHtml(CORPORATE_CONFIG.officeAddress.streetAddress)}, Chennai, ${escapeHtml(CORPORATE_CONFIG.officeAddress.addressRegion)} ${escapeHtml(CORPORATE_CONFIG.officeAddress.postalCode)}</p>
            </div>
            <div class="md:col-span-8">
              <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2E5CE] mb-4">All Projects</p>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-x-5 gap-y-4">${projectFooterLinks}</div>
            </div>
          </div>
          <div class="mt-5 pt-5 border-t border-[#D8C8B3]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2E5CE]/90">
            <p>© 2026 AVR HOMES · Since ${CORPORATE_CONFIG.foundingYear}. All rights reserved. Chennai, India.</p>
            <a href="/privacy-policy" class="underline hover:text-[#FFFFFF]">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>`;
}

function renderHomeBody(): string {
  const projectCards = ALL_PROJECTS.map((p) => {
    const status = getProjectAvailabilityStatus(p.slug);
    const imgHtml = p.cardImage
      ? `<picture class="contents"><source srcset="${escapeHtml(getCardWebpSrc(p.cardImage) ?? p.cardImage)}" type="image/webp" /><img src="${escapeHtml(p.cardImage)}" alt="${escapeHtml(p.name)} — ${escapeHtml(p.propertyType)} in ${escapeHtml(p.shortLocation)}" loading="lazy" class="h-full w-full object-cover object-top" /></picture>`
      : `<div class="flex h-full w-full items-center justify-center bg-[#292B27] p-6 text-center font-serif text-xl text-[#FFFFFF]">${escapeHtml(p.name)}</div>`;
    return `
      <article class="bg-[#FFFFFF] border border-[#D8C8B3] hover:border-[#8F4B32] transition-colors">
        <div class="aspect-[4/3] w-full overflow-hidden bg-[#292B27]">${imgHtml}</div>
        <div class="p-5 sm:p-6">
          <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32]">${escapeHtml(status)} · ${escapeHtml(p.propertyType)}</p>
          <h3 class="mt-2 font-serif text-2xl font-normal text-[#292B27] leading-tight"><a href="/projects/${escapeHtml(p.slug)}" class="hover:text-[#8F4B32] transition-colors">${escapeHtml(p.name)}</a></h3>
          <p class="mt-1.5 text-xs font-medium text-[#444640]">${escapeHtml(p.shortLocation)}</p>
          <p class="mt-3 text-[13.5px] font-normal leading-relaxed text-[#444640]">${escapeHtml(p.cardSummary)}</p>
          <p class="mt-4 pt-3 border-t border-[#D8C8B3]/70"><a href="/projects/${escapeHtml(p.slug)}" aria-label="View ${escapeHtml(p.name)} details" class="text-xs font-semibold uppercase tracking-[0.16em] text-[#8F4B32] hover:underline">View ${escapeHtml(p.name)}</a></p>
        </div>
      </article>`;
  }).join('\n');

  const servicesHtml = CORPORATE_SERVICES.map(
    (s) =>
      `<article class="bg-[#FFFFFF] border border-[#D8C8B3] p-6"><p class="text-xs font-semibold text-[#8F4B32]">${escapeHtml(s.number)}</p><h3 class="mt-2 font-serif text-2xl font-normal text-[#292B27]">${escapeHtml(s.title)}</h3><p class="mt-2 text-sm text-[#444640] leading-relaxed">${escapeHtml(s.description)}</p></article>`,
  ).join('\n');

  const insightsHtml = CORPORATE_INSIGHTS.map(
    (g) =>
      `<article class="bg-[#FFFFFF] border border-[#D8C8B3] p-7 flex flex-col justify-between"><div><p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32]">${escapeHtml(g.category)} · ${escapeHtml(g.readTime)}</p><h3 class="mt-3 font-serif text-2xl font-normal text-[#292B27] leading-snug">${escapeHtml(g.title)}</h3><p class="mt-3 text-sm text-[#444640] leading-[1.7]">${escapeHtml(g.excerpt)}</p></div><div class="mt-6 pt-4 border-t border-[#D8C8B3]/70 flex items-center justify-between gap-3"><a href="/insights/${escapeHtml(g.id)}" class="text-xs font-semibold uppercase tracking-[0.16em] text-[#8F4B32] hover:underline">Read ${escapeHtml(g.category)}</a><a href="/projects/${escapeHtml(g.relatedProjectSlug)}" class="text-xs font-medium text-[#444640] hover:text-[#8F4B32]">Explore ${escapeHtml(g.relatedProjectName)}</a></div></article>`,
  ).join('\n');

  const faqsHtml = HOME_FAQS.map(
    (f) =>
      `<article class="h-full bg-[#FFFFFF] border border-[#D8C8B3] p-6 sm:p-7"><p class="font-serif text-xl sm:text-[23px] font-normal text-[#292B27] leading-snug">${escapeHtml(f.question)}</p><p class="mt-3 text-sm sm:text-[14.5px] font-normal text-[#444640] leading-[1.75]">${escapeHtml(f.answer)}</p></article>`,
  ).join('\n');

  return renderSharedShell(`
    <section class="relative overflow-hidden bg-[#18202C] text-[#F5F1E9] border-b border-[#D8C8B3]/30">
      <div class="absolute inset-0">
        <picture class="contents">
          <source media="(max-width: 767px)" srcset="/assets/aistudio/image_e821907a-768w.webp" type="image/webp" />
          <source srcset="/assets/aistudio/image_e821907a.webp" type="image/webp" />
          <img src="/assets/aistudio/image_e821907a.png" alt="Luxury twilight residential architecture overlooking tranquil waters — AVR HOMES" width="1554" height="1012" class="h-full w-full object-cover object-[76%_54%] sm:object-[72%_52%] lg:object-[center_52%] select-none" />
        </picture>
        <div class="absolute inset-0" style="background: linear-gradient(96deg, rgba(14,20,32,0.76) 0%, rgba(18,24,35,0.52) 44%, rgba(20,25,33,0.16) 72%, rgba(20,25,33,0.04) 100%);" aria-hidden="true"></div>
      </div>
      <div class="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 min-h-[calc(100svh-68px)] sm:min-h-[640px] lg:min-h-[720px] xl:min-h-[780px] flex items-center py-7 pb-16 sm:py-20 md:py-24">
        <div class="max-w-xl lg:max-w-2xl">
          <p class="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2E5CE]">AVR HOMES · Since 2011</p>
          <h1 class="mt-4 sm:mt-6 pb-1 sm:pb-2 font-serif text-[38px] sm:text-6xl md:text-7xl lg:text-[76px] font-light leading-[1.08] sm:leading-[1.12] tracking-[0.02em] text-[#FFFFFF]">
            <span class="block">Building Aspirations.</span>
            <span class="block italic text-[#F2E5CE] mt-0.5 sm:mt-1">Delivering Value.</span>
          </h1>
          <p class="mt-2.5 sm:mt-4 block font-sans text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#F2E5CE]/95">2, 3 &amp; 4 BHK Flats, Duplex Villas &amp; Plots in Chennai</p>
          <p class="mt-3.5 sm:mt-6 text-[14.5px] sm:text-[17px] font-normal text-[#F5F1E9]/95 leading-[1.6] sm:leading-[1.75] max-w-xl">${escapeHtml(CORPORATE_CONFIG.companyDescription)} Also offering residential plots across Chennai.</p>
          <div class="mt-6 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4 pr-14 sm:pr-0">
            <a href="#projects" class="inline-flex items-center justify-center rounded-full bg-[#E5B869] px-4 py-2.5 sm:px-7 sm:py-3.5 text-[12px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#1E201D]">Explore Projects</a>
            <a href="#contact" class="inline-flex items-center justify-center rounded-full border border-[#F2E5CE]/60 px-4 py-2.5 sm:px-7 sm:py-3.5 text-[12px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF]">Enquire Now</a>
          </div>
        </div>
      </div>
    </section>
    <section id="projects" class="bg-[#F5F1E9] py-20 md:py-28">
      <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div class="pb-10 border-b border-[#D8C8B3] max-w-2xl">
          <h2 class="font-serif text-4xl sm:text-5xl font-light text-[#292B27] leading-[1.08]">All Projects</h2>
          <p class="mt-3 text-sm sm:text-[15px] font-normal text-[#444640] leading-relaxed">Spacious, well-planned architectural designs — apartments, independent duplex villas, and residential plots across Chennai.</p>
        </div>
        <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">${projectCards}</div>
      </div>
    </section>
    <section id="about" class="bg-[#FFFFFF] py-20 border-t border-[#D8C8B3]">
      <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 max-w-4xl">
        <h2 class="font-serif text-4xl font-light text-[#292B27]">${escapeHtml(CORPORATE_ABOUT.heading)}</h2>
        <p class="mt-4 text-base text-[#444640] leading-relaxed">${escapeHtml(CORPORATE_ABOUT.summary)}</p>
        <p class="mt-4 text-base text-[#444640] leading-relaxed">${escapeHtml(CORPORATE_ABOUT.extended)}</p>
      </div>
    </section>
    <section id="services" class="bg-[#F5F1E9] py-20 border-t border-[#D8C8B3]">
      <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <h2 class="font-serif text-4xl font-light text-[#292B27]">Residential Services in Chennai</h2>
        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">${servicesHtml}</div>
      </div>
    </section>
    <section id="insights" class="bg-[#F5F1E9] py-20 border-t border-[#D8C8B3]">
      <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <h2 class="font-serif text-4xl font-light text-[#292B27]">Chennai Homebuyer Perspectives</h2>
        <div class="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">${insightsHtml}</div>
      </div>
    </section>
    <section id="faq" class="bg-[#FAF8F4] py-20 border-t border-[#D8C8B3]">
      <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <h2 class="font-serif text-4xl font-light text-[#292B27]">Frequently Asked Questions</h2>
        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">${faqsHtml}</div>
      </div>
    </section>
  `);
}

function renderProjectBody(project: (typeof ALL_PROJECTS)[number]): string {
  const availability = getProjectAvailabilityStatus(project.slug);
  const overviewHtml = project.overviewParagraphs
    .map((p) => `<p class="text-[15px] text-[#444640] leading-[1.8]">${escapeHtml(p)}</p>`)
    .join('\n');
  const highlightsHtml = project.highlights
    .map(
      (h) =>
        `<li class="bg-[#FFFFFF] border border-[#D8C8B3] p-5"><strong class="font-serif text-xl font-normal text-[#292B27]">${escapeHtml(h.title)}</strong>${h.description ? `<p class="mt-1.5 text-sm text-[#444640]">${escapeHtml(h.description)}</p>` : ''}</li>`,
    )
    .join('\n');
  const specsHtml = (project.technicalSpecifications ?? [])
    .map(
      (s) =>
        `<div class="flex justify-between gap-4 border-b border-[#D8C8B3]/70 py-3 text-sm"><dt class="font-medium text-[#292B27]">${escapeHtml(s.label)}</dt><dd class="text-[#444640]">${escapeHtml(s.value)}</dd></div>`,
    )
    .join('\n');
  const categoriesHtml = project.locationCategories
    .map(
      (cat) =>
        `<div class="bg-[#1E201D] border border-[#D8C8B3]/30 p-6"><h3 class="font-serif text-2xl font-normal text-[#FFFFFF]">${escapeHtml(cat.title)} — ${escapeHtml(project.name)}</h3><ul class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F5F1E9]">${cat.items
          .map((item) => `<li>${escapeHtml(item.name)}${item.distance ? ` (${escapeHtml(item.distance)})` : ''}</li>`)
          .join('')}</ul></div>`,
    )
    .join('\n');

  const hasHero = Boolean(project.heroImage && project.heroImage.trim().length > 0);
  const heroVisual = hasHero
    ? `<picture class="contents"><source srcset="${escapeHtml(getWebpSrc(project.heroImage) ?? project.heroImage)}" type="image/webp" /><img src="${escapeHtml(project.heroImage)}" alt="${escapeHtml(project.name)} official architectural building elevation in ${escapeHtml(project.location)}" class="h-full w-full object-cover object-center" /></picture>`
    : `<div class="flex h-full w-full items-center justify-center bg-[#1E201D] p-8 font-serif text-3xl text-[#FFFFFF]">${escapeHtml(project.name)}</div>`;

  return renderSharedShell(`
    <section class="bg-[#292B27] text-[#F5F1E9] border-b border-[#D8C8B3]/25 py-14 md:py-20">
      <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-5">
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2E5CE]">${escapeHtml(availability)} · ${escapeHtml(project.propertyType)}</p>
          <h1 class="mt-5 font-serif text-5xl sm:text-6xl font-light text-[#FFFFFF] leading-[0.98]">${escapeHtml(project.name)}</h1>
          <p class="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F2E5CE]/90">${escapeHtml(project.propertyType)} in ${escapeHtml(project.shortLocation)}</p>
          <p class="mt-5 text-xs uppercase tracking-[0.2em] text-[#F2E5CE]">${escapeHtml(project.location)}</p>
          <p class="mt-4 font-serif italic text-2xl text-[#F5F1E9]">${escapeHtml(project.tagline)}</p>
        </div>
        <div class="lg:col-span-7">
          <div class="aspect-[16/10.5] w-full overflow-hidden border border-[#D8C8B3]/35 bg-[#1E201D]">${heroVisual}</div>
        </div>
      </div>
    </section>
    <section class="py-16 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-4">
      <h2 class="font-serif text-3xl sm:text-4xl font-light text-[#292B27]">${escapeHtml(project.overviewHeading)}</h2>
      ${overviewHtml}
    </section>
    ${specsHtml ? `<section class="bg-[#FFFFFF] border-t border-[#D8C8B3] py-16"><div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12"><h2 class="font-serif text-3xl font-light text-[#292B27]">${escapeHtml(project.name)} Technical Specifications</h2><dl class="mt-6 max-w-3xl">${specsHtml}</dl></div></section>` : ''}
    <section class="py-16 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
      <h2 class="font-serif text-3xl sm:text-4xl font-light text-[#292B27]">${escapeHtml(project.highlightsHeading)}</h2>
      <ul class="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${highlightsHtml}</ul>
    </section>
    <section class="bg-[#292B27] text-[#F5F1E9] py-16 border-t border-[#D8C8B3]/25">
      <div class="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-6">
        <h2 class="font-serif text-3xl sm:text-4xl font-light text-[#FFFFFF]">${escapeHtml(project.locationHeading)}</h2>
        <p class="text-sm text-[#EFE4D2] max-w-2xl">${escapeHtml(project.locationSubtext)}</p>
        <div class="grid grid-cols-1 gap-6">${categoriesHtml}</div>
      </div>
    </section>
  `);
}

function renderInsightBody(article: (typeof CORPORATE_INSIGHTS)[number]): string {
  const paragraphs = article.body
    .map((p) => `<p class="text-[15px] sm:text-base font-normal text-[#444640] leading-[1.85]">${escapeHtml(p)}</p>`)
    .join('\n');
  return renderSharedShell(`
    <section class="bg-[#292B27] text-[#F5F1E9] border-b border-[#D8C8B3]/30 py-14">
      <div class="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10">
        <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2E5CE]">${escapeHtml(article.category)} · ${escapeHtml(article.readTime)}</p>
        <h1 class="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#FFFFFF] leading-[1.12]">${escapeHtml(article.title)}</h1>
        <p class="mt-5 text-[15px] text-[#F5F1E9]/90 leading-[1.75]">${escapeHtml(article.excerpt)}</p>
      </div>
    </section>
    <section class="py-12 sm:py-16">
      <article class="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10 bg-[#FFFFFF] border border-[#D8C8B3] p-8 sm:p-12 space-y-6">
        <h2 class="font-serif text-2xl sm:text-3xl font-normal text-[#292B27]">Chennai Homebuyer Insights</h2>
        ${paragraphs}
        <p class="pt-4"><a href="/projects/${escapeHtml(article.relatedProjectSlug)}" class="font-semibold text-[#8F4B32] underline">Explore ${escapeHtml(article.relatedProjectName)}</a></p>
      </article>
    </section>
  `);
}

function renderPrivacyBody(): string {
  return renderSharedShell(`
    <section class="bg-[#292B27] text-[#F5F1E9] border-b border-[#D8C8B3]/30 py-14">
      <div class="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10">
        <h1 class="font-serif text-4xl sm:text-5xl font-light text-[#FFFFFF]">Privacy Policy</h1>
        <p class="mt-4 text-base text-[#F5F1E9]/90">At AVR Homes, accessible from https://www.avrhomes.in/, we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard your information.</p>
      </div>
    </section>
    <section class="py-12 sm:py-16">
      <article class="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10 bg-[#FFFFFF] border border-[#D8C8B3] p-8 sm:p-12 space-y-4">
        <h2 class="font-serif text-2xl font-normal text-[#292B27]">Information Collection &amp; Privacy Commitment</h2>
        <p class="text-[15px] text-[#444640] leading-[1.8]">We may collect personal information including your name, phone number, email address, and details submitted through contact forms, alongside non-personal browser, device, and page visit data to respond to enquiries, improve our website and services, and maintain website security.</p>
        <p class="text-[15px] text-[#444640] leading-[1.8]">We do not sell, trade, or rent your personal information to third parties. Our website may use cookies to understand user behavior and improve performance, and you may disable cookies in your browser settings. You retain the right to request access, correction, or deletion of your data.</p>
        <p class="text-[15px] text-[#444640]">Contact: ${escapeHtml(CORPORATE_CONFIG.email)} · ${escapeHtml(CORPORATE_CONFIG.phones[0].formatted)} · ${escapeHtml(CORPORATE_CONFIG.officeAddress.streetAddress)}, Chennai, ${escapeHtml(CORPORATE_CONFIG.officeAddress.addressRegion)} ${escapeHtml(CORPORATE_CONFIG.officeAddress.postalCode)}</p>
      </article>
    </section>
  `);
}

function renderNotFoundBody(): string {
  const links = ALL_PROJECTS.slice(0, 6)
    .map(
      (p) =>
        `<li><a href="/projects/${escapeHtml(p.slug)}" class="text-[#8F4B32] underline">${escapeHtml(p.name)} — ${escapeHtml(p.shortLocation)}</a></li>`,
    )
    .join('\n');
  return renderSharedShell(`
    <section class="py-16 mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
      <div class="bg-[#FFFFFF] border border-[#D8C8B3] p-8 sm:p-12 space-y-4">
        <h1 class="font-serif text-4xl font-light text-[#292B27]">Page Not Found</h1>
        <p class="text-sm text-[#444640]">The requested AVR HOMES page could not be found. Return to <a href="/" class="text-[#8F4B32] underline">AVR HOMES</a>.</p>
        <ul class="space-y-2 pt-2">${links}</ul>
      </div>
    </section>
  `);
}

function writeOut(relPath: string, content: string): void {
  const fullPath = path.join(DIST_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
}

function main(): void {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`[prerender-routes] Built dist/index.html not found at ${templatePath}`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  if (fs.existsSync(ROUTES_OUT_DIR)) {
    fs.rmSync(ROUTES_OUT_DIR, { recursive: true, force: true });
  }

  const routes: RouteRenderSpec[] = [
    {
      outFile: 'index.html',
      title: 'AVR HOMES Chennai | Flats, Duplex Villas & Plots',
      description:
        'AVR HOMES builds 2, 3 & 4 BHK flats and duplex villas in Mogappair, Nolambur, Mugalivakkam & Porur, plus clear-title plots in Chennai.',
      canonicalPath: '/',
      ogImage: HOME_OG_IMAGE.path,
      ogImageWidth: HOME_OG_IMAGE.width,
      ogImageHeight: HOME_OG_IMAGE.height,
      ogImageType: HOME_OG_IMAGE.type,
      ogImageAlt: 'AVR HOMES — Residential Apartments, Duplex Villas & Plots in Chennai',
      preloadImage: '/assets/aistudio/image_e821907a.png',
      preloadMobileImage: '/assets/aistudio/image_e821907a-768w.webp',
      structuredData: buildHomeStructuredData(),
      bodyHtml: renderHomeBody(),
    },
    {
      outFile: path.join('__routes', 'privacy-policy.html'),
      title: 'Privacy Policy | AVR HOMES — Chennai',
      description:
        'Privacy Policy for AVR HOMES (www.avrhomes.in) outlining how we collect, use, and safeguard your personal and non-personal information.',
      canonicalPath: '/privacy-policy',
      ogImage: HOME_OG_IMAGE.path,
      ogImageWidth: HOME_OG_IMAGE.width,
      ogImageHeight: HOME_OG_IMAGE.height,
      ogImageType: HOME_OG_IMAGE.type,
      ogImageAlt: 'AVR HOMES Privacy Policy',
      structuredData: buildPrivacyStructuredData(),
      bodyHtml: renderPrivacyBody(),
    },
    {
      outFile: '404.html',
      title: 'Page Not Found | AVR HOMES — Chennai',
      description:
        'The requested AVR HOMES page could not be found. Explore our residential apartments, duplex villas, and plots in Chennai.',
      ogImage: HOME_OG_IMAGE.path,
      ogImageWidth: HOME_OG_IMAGE.width,
      ogImageHeight: HOME_OG_IMAGE.height,
      ogImageType: HOME_OG_IMAGE.type,
      ogImageAlt: 'AVR HOMES Chennai',
      noIndex: true,
      bodyHtml: renderNotFoundBody(),
    },
    ...CORPORATE_INSIGHTS.map((article) => {
      const ogImageSpec = getProjectOgImage(article.relatedProjectSlug);
      return {
        outFile: path.join('__routes', 'insights', `${article.id}.html`),
        title: article.seoTitle,
        description: article.seoDescription,
        canonicalPath: `/insights/${article.id}`,
        ogImage: ogImageSpec.path,
        ogImageWidth: ogImageSpec.width,
        ogImageHeight: ogImageSpec.height,
        ogImageType: ogImageSpec.type,
        ogImageAlt: `${article.title} — AVR HOMES Chennai`,
        ogType: 'article' as const,
        structuredData: buildInsightStructuredData(article),
        bodyHtml: renderInsightBody(article),
      };
    }),
    ...ALL_PROJECTS.map((project) => {
      const hasHero = Boolean(project.heroImage && project.heroImage.trim().length > 0);
      const ogImageSpec = getProjectOgImage(project.slug);
      return {
        outFile: path.join('__routes', 'projects', `${project.slug}.html`),
        title: project.seo.title,
        description: project.seo.description,
        canonicalPath: `/projects/${project.slug}`,
        ogImage: ogImageSpec.path,
        ogImageWidth: ogImageSpec.width,
        ogImageHeight: ogImageSpec.height,
        ogImageType: ogImageSpec.type,
        ogImageAlt: `${project.name} — ${project.propertyType} in ${project.location}`,
        preloadImage: hasHero ? project.heroImage : undefined,
        structuredData: buildProjectStructuredData(project),
        bodyHtml: renderProjectBody(project),
      };
    }),
  ];

  for (const spec of routes) {
    const rendered = applyRouteTemplate(templateHtml, spec);
    writeOut(spec.outFile, rendered);
  }

  console.log(`[prerender-routes] Generated ${routes.length} prerendered route HTML files.`);
}

main();
