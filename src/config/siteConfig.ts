import type { AvailabilityStatus, ProjectSlug } from '../types/project';

/**
 * Central ecosystem configuration for AVR HOMES.
 * Update `externalDomain` on any project when standalone project domains are provisioned
 * so navigation across all 10 sites switches cleanly without editing page components.
 */
export interface ProjectRouteConfig {
  slug: ProjectSlug;
  name: string;
  availabilityStatus: AvailabilityStatus;
  localPath: string;
  /** Optional production custom domain (e.g. "https://avraura.in"). Leave null to use localPath. */
  externalDomain: string | null;
  brochureAssetPath: string;
  brochureDownloadFilename: string;
}

export const CORPORATE_CONFIG = {
  brandName: 'AVR HOMES',
  tagline: 'Creating Dreams',
  mainDomain: 'https://www.avrhomes.in',
  websiteDisplay: 'www.avrhomes.in',
  foundingYear: 2011,
  companyDescription:
    'Chennai-based residential real estate developer creating thoughtful apartments and duplex villas across Mogappair, Nolambur, Mugalivakkam, Ayanambakkam, Athipet, Maduravoyal and Porur.',
  phones: [
    { display: '7397287999', formatted: '+91 73972 87999', href: 'tel:+917397287999' },
  ],
  whatsapp: {
    digits: '917397287999',
    formatted: '+91 73972 87999',
    href: 'https://wa.me/917397287999',
  },
  email: 'sales@avrhomes.in',
  emailHref: 'mailto:sales@avrhomes.in',
  city: 'Chennai, Tamil Nadu',
  officeAddress: {
    streetAddress: 'HIG, First Floor, No. 192, 7th Cross Street, Nolambur Phase II, Mogappair West',
    addressLocality: 'Mogappair West, Nolambur, Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600095',
    addressCountry: 'IN',
  },
  verifiedGoogleMapsUrl: 'https://maps.google.com/?cid=5799968183984626451',
  chennaiFootprintAreas: [
    'Mogappair',
    'Nolambur',
    'Mugalivakkam',
    'Ayanambakkam',
    'Athipet',
    'Maduravoyal',
    'Porur',
  ],
  logoEmblemAsset: '/logo/avr-homes-emblem.png',
  logoAsset: '/logo/avr-homes-logo.png',
  logoTransparentAsset: '/logo/avr-homes-logo-transparent.png',
  logoTransparentDarkAsset: '/logo/avr-homes-logo-transparent-dark.png',
  stats: [
    {
      id: 'trusted-legacy',
      target: 2011,
      prefix: '',
      suffix: '',
      format: 'year' as const,
      durationMs: 3000,
      value: '2011',
      label: 'Trusted Legacy Since 2011',
      detail: 'Generations of residential craftsmanship and transparent delivery across Chennai.',
    },
    {
      id: 'families-served',
      target: 250,
      prefix: '',
      suffix: '+',
      format: 'number' as const,
      durationMs: 3000,
      value: '250+',
      label: 'Families Served',
      detail: 'Homeowners who trust our transparent process, clear documentation, and lasting value.',
    },
    {
      id: 'featured-portfolio-projects',
      target: 10,
      prefix: '',
      suffix: '',
      format: 'number' as const,
      durationMs: 3000,
      value: '10',
      label: 'Featured Portfolio Projects',
      detail: 'Spacious apartments, independent duplex villas, and residential plots across Chennai.',
    },
  ],
  socials: [
    {
      name: 'Instagram',
      handle: '@avr__homes',
      href: 'https://www.instagram.com/avr__homes/',
      ariaLabel: 'AVR HOMES official Instagram (@avr__homes)',
    },
    {
      name: 'Facebook',
      handle: 'avrpropertieschennai',
      href: 'https://www.facebook.com/avrpropertieschennai',
      ariaLabel: 'AVR HOMES official Facebook page',
    },
    {
      name: 'YouTube',
      handle: '@avrhomeschennai',
      href: 'https://www.youtube.com/@avrhomeschennai',
      ariaLabel: 'AVR HOMES official YouTube channel (@avrhomeschennai)',
    },
  ],
} as const;

export const PROJECT_ROUTES: Record<ProjectSlug, ProjectRouteConfig> = {
  'avr-aura': {
    slug: 'avr-aura',
    name: 'AVR Aura',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-aura',
    externalDomain: null,
    brochureAssetPath: '/brochures/aura/AVR-Aura-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Aura-Brochure.pdf',
  },
  'avr-lorex': {
    slug: 'avr-lorex',
    name: 'AVR Lorex',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-lorex',
    externalDomain: null,
    brochureAssetPath: '/brochures/lorex/AVR-Lorex-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Lorex-Brochure.pdf',
  },
  'avr-luxe': {
    slug: 'avr-luxe',
    name: 'AVR Luxe',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-luxe',
    externalDomain: null,
    brochureAssetPath: '/brochures/luxe/AVR-Luxe-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Luxe-Brochure.pdf',
  },
  'avr-vista': {
    slug: 'avr-vista',
    name: 'AVR Vista',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-vista',
    externalDomain: null,
    brochureAssetPath: '/brochures/vista/AVR-Vista-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Vista-Brochure.pdf',
  },
  'avr-grand': {
    slug: 'avr-grand',
    name: 'AVR Grand',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-grand',
    externalDomain: null,
    brochureAssetPath: '/brochures/grand/AVR-Grand-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Grand-Brochure.pdf',
  },
  'avr-pansy': {
    slug: 'avr-pansy',
    name: 'AVR Pansy',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-pansy',
    externalDomain: null,
    brochureAssetPath: '/brochures/pansy/AVR-Pansy-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Pansy-Brochure.pdf',
  },
  'avr-malar-enclave': {
    slug: 'avr-malar-enclave',
    name: 'AVR Malar Enclave',
    availabilityStatus: 'ONGOING',
    localPath: '/projects/avr-malar-enclave',
    externalDomain: null,
    brochureAssetPath: '/brochures/malar-enclave/AVR-Malar-Enclave-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Malar-Enclave-Brochure.pdf',
  },
  'avr-duplex-villa': {
    slug: 'avr-duplex-villa',
    name: 'AVR Duplex Villa',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-duplex-villa',
    externalDomain: null,
    brochureAssetPath: '/brochures/duplex-villa/AVR-Duplex-Villa-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Duplex-Villa-Brochure.pdf',
  },
  'avr-paradise': {
    slug: 'avr-paradise',
    name: 'AVR Paradise',
    availabilityStatus: 'READY TO MOVE',
    localPath: '/projects/avr-paradise',
    externalDomain: null,
    brochureAssetPath: '/brochures/paradise/AVR-Paradise-Brochure.pdf',
    brochureDownloadFilename: 'AVR-Paradise-Brochure.pdf',
  },
  'avr-enclave': {
    slug: 'avr-enclave',
    name: 'AVR Enclave',
    availabilityStatus: 'ONGOING',
    localPath: '/projects/avr-enclave',
    externalDomain: null,
    brochureAssetPath: '',
    brochureDownloadFilename: '',
  },
};

export function getProjectAvailabilityStatus(slug: ProjectSlug): AvailabilityStatus {
  return PROJECT_ROUTES[slug].availabilityStatus;
}

export function getProjectHref(slug: ProjectSlug): string {
  const cfg = PROJECT_ROUTES[slug];
  return cfg.externalDomain ? cfg.externalDomain : cfg.localPath;
}

export function isExternalProjectUrl(slug: ProjectSlug): boolean {
  return Boolean(PROJECT_ROUTES[slug].externalDomain);
}
