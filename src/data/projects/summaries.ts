import type { ProjectSlug } from '../../types/project';

export interface ProjectSummary {
  slug: ProjectSlug;
  name: string;
  propertyType: string;
  shortLocation: string;
  heroImage: string;
  cardImage: string;
  cardSummary: string;
}

export const PROJECT_SUMMARIES: ProjectSummary[] = [
  {
    slug: 'avr-aura',
    name: 'AVR Aura',
    propertyType: 'Spacious 3 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '/images/projects/aura/hero-elevation.jpg',
    cardImage: '/images/projects/aura/elevation-day.jpg',
    cardSummary:
      'Ready-to-move east-facing spacious 3 BHK flats in Mogappair with easy approach and access, one flat per floor, and semi-interior finishes.',
  },
  {
    slug: 'avr-lorex',
    name: 'AVR Lorex',
    propertyType: 'Spacious 2, 3 & 4 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '/images/projects/lorex/elevation-twilight.jpg',
    cardImage: '/images/projects/lorex/elevation-day.jpg',
    cardSummary:
      'Stilt + 3 Floors development offering spacious 2, 3 & 4 BHK flats in Mogappair West Extension with biometric security and well-planned architectural designs.',
  },
  {
    slug: 'avr-luxe',
    name: 'AVR Luxe',
    propertyType: 'Spacious 2 & 3 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '/images/projects/luxe/elevation-evening.jpg',
    cardImage: '/images/projects/luxe/elevation-day.jpg',
    cardSummary:
      'East-facing spacious 2 & 3 BHK flats in Mogappair – Eri Scheme on a 30-feet wide road with biometric security and well-planned architectural designs.',
  },
  {
    slug: 'avr-vista',
    name: 'AVR Vista',
    propertyType: 'Spacious 2, 3 & 4 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '/images/projects/vista/elevation-hero.jpg',
    cardImage: '/images/projects/vista/elevation-evening.jpg',
    cardSummary:
      'Spacious 2, 3 & 4 BHK flats in Mogappair with biometric security, automatic lift backup, piped gas, and well-planned architectural designs.',
  },
  {
    slug: 'avr-grand',
    name: 'AVR Grand',
    propertyType: 'Spacious 3 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '/images/projects/grand/elevation-night.jpg',
    cardImage: '/images/projects/grand/elevation-night.jpg',
    cardSummary:
      'Ready-to-move east-facing spacious 3 BHK flats in Jaswanth Nagar, Mogappair — 3 floors, only 6 apartments.',
  },
  {
    slug: 'avr-pansy',
    name: 'AVR Pansy',
    propertyType: 'Spacious 3 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '/images/projects/pansy/elevation-evening.jpg',
    cardImage: '/images/projects/pansy/elevation-evening.jpg',
    cardSummary:
      'Thoughtfully crafted spacious 3 BHK flats on a 30-feet road in Mogappair with biometric entrance and modern interior designs.',
  },
  {
    slug: 'avr-malar-enclave',
    name: 'AVR Malar Enclave',
    propertyType: 'Spacious 3 BHK Flats',
    shortLocation: 'VGN Lakshmi Nagar, Mugalivakkam, Porur',
    heroImage: '/images/projects/malar-enclave/elevation-night.jpg',
    cardImage: '/images/projects/malar-enclave/elevation-day.jpg',
    cardSummary:
      'Ongoing north-facing spacious 3 BHK flats in VGN Lakshmi Nagar, Mugalivakkam, Porur — 3 floors, only 6 apartments.',
  },
  {
    slug: 'avr-duplex-villa',
    name: 'AVR Duplex Villa',
    propertyType: 'Spacious 4 BHK Villa',
    shortLocation: 'Mogappair @ Nolambur, Chennai',
    heroImage: '/images/projects/duplex-villa/elevation-hero.jpg',
    cardImage: '/images/projects/duplex-villa/elevation-night.jpg',
    cardSummary:
      'Exclusive 4 BHK independent duplex villa with red-brick construction in Mogappair @ Nolambur and thoughtfully crafted interiors.',
  },
  {
    slug: 'avr-paradise',
    name: 'AVR Paradise',
    propertyType: 'Spacious 3 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '/images/projects/paradise/elevation.jpg',
    cardImage: '/images/projects/paradise/elevation.jpg',
    cardSummary:
      'East-facing spacious 3 BHK flats (1,300 sq. ft.) on a 30-feet-wide road near Nolambur with automatic lift and covered parking.',
  },
  {
    slug: 'avr-enclave',
    name: 'AVR Enclave',
    propertyType: 'Spacious 3 BHK Flats',
    shortLocation: 'Mogappair, Chennai',
    heroImage: '',
    cardImage: '',
    cardSummary:
      'East-facing spacious 3 BHK flats (1,282 & 1,290 sq. ft.) on a 30-feet-wide road near Nolambur with automatic lift and covered parking.',
  },
];
