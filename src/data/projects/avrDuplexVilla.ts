import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrDuplexVilla: ProjectData = {
  slug: 'avr-duplex-villa',
  order: 8,
  name: 'AVR Duplex Villa',
  displayTop: 'AVR',
  displayBottom: 'Duplex Villa',
  propertyType: 'Spacious 4 BHK Villa',
  status: 'Ready to Move',
  location: 'Mogappair @ Nolambur, Chennai',
  shortLocation: 'Mogappair @ Nolambur, Chennai',
  tagline: 'Designed for a Life of Distinction',
  heroSubline: 'Red-Brick Construction · Interiors That Inspire · Independent 4 BHK Duplex Living.',
  cardSummary:
    'Exclusive 4 BHK independent duplex villa with red-brick construction in Mogappair @ Nolambur and thoughtfully crafted interiors.',
  brochurePhone: '7397287999',
  brochureFilename: 'AVR_-_Duplex_Villa_cp_1d36638c.pdf',
  brochureDownloadName: 'AVR-Duplex-Villa-Brochure.pdf',
  heroImage: '/images/projects/duplex-villa/elevation-hero.jpg',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/images/projects/duplex-villa/elevation-night.jpg',
  overviewImage: '/images/projects/duplex-villa/facade-detail.jpg',
  overviewImageAuthenticity: 'brochure_elevation',
  ctaBackdropImage: '/images/corporate/cta-living-backdrop.jpg',
  overviewKicker: 'Project Overview',
  overviewHeading: 'An Independent Red-Brick Duplex Villa at Mogappair',
  overviewParagraphs: [
    'AVR Duplex Villa is an exclusive 4 BHK independent duplex villa located in Mogappair @ Nolambur, Chennai, built with durable red-brick construction for a refined and independent family lifestyle.',
    'Every corner is crafted with elegance and spacious, well-planned architectural designs — spanning expansive ground-floor and first-floor living spaces, dedicated dining, modular kitchen, four well-proportioned bedrooms, and terrace living.',
  ],
  keyFacts: [
    { label: 'Spacious 4 BHK Duplex Villa', sublabel: 'Ground + First Floor + Terrace', icon: 'home' },
    { label: 'Red-Brick Construction', sublabel: 'Durable Masonry & Thermal Comfort', icon: 'building' },
    { label: 'Mogappair @ Nolambur', sublabel: 'Chennai', icon: 'pin' },
    { label: 'Spacious, Well-Planned Architectural Designs', sublabel: 'Independent Family Living', icon: 'layout' },
  ],
  technicalSpecifications: [
    { label: 'Configuration', value: 'Independent 4 BHK Duplex Villa (Ground + First Floor + Terrace)' },
    { label: 'Construction', value: 'Red-Brick Construction' },
    { label: 'Location', value: 'Mogappair @ Nolambur, Chennai' },
    { label: 'Architectural Planning', value: 'Spacious, well-planned architectural designs with separate living lounges' },
    { label: 'Vastu', value: '100% Vastu' },
    { label: 'Documentation', value: 'Clear property title and documentation' },
  ],
  highlightsKicker: 'Project Highlights',
  highlightsHeading: 'Key Reasons to Choose AVR Duplex Villa',
  highlights: [
    {
      title: 'Red-Brick Construction',
      description: 'Built with quality red-brick masonry for long-term structural strength and natural indoor thermal comfort.',
      icon: 'building',
    },
    {
      title: 'Modern Architectural Design',
      description: 'Contemporary facade with stone cladding, geometric jaali screen, and terrace pergola.',
      icon: 'diamond',
    },
    {
      title: 'Spacious, Well-Planned Architectural Designs',
      description: 'Separate ground-floor and first-floor living halls, dining, kitchen, and four bedrooms.',
      icon: 'layout',
    },
    {
      title: 'Trusted Quality Since 2011',
      description: 'Built by AVR HOMES with trusted materials, clear documentation, and lasting family value.',
      icon: 'shield',
    },
    {
      title: '100% Vastu',
      icon: 'compass',
    },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: 'Well-Connected & Convenient Location',
  locationSubtext:
    'Enjoy the benefits of a prime residential neighbourhood at Mogappair @ Nolambur, Chennai with easy approach and access.',
  locationCategories: buildMogappairNearbyCategories({
    extraSchools: [
      { name: 'Sri Chaitanya Techno School', distance: 'Nolambur' },
      { name: 'Union Christian School of Excellence', distance: 'Mogappair' },
    ],
    extraColleges: [
      { name: 'Mar Gregorios College', distance: 'Mogappair' },
      { name: 'Thai Moogambigai Dental College and Hospital', distance: 'Maduravoyal' },
    ],
    extraHospitals: [
      { name: 'Sundaram Medical Foundation', distance: 'Anna Nagar' },
      { name: 'Medway Clinic', distance: 'Mogappair' },
    ],
    extraItParks: [
      { name: 'AMBIT IT Park', distance: 'Ambattur Industrial Estate' },
    ],
  }),
  connectivitySplit: MOGAPPAIR_CONNECTIVITY_SPLIT,
  gallery: [
    {
      src: '/images/projects/duplex-villa/interior-first-floor-living.jpg',
      title: 'First Floor Living',
      caption: 'Duplex staircase and upper living lounge — from the AVR Duplex Villa brochure.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/duplex-villa/interior-kitchen.jpg',
      title: 'Kitchen',
      caption: 'L-shaped granite countertop kitchen with fluted glass upper cabinets.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/duplex-villa/interior-ground-floor-living-1.jpg',
      title: 'Ground Floor Living',
      caption: 'Expansive formal living hall with panelled accent walls.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/duplex-villa/interior-ground-floor-living-2.jpg',
      title: 'Ground Floor Living & Staircase',
      caption: 'Marble staircase with brass handrail and double-height living connectivity.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/duplex-villa/interior-ground-floor-dining.jpg',
      title: 'Ground Floor Dining',
      caption: 'Dedicated family dining zone adjoining the staircase and living area.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/duplex-villa/interior-ground-floor-bedroom.jpg',
      title: 'Ground Floor Bedroom',
      caption: 'Well-proportioned ground-floor suite with built-in wardrobes.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/duplex-villa/interior-first-floor-master.jpg',
      title: 'First Floor Master Bedroom',
      caption: 'Master suite with dressing vanity and wood-panelled feature wall.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/duplex-villa/interior-first-floor-bedroom-1.jpg',
      title: 'First Floor Bedroom 1',
      caption: 'Upper-level bedroom featuring wall mouldings and full-height drapery.',
      authenticity: 'brochure_interior_render',
    },
  ],
  floorPlanMeta: {
    available: true,
    planCount: 3,
    groupTitle: 'Villa 3A',
    confirmedLabels: ['Ground Floor', 'First Floor', 'Second Floor'],
    previews: [
      {
        id: 'villa-3a-ground-floor',
        label: 'Villa 3A — Ground Floor',
        previewSrc: '/images/floor-plans-preview/avr-duplex-villa/villa-3a-ground-floor-preview.jpg',
      },
      {
        id: 'villa-3a-first-floor',
        label: 'Villa 3A — First Floor',
        previewSrc: '/images/floor-plans-preview/avr-duplex-villa/villa-3a-first-floor-preview.jpg',
      },
      {
        id: 'villa-3a-second-floor',
        label: 'Villa 3A — Second Floor',
        previewSrc: '/images/floor-plans-preview/avr-duplex-villa/villa-3a-second-floor-preview.jpg',
      },
    ],
  },
  ctaHeading: 'AVR Duplex Villa',
  ctaSubtext: 'Take the next step towards your red-brick 4 BHK villa in Mogappair @ Nolambur.',
  seo: {
    title: 'AVR Duplex Villa — Red-Brick 4 BHK Villa in Mogappair @ Nolambur | AVR HOMES',
    description:
      'Discover AVR Duplex Villa by AVR HOMES in Mogappair @ Nolambur, Chennai. Exclusive 4 BHK independent duplex villa with red-brick construction and thoughtfully crafted interiors.',
    keywords: ['AVR Duplex Villa', '4 BHK villa Nolambur', 'Red brick villa Mogappair', 'AVR HOMES Chennai'],
  },
};
