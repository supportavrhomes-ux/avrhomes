import path from 'path';

export interface BrochureRecord {
  slug: string;
  projectName: string;
  relativePath: string;
  downloadFilename: string;
}

export const BROCHURE_BASE_DIR = path.resolve(process.cwd(), 'public', 'brochures');

export const BROCHURE_MAP: Record<string, BrochureRecord> = {
  'avr-aura': {
    slug: 'avr-aura',
    projectName: 'AVR Aura',
    relativePath: 'aura/AVR-Aura-Brochure.pdf',
    downloadFilename: 'AVR-Aura-Brochure.pdf',
  },
  'avr-lorex': {
    slug: 'avr-lorex',
    projectName: 'AVR Lorex',
    relativePath: 'lorex/AVR-Lorex-Brochure.pdf',
    downloadFilename: 'AVR-Lorex-Brochure.pdf',
  },
  'avr-luxe': {
    slug: 'avr-luxe',
    projectName: 'AVR Luxe',
    relativePath: 'luxe/AVR-Luxe-Brochure.pdf',
    downloadFilename: 'AVR-Luxe-Brochure.pdf',
  },
  'avr-vista': {
    slug: 'avr-vista',
    projectName: 'AVR Vista',
    relativePath: 'vista/AVR-Vista-Brochure.pdf',
    downloadFilename: 'AVR-Vista-Brochure.pdf',
  },
  'avr-grand': {
    slug: 'avr-grand',
    projectName: 'AVR Grand',
    relativePath: 'grand/AVR-Grand-Brochure.pdf',
    downloadFilename: 'AVR-Grand-Brochure.pdf',
  },
  'avr-pansy': {
    slug: 'avr-pansy',
    projectName: 'AVR Pansy',
    relativePath: 'pansy/AVR-Pansy-Brochure.pdf',
    downloadFilename: 'AVR-Pansy-Brochure.pdf',
  },
  'avr-malar-enclave': {
    slug: 'avr-malar-enclave',
    projectName: 'AVR Malar Enclave',
    relativePath: 'malar-enclave/AVR-Malar-Enclave-Brochure.pdf',
    downloadFilename: 'AVR-Malar-Enclave-Brochure.pdf',
  },
  'avr-duplex-villa': {
    slug: 'avr-duplex-villa',
    projectName: 'AVR Duplex Villa',
    relativePath: 'duplex-villa/AVR-Duplex-Villa-Brochure.pdf',
    downloadFilename: 'AVR-Duplex-Villa-Brochure.pdf',
  },
  'avr-paradise': {
    slug: 'avr-paradise',
    projectName: 'AVR Paradise',
    relativePath: 'paradise/AVR-Paradise-Brochure.pdf',
    downloadFilename: 'AVR-Paradise-Brochure.pdf',
  },
};

export const VALID_PROJECT_SLUGS = new Set<string>([
  'corporate',
  'plots',
  'avr-enclave',
  ...Object.keys(BROCHURE_MAP),
]);
