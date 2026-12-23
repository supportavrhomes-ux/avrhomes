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
import { getWebpSrc } from '../src/data/webpManifest';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const ROUTES_OUT_DIR = path.join(DIST_DIR, '__routes');
const BASE_URL = CORPORATE_CONFIG.mainDomain;
const GTM_ID = 'GTM-MDPCC4PC';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function toAbsoluteUrl(pathOrUrl: string): string {
  const trimmed = pathOrUrl.trim();
  if (!trimmed) return `${BASE_URL}/images/corporate/hero-cinematic.jpg`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${BASE_URL}${trimmed.startsWith('/') ? trimmed : `/${trimmed}`}`;
}

interface RouteRenderSpec {
  outFile: string;
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage: string;
  ogImageAlt: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  preloadImage?: string;
  structuredData?: Record<string, unknown>;
  bodyHtml: string;
}

function applyRouteTemplate(templateHtml: string, spec: RouteRenderSpec): string {
  let html = templateHtml;

  const titleEsc = escapeHtml(spec.title);
  const descEsc = escapeHtml(spec.description);
  const ogImgEsc = escapeHtml(toAbsoluteUrl(spec.ogImage));
  const ogImgAltEsc = escapeHtml(spec.ogImageAlt);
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
    const normalizedPath = spec.canonicalPath === '/' ? '/' : spec.canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `${BASE_URL}${normalizedPath}`;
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
    html = html.replace(
      /<link\s+rel="preload"\s+as="image"\s+href="\/logo\/avr-homes-header-logo\.webp"[^>]*\/>/i,
      `<link rel="preload" as="image" href="${escapeHtml(preloadHref)}"${preloadTypeAttr} />\n    <link rel="preload" as="image" href="/logo/avr-homes-header-logo.webp" type="image/webp" />`,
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
    `<div id="root"></div>\n    <noscript>${spec.bodyHtml}</noscript>`,
  );

  const gtmMatches = html.match(new RegExp(GTM_ID, 'g')) ?? [];
  if (gtmMatches.length !== 1) {
    throw new Error(
      `[prerender-routes] Expected ${GTM_ID} exactly once in ${spec.outFile}, found ${gtmMatches.length}`,
    );
  }

  return html;
}

function renderSharedShell(innerHtml: string): string {
  return `
    <div class="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B27]">
      <header class="border-b border-[#D8C8B3] bg-[#F5F1E9] px-6 py-4">
        <div class="mx-auto max-w-[1380px] flex flex-wrap items-center justify-between gap-4">
          <a href="/" class="font-serif text-xl font-medium uppercase tracking-[0.14em] text-[#292B27]">AVR HOMES — Creating Dreams</a>
          <nav aria-label="Primary navigation" class="flex flex-wrap gap-5 text-xs uppercase tracking-[0.16em]">
            <a href="/">Home</a>
            <a href="/#projects">Projects</a>
            <a href="/#about">About</a>
            <a href="/#services">Services</a>
            <a href="/#insights">Guides</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main class="flex-1">${innerHtml}</main>
      <footer class="bg-[#292B27] text-[#F5F1E9] px-6 py-8 border-t border-[#D8C8B3]/35">
        <div class="mx-auto max-w-[1380px] text-sm space-y-2">
          <p>${escapeHtml(CORPORATE_CONFIG.brandName)} · ${escapeHtml(CORPORATE_CONFIG.officeAddress.streetAddress)}, Chennai, ${escapeHtml(CORPORATE_CONFIG.officeAddress.addressRegion)} ${escapeHtml(CORPORATE_CONFIG.officeAddress.postalCode)}</p>
          <p>Phone: ${escapeHtml(CORPORATE_CONFIG.phones[0].formatted)} · Email: ${escapeHtml(CORPORATE_CONFIG.email)}</p>
          <p><a href="/privacy-policy">Privacy Policy</a></p>
        </div>
      </footer>
    </div>`;
}

function renderHomeBody(): string {
  const projectLinks = ALL_PROJECTS.map(
    (p) =>
      `<li><a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(p.name)} — ${escapeHtml(p.propertyType)} in ${escapeHtml(p.shortLocation)} (${escapeHtml(getProjectAvailabilityStatus(p.slug))})</a><p>${escapeHtml(p.cardSummary)}</p></li>`,
  ).join('\n');

  const servicesHtml = CORPORATE_SERVICES.map(
    (s) => `<li><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.description)}</p></li>`,
  ).join('\n');

  const insightsHtml = CORPORATE_INSIGHTS.map(
    (g) =>
      `<li><a href="/insights/${escapeHtml(g.id)}">${escapeHtml(g.title)}</a><p>${escapeHtml(g.excerpt)}</p></li>`,
  ).join('\n');

  const faqsHtml = HOME_FAQS.map(
    (f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`,
  ).join('\n');

  return renderSharedShell(`
    <section class="bg-[#18202C] text-[#F5F1E9] px-6 py-16">
      <div class="mx-auto max-w-[1380px]">
        <h1>Building Aspirations. Delivering Value. — 2, 3 &amp; 4 BHK Flats, Duplex Villas &amp; Plots in Chennai</h1>
        <p>${escapeHtml(CORPORATE_CONFIG.companyDescription)} Also offering residential plots across Chennai.</p>
      </div>
    </section>
    <section class="px-6 py-12 mx-auto max-w-[1380px]">
      <h2>All Projects</h2>
      <ul>${projectLinks}</ul>
    </section>
    <section class="px-6 py-12 mx-auto max-w-[1380px]">
      <h2>${escapeHtml(CORPORATE_ABOUT.heading)}</h2>
      <p>${escapeHtml(CORPORATE_ABOUT.summary)}</p>
      <p>${escapeHtml(CORPORATE_ABOUT.extended)}</p>
    </section>
    <section class="px-6 py-12 mx-auto max-w-[1380px]">
      <h2>Residential Services in Chennai</h2>
      <ul>${servicesHtml}</ul>
    </section>
    <section class="px-6 py-12 mx-auto max-w-[1380px]">
      <h2>Chennai Homebuyer Perspectives</h2>
      <ul>${insightsHtml}</ul>
    </section>
    <section class="px-6 py-12 mx-auto max-w-[1380px]">
      <h2>Frequently Asked Questions</h2>
      ${faqsHtml}
    </section>
  `);
}

