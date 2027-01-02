import { CORPORATE_CONFIG, getProjectAvailabilityStatus } from '../config/siteConfig';
import { PROJECT_SUMMARIES } from '../data/projects/summaries';
import type { CorporateInsight } from '../data/corporate';
import { HOME_FAQS } from '../data/seoFaqs';
import type { ProjectData } from '../types/project';

const BASE_URL = CORPORATE_CONFIG.mainDomain;
const ORG_ID = `${BASE_URL}/#organization`;
const WEBSITE_ID = `${BASE_URL}/#website`;

function buildRealEstateAgentNode() {
  return {
    '@type': 'RealEstateAgent',
    '@id': ORG_ID,
    name: CORPORATE_CONFIG.brandName,
    alternateName: `${CORPORATE_CONFIG.brandName} — ${CORPORATE_CONFIG.tagline}`,
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}${CORPORATE_CONFIG.logoAsset}`,
    image: `${BASE_URL}/images/corporate/hero-cinematic.jpg`,
    email: CORPORATE_CONFIG.email,
    telephone: CORPORATE_CONFIG.phones.map((p) => p.formatted),
    foundingDate: String(CORPORATE_CONFIG.foundingYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: CORPORATE_CONFIG.officeAddress.streetAddress,
      addressLocality: CORPORATE_CONFIG.officeAddress.addressLocality,
      addressRegion: CORPORATE_CONFIG.officeAddress.addressRegion,
      postalCode: CORPORATE_CONFIG.officeAddress.postalCode,
      addressCountry: CORPORATE_CONFIG.officeAddress.addressCountry,
    },
    hasMap: CORPORATE_CONFIG.verifiedGoogleMapsUrl,
    areaServed: CORPORATE_CONFIG.chennaiFootprintAreas.map((name) => ({
      '@type': 'Place',
      name: `${name}, Chennai`,
    })),
    sameAs: CORPORATE_CONFIG.socials.map((s) => s.href),
    description: `${CORPORATE_CONFIG.companyDescription} Residential plots also available across Chennai.`,
  };
}

export function buildHomeStructuredData(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: CORPORATE_CONFIG.brandName,
        alternateName: `${CORPORATE_CONFIG.brandName} — ${CORPORATE_CONFIG.tagline}`,
        url: `${BASE_URL}/`,
        publisher: { '@id': ORG_ID },
        hasPart: PROJECT_SUMMARIES.map((project) => ({
          '@type': 'WebPage',
          '@id': `${BASE_URL}/projects/${project.slug}#webpage`,
          name: project.name,
          url: `${BASE_URL}/projects/${project.slug}`,
        })),
        inLanguage: 'en-IN',
      },
      buildRealEstateAgentNode(),
      {
        '@type': 'WebPage',
        '@id': `${BASE_URL}/#webpage`,
        url: `${BASE_URL}/`,
        name: 'AVR HOMES Chennai | Flats, Duplex Villas & Residential Plots',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        mainEntity: { '@id': `${BASE_URL}/#featured-projects` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ItemList',
        '@id': `${BASE_URL}/#featured-projects`,
        name: 'Featured Residential Projects by AVR HOMES in Chennai',
        numberOfItems: PROJECT_SUMMARIES.length,
        itemListElement: PROJECT_SUMMARIES.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: project.name,
          url: `${BASE_URL}/projects/${project.slug}`,
          item: {
            '@type': 'WebPage',
            '@id': `${BASE_URL}/projects/${project.slug}#webpage`,
            name: project.name,
            url: `${BASE_URL}/projects/${project.slug}`,
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/#faq`,
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

function extractPostalCode(location: string): string | undefined {
  const match = location.match(/\b(600\d{3})\b/);
  return match ? match[1] : undefined;
}

export function buildProjectStructuredData(project: ProjectData): Record<string, unknown> {
  const projectUrl = `${BASE_URL}/projects/${project.slug}`;
  const availability = getProjectAvailabilityStatus(project.slug);
  const postalCode = extractPostalCode(project.location);
  const hasRealHeroImage = Boolean(project.heroImage && project.heroImage.trim().length > 0);
  const projectType = project.slug === 'avr-duplex-villa' ? 'Residence' : 'ApartmentComplex';

  const residenceNode: Record<string, unknown> = {
    '@type': projectType,
    '@id': `${projectUrl}#property`,
    name: project.name,
    description: `${project.seo.description} Status: ${availability}.`,
    url: projectUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: project.location,
      addressLocality: project.shortLocation,
      addressRegion: 'Tamil Nadu',
      ...(postalCode ? { postalCode } : {}),
      addressCountry: 'IN',
    },
    amenityFeature: project.highlights.map((highlight) => ({
      '@type': 'LocationFeatureSpecification',
      name: highlight.title,
      value: true,
    })),
  };

  if (hasRealHeroImage) {
    residenceNode.image = `${BASE_URL}${project.heroImage}`;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      residenceNode,
      {
        '@type': 'WebPage',
        '@id': `${projectUrl}#webpage`,
        url: projectUrl,
        name: project.seo.title,
        description: project.seo.description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${projectUrl}#property` },
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${projectUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${BASE_URL}/#projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.name,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}

export function buildInsightStructuredData(article: CorporateInsight): Record<string, unknown> {
  const articleUrl = `${BASE_URL}/insights/${article.id}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        url: articleUrl,
        author: {
          '@type': 'Organization',
          '@id': ORG_ID,
          name: CORPORATE_CONFIG.brandName,
        },
        publisher: {
          '@type': 'Organization',
          '@id': ORG_ID,
          name: CORPORATE_CONFIG.brandName,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}${CORPORATE_CONFIG.logoAsset}`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Insights',
            item: `${BASE_URL}/#insights`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };
}

export function buildPrivacyStructuredData(): Record<string, unknown> {
  const privacyUrl = `${BASE_URL}/privacy-policy`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${privacyUrl}#webpage`,
        name: 'Privacy Policy — AVR HOMES',
        url: privacyUrl,
        description:
          'Privacy Policy for AVR Homes outlining how we collect, use, and safeguard your information.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': WEBSITE_ID,
          name: CORPORATE_CONFIG.brandName,
          url: `${BASE_URL}/`,
        },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${privacyUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Privacy Policy',
            item: privacyUrl,
          },
        ],
      },
    ],
  };
}
