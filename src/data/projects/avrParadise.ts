import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrParadise: ProjectData = {
  slug: 'avr-paradise',
  order: 9,
  name: 'AVR Paradise',
  displayTop: 'AVR',
  displayBottom: 'Paradise',
  propertyType: 'Spacious 3 BHK Flats',
  status: 'ONGOING',
  location: 'Vignesh Nagar Main Road, Mogappair, near Nolambur, Chennai – 600095',
  shortLocation: 'Mogappair, Chennai',
  tagline: 'Experience refined living where comfort meets elegance.',
  heroSubline:
    'East-facing spacious 3 BHK flats with 2 balconies and 3 toilets on a 30-feet-wide road within Chennai Corporation limits.',
  cardSummary:
    'East-facing spacious 3 BHK flats (1,282 & 1,290 sq. ft.) on a 30-feet-wide road near Nolambur with automatic lift and covered parking.',
  brochurePhone: '7397287999',
  brochureFilename: 'AVR-Paradise-Brochure.pdf',
  brochureDownloadName: 'AVR-Paradise-Brochure.pdf',
  heroImage: '/images/projects/paradise/elevation.jpg',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/images/projects/paradise/elevation.jpg',
  overviewImage: '/images/projects/paradise/interior-kitchen.jpg',
  overviewImageAuthenticity: 'brochure_interior_render',
  ctaBackdropImage: '/images/corporate/cta-living-backdrop.jpg',
  overviewKicker: 'Project Overview',
  overviewHeading: 'Comfort & Elegance Near Nolambur',
  overviewParagraphs: [
    'AVR Paradise is an ongoing spacious 3 BHK residential apartment development located on Vignesh Nagar Main Road in Mogappair, near Nolambur, within Chennai Corporation limits. Every home is planned with an east-facing main entrance, two balconies, and three toilets.',
    'Offered in two spacious built-up configurations—1,282 sq. ft. (F1, S1, T1) and 1,290 sq. ft. (F2, S2, T2)—AVR Paradise pairs spacious, well-planned architectural designs with automatic lift access, covered car parking, video door calling, and automatic borewell, sump, and metro-water & drainage connectivity.',
  ],
  keyFacts: [
    { label: 'Spacious 3 BHK Flats', sublabel: '1,282 & 1,290 sq. ft. Built-up', icon: 'home' },
    { label: 'East-Facing Entrance', sublabel: '2 Balconies · 3 Toilets', icon: 'compass' },
    { label: 'Easy Approach and Access', icon: 'road' },
    { label: 'Vignesh Nagar Main Road', sublabel: 'Mogappair, near Nolambur', icon: 'pin' },
  ],
  apartmentConfigurations: [
    {
      units: 'F1, S1, T1',
      builtUpArea: '1,282 sq. ft.',
      bedrooms: '3 BHK',
      entranceFacing: 'East Facing',
      balconies: 2,
      toilets: 3,
      interiorImage: '/images/projects/paradise/interior-kitchen.jpg',
      interiorTitle: 'F1, S1, T1 — Brochure Kitchen Visual',
    },
    {
      units: 'F2, S2, T2',
      builtUpArea: '1,290 sq. ft.',
      bedrooms: '3 BHK',
      entranceFacing: 'East Facing',
      balconies: 2,
      toilets: 3,
      interiorImage: '/images/projects/paradise/interior-bedroom.jpg',
      interiorTitle: 'F2, S2, T2 — Brochure Bedroom Visual',
    },
  ],
  technicalSpecifications: [
    { label: 'Project Status', value: 'ONGOING' },
    { label: 'Configuration', value: 'Spacious 3 BHK Flats' },
    { label: 'Built-up Area (F1, S1, T1)', value: '1,282 sq. ft.' },
    { label: 'Built-up Area (F2, S2, T2)', value: '1,290 sq. ft.' },
    { label: 'Main Entrance', value: 'East Facing' },
    { label: 'Vastu', value: '100% Vastu' },
    { label: 'Balconies & Toilets', value: '2 Balconies · 3 Toilets' },
    { label: 'Approach Road', value: '30-Feet-Wide Road · Easy Approach and Access' },
    { label: 'Civic Jurisdiction', value: 'Within Chennai Corporation Limits' },
    { label: 'Water & Drainage', value: 'Metro Water, Drainage, Sump & Borewell (Automatic Control)' },
    { label: 'Vertical Access & Parking', value: 'Automatic Lift & Covered Car Parking' },
    { label: 'Security & Common Utilities', value: 'Video Door Calling & Automatic Common-Light Control' },
    { label: 'Documentation', value: 'Clear Property Title & Documentation' },
  ],
  highlightsKicker: 'Project Highlights & Facilities',
  highlightsHeading: 'Essential Comforts Built Into Every Floor',
  highlights: [
    { title: 'Spacious, Well-Planned Architectural Designs', icon: 'layout' },
    { title: '100% Vastu', icon: 'compass' },
    { title: 'Automatic Lift', icon: 'elevator' },
    { title: 'Covered Car Parking', icon: 'car' },
    { title: 'Video Door Calling', icon: 'video' },
    { title: '30-Feet-Wide Road · Easy Approach and Access', icon: 'road' },
    { title: 'Automatic Common-Light Control', icon: 'lightbulb' },
    { title: 'Sump & Borewell (Automatic Control)', icon: 'droplet' },
    { title: 'Metro Water & Drainage System', icon: 'check' },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: 'Connected Across Mogappair & Nolambur',
  locationSubtext:
    'Situated on Vignesh Nagar Main Road near Nolambur with easy approach and access to schools, hospitals, shopping, IT corridors, Metro, and bus hubs.',
  locationCategories: buildMogappairNearbyCategories({
    extraSchools: [
      { name: 'Sri Chaitanya Techno School', distance: 'VGN Nagar Phase 1, Nolambur' },
      { name: 'Green Valley Central School', distance: 'TNHB Phase I, Mogappair' },
      { name: 'Dawn School', distance: 'Nolambur' },
    ],
    extraColleges: [
      { name: 'Mar Gregorios College of Arts & Science', distance: 'College Road, Mogappair' },
    ],
    extraHospitals: [
      { name: 'Sri Balaji Hospitals – Nolambur', distance: 'Chennai By-Pass Service Rd, Nolambur' },
      { name: 'Medway Hospitals – Mogappair', distance: 'Bharathi Salai, Mogappair' },
    ],
    extraItParks: [
      { name: 'Kosmo One IT Park', distance: 'Ambattur Industrial Estate' },
      { name: 'Ambit IT Park', distance: 'Ambattur Industrial Estate' },
    ],
  }),
  connectivitySplit: MOGAPPAIR_CONNECTIVITY_SPLIT,
  gallery: [
    {
      src: '/images/projects/paradise/elevation.jpg',
      title: 'AVR Paradise Architectural Elevation',
      caption:
        'Official brochure front elevation featuring contemporary terracotta, charcoal, and slatted timber facade detailing.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/paradise/interior-kitchen.jpg',
      title: 'Modular Kitchen Visual (F1, S1, T1)',
      caption:
        'Interior visual from the official AVR Paradise brochure for the 1,282 sq. ft. 3 BHK configuration.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/paradise/interior-bedroom.jpg',
      title: 'Bedroom Interior Visual (F2, S2, T2)',
      caption:
        'Daylit bedroom interior visual from the official AVR Paradise brochure for the 1,290 sq. ft. 3 BHK configuration.',
      authenticity: 'brochure_interior_render',
    },
  ],
  floorPlanMeta: {
    available: false,
    planCount: 0,
  },
  ctaHeading: 'AVR Paradise',
  ctaSubtext:
    'Connect with AVR HOMES for the official AVR Paradise brochure, architectural designs, and site visit scheduling in Mogappair.',
  seo: {
    title: 'AVR Paradise — Ongoing Spacious 3 BHK Flats in Mogappair, Nolambur | AVR HOMES',
    description:
      'Explore AVR Paradise by AVR HOMES on Vignesh Nagar Main Road, Mogappair near Nolambur, Chennai. Ongoing east-facing spacious 3 BHK apartments (1,282 & 1,290 sq. ft.) with automatic lift, covered parking, and video door calling.',
    keywords: [
      'AVR Paradise',
      'Spacious 3 BHK flats Mogappair',
      'Nolambur apartments Chennai',
      'Vignesh Nagar Main Road flats',
      'AVR HOMES Chennai',
    ],
  },
};