function renderProjectBody(project: (typeof ALL_PROJECTS)[number]): string {
  const availability = getProjectAvailabilityStatus(project.slug);
  const overviewHtml = project.overviewParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n');
  const highlightsHtml = project.highlights
    .map(
      (h) =>
        `<li><strong>${escapeHtml(h.title)}</strong>${h.description ? ` — ${escapeHtml(h.description)}` : ''}</li>`,
    )
    .join('\n');
  const specsHtml = (project.technicalSpecifications ?? [])
    .map((s) => `<li><strong>${escapeHtml(s.label)}:</strong> ${escapeHtml(s.value)}</li>`)
    .join('\n');
  const categoriesHtml = project.locationCategories
    .map(
      (cat) =>
        `<div><h3>${escapeHtml(cat.title)}</h3><ul>${cat.items
          .map((item) => `<li>${escapeHtml(item.name)}${item.distance ? ` (${escapeHtml(item.distance)})` : ''}</li>`)
          .join('')}</ul></div>`,
    )
    .join('\n');

  return renderSharedShell(`
    <section class="bg-[#292B27] text-[#F5F1E9] px-6 py-14">
      <div class="mx-auto max-w-[1380px]">
        <p>${escapeHtml(availability)} · ${escapeHtml(project.propertyType)}</p>
        <h1>${escapeHtml(project.name)} — ${escapeHtml(project.propertyType)} in ${escapeHtml(project.shortLocation)}</h1>
        <p>${escapeHtml(project.location)}</p>
        <p>${escapeHtml(project.tagline)}</p>
      </div>
    </section>
    <section class="px-6 py-12 mx-auto max-w-[1380px]">
      <h2>${escapeHtml(project.overviewHeading)}</h2>
      ${overviewHtml}
    </section>
    ${specsHtml ? `<section class="px-6 py-10 mx-auto max-w-[1380px]"><h2>Specifications</h2><ul>${specsHtml}</ul></section>` : ''}
    <section class="px-6 py-10 mx-auto max-w-[1380px]">
      <h2>${escapeHtml(project.highlightsHeading)}</h2>
      <ul>${highlightsHtml}</ul>
    </section>
    <section class="px-6 py-10 mx-auto max-w-[1380px]">
      <h2>${escapeHtml(project.locationHeading)}</h2>
      <p>${escapeHtml(project.locationSubtext)}</p>
      ${categoriesHtml}
    </section>
  `);
}

function renderInsightBody(article: (typeof CORPORATE_INSIGHTS)[number]): string {
  const paragraphs = article.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n');
  return renderSharedShell(`
    <article class="px-6 py-14 mx-auto max-w-[920px]">
      <p>${escapeHtml(article.category)} · ${escapeHtml(article.readTime)}</p>
      <h1>${escapeHtml(article.title)}</h1>
      <p>${escapeHtml(article.excerpt)}</p>
      ${paragraphs}
      <p><a href="/projects/${escapeHtml(article.relatedProjectSlug)}">Explore ${escapeHtml(article.relatedProjectName)}</a></p>
    </article>
  `);
}

function renderPrivacyBody(): string {
  return renderSharedShell(`
    <article class="px-6 py-14 mx-auto max-w-[920px]">
      <h1>Privacy Policy</h1>
      <p>At AVR Homes, accessible from https://www.avrhomes.in/, we are committed to protecting your privacy.</p>
      <p>Contact: ${escapeHtml(CORPORATE_CONFIG.email)} · ${escapeHtml(CORPORATE_CONFIG.phones[0].formatted)}</p>
    </article>
  `);
}

function renderNotFoundBody(): string {
  const links = ALL_PROJECTS.slice(0, 6)
    .map((p) => `<li><a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(p.name)} — ${escapeHtml(p.shortLocation)}</a></li>`)
    .join('\n');
  return renderSharedShell(`
    <section class="px-6 py-16 mx-auto max-w-[1040px]">
      <h1>Page Not Found</h1>
      <p>The requested AVR HOMES page could not be found. Return to <a href="/">AVR HOMES</a>.</p>
      <ul>${links}</ul>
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
      title: 'AVR HOMES Chennai | Flats, Duplex Villas & Residential Plots',
      description:
        'AVR HOMES builds 2, 3 & 4 BHK flats and duplex villas across Mogappair, Nolambur, Mugalivakkam & Porur, plus clear-title residential plots in Chennai.',
      canonicalPath: '/',
      ogImage: '/images/corporate/hero-cinematic.jpg',
      ogImageAlt: 'AVR HOMES — Residential Apartments, Duplex Villas & Plots in Chennai',
      preloadImage: '/assets/aistudio/image_e821907a.png',
      structuredData: buildHomeStructuredData(),
      bodyHtml: renderHomeBody(),
    },
    {
      outFile: path.join('__routes', 'privacy-policy.html'),
      title: 'Privacy Policy | AVR HOMES — Chennai',
      description:
        'Privacy Policy for AVR HOMES (www.avrhomes.in) outlining how we collect, use, and safeguard your personal and non-personal information.',
      canonicalPath: '/privacy-policy',
      ogImage: '/images/corporate/hero-cinematic.jpg',
      ogImageAlt: 'AVR HOMES Privacy Policy',
      structuredData: buildPrivacyStructuredData(),
      bodyHtml: renderPrivacyBody(),
    },
    {
      outFile: '404.html',
      title: 'Page Not Found | AVR HOMES — Chennai',
      description:
        'The requested AVR HOMES page could not be found. Explore our residential apartments, duplex villas, and plots in Chennai.',
      ogImage: '/images/corporate/hero-cinematic.jpg',
      ogImageAlt: 'AVR HOMES Chennai',
      noIndex: true,
      bodyHtml: renderNotFoundBody(),
    },
    ...CORPORATE_INSIGHTS.map((article) => {
      const related = ALL_PROJECTS.find((p) => p.slug === article.relatedProjectSlug);
      return {
        outFile: path.join('__routes', 'insights', `${article.id}.html`),
        title: `${article.title} | AVR HOMES`,
        description: article.excerpt,
        canonicalPath: `/insights/${article.id}`,
        ogImage: related?.heroImage || '/images/corporate/hero-cinematic.jpg',
        ogImageAlt: `${article.title} — AVR HOMES Chennai`,
        ogType: 'article' as const,
        structuredData: buildInsightStructuredData(article),
        bodyHtml: renderInsightBody(article),
      };
    }),
    ...ALL_PROJECTS.map((project) => {
      const hasHero = Boolean(project.heroImage && project.heroImage.trim().length > 0);
      return {
        outFile: path.join('__routes', 'projects', `${project.slug}.html`),
        title: project.seo.title,
        description: project.seo.description,
        canonicalPath: `/projects/${project.slug}`,
        ogImage: hasHero ? project.heroImage : '/images/corporate/hero-cinematic.jpg',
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
