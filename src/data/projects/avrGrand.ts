import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrGrand: ProjectData = {
  slug: 'avr-grand',
  order: 5,
  name: 'AVR Grand',
  displayTop: 'AVR',
  displayBottom: 'Grand',
  propertyType: 'Spacious 3 BHK Flats',
  status: 'Ready to Move',
  location: 'Jaswanth Nagar, Mogappair, Chennai',
  shortLocation: 'Mogappair, Chennai',
  tagline: 'Refined Living. Perfectly Connected.',
  heroSubline: 'Crafting Spaces, Creating Lifestyles · Ready-to-Move Spacious 3 BHK Flats',
  cardSummary:
    'Ready-to-move east-facing spacious 3 BHK flats in Jaswanth Nagar, Mogappair — 3 floors, only 6 apartments.',
  brochurePhone: '7397287999',
  brochureFilename: 'AVR_Grand_-_02_V2_c1136421.pdf',
  brochureDownloadName: 'AVR-Grand-Brochure.pdf',
  heroImage: '/assets/aistudio/image_e03d6f0b.png',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/assets/aistudio/image_e03d6f0b.png',
  overviewImage: '/images/projects/grand/elevation-sunset.jpg',
  overviewImageAuthenticity: 'brochure_elevation',
  ctaBackdropImage: '/assets/aistudio/image_e03d6f0b.png',
  ctaBackdropAlt: 'AVR Grand architectural elevation — AVR HOMES',
  overviewKicker: 'Project Overview',
  overviewHeading: 'A Ready-to-Move Residential Project',
  overviewParagraphs: [
    'AVR GRAND offers ready-to-move spacious 3 BHK apartments in Jaswanth Nagar, Mogappair designed for modern family living.',
    'Thoughtfully crafted across 3 floors with only 6 exclusive east-facing apartments, AVR Grand delivers the ideal balance of privacy, spacious, well-planned architectural designs, quality construction, and easy approach and access.',
  ],
  keyFacts: [
    { label: 'Spacious 3 BHK Flats', sublabel: 'Well-Planned Architectural Design', icon: 'ruler' },
    { label: '3 Floors · Only 6 Apartments', sublabel: 'Low-Density Community', icon: 'layers' },
    { label: 'Ready to Move', sublabel: 'East-Facing Entrance', icon: 'key' },
    { label: 'Jaswanth Nagar', sublabel: 'Mogappair, Chennai', icon: 'pin' },
  ],
  highlightsKicker: 'Project Highlights',
  highlightsHeading: 'Thoughtfully Designed for Modern Families',
  highlights: [
    { title: 'Spacious 3 BHK Flats', icon: 'home' },
    { title: 'East-Facing Homes', icon: 'compass' },
    { title: '100% Vastu', icon: 'compass' },
    { title: 'Lift Facility', icon: 'elevator' },
    { title: 'Individual Gas Pipeline', icon: 'flame' },
    { title: 'Biometric Security', icon: 'fingerprint' },
    { title: 'Covered Car Parking', icon: 'car' },
    { title: 'Borewell & Metro Water Connection', icon: 'droplet' },
    { title: 'Rainwater Harvesting', icon: 'cloudRain' },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: 'Close to Essentials Around Jaswanth Nagar',
  locationSubtext:
    'Strategically located in Jaswanth Nagar, Mogappair, AVR GRAND connects your family to everyday essentials.',
  locationCategories: buildMogappairNearbyCategories({
    extraSchools: [
      { name: 'Maharishi Vidya Mandir', distance: 'Mogappair' },
    ],
    extraColleges: [
      { name: 'Mar Gregorios College', distance: 'Mogappair' },
      { name: 'Thai Moogambigai Dental College', distance: 'Maduravoyal' },
    ],
    extraHospitals: [
      { name: 'Sundaram Medical Foundation', distance: 'Anna Nagar' },
      { name: 'Medway Hospital', distance: 'Mogappair' },
    ],
    extraItParks: [
      { name: 'Ambit IT Park', distance: 'Ambattur Industrial Estate' },
      { name: 'Prince Info Park', distance: 'Ambattur Industrial Estate' },
    ],
  }),
  connectivitySplit: MOGAPPAIR_CONNECTIVITY_SPLIT,
  gallery: [
    {
      src: '/assets/aistudio/image_2a6fc178.png',
      title: 'Living Hall & Main Entrance',
      caption: 'Actual finished living hall featuring recessed wood-panel false ceiling, warm cove lighting, and marble-finish TV console.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_50a8e250.png',
      title: 'Living Room & Balcony View',
      caption: 'Actual finished living space with three-ring architectural chandelier, AC installation, and full-height sliding balcony doors.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_21c0a1c6.png',
      title: 'Modular Kitchen',
      caption: 'Actual finished modular kitchen with L-shaped black granite countertop, backlit glass wall cabinet, and full-height loft storage.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_e6a59b2e.png',
      title: 'Utility & Piped Gas Area',
      caption: 'Actual finished kitchen utility zone with piped gas connection, water tap, overhead storage cabinet, and safety grill.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_d342dcdb.png',
      title: 'TV Unit & Entertainment Wall',
      caption: 'Actual finished marble-finish TV console with floating storage drawers, warm backlighting, and textured accent paneling.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_1dd7ef3c.png',
      title: 'Bedroom Wardrobe & Suite',
      caption: 'Actual finished bedroom with floor-to-ceiling wardrobe, metallic accent strip, and full-width overhead loft storage.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_43115e05.png',
      title: 'Vanity & Wash Basin Nook',
      caption: 'Actual finished vanity counter with illuminated wall mirror, dark marble-vein splashback, and under-counter cabinet storage.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_98830991.png',
      title: 'Bedroom Wardrobe & Wood Door',
      caption: 'Actual finished bedroom featuring two-tone laminate wardrobes, overhead loft cabinets, and designer solid-wood door.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_aa6844ee.png',
      title: 'Bedroom & Dressing Corner',
      caption: 'Actual finished bedroom with curved two-tone false ceiling, grilled corner daylight window, and built-in dressing vanity.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/assets/aistudio/image_e9397dab.png',
      title: 'Bedroom & Lift Lobby Access',
      caption: 'Actual finished bedroom with geometric chevron-accent wardrobe and solid-wood door opening onto the lift corridor.',
      authenticity: 'actual_photograph',
    },
  ],
  floorPlanMeta: {
    available: true,
    planCount: 1,
    previews: [
      {
        id: 'floor-plan',
        label: 'AVR Grand — Floor Plan',
        previewSrc: '/images/floor-plans-preview/avr-grand/floor-plan-preview.jpg',
      },
    ],
  },
  ctaHeading: 'AVR Grand',
  ctaSubtext:
    'Book your site visit today to inspect our ready-to-move spacious 3 BHK homes in Mogappair.',
  seo: {
    title: 'AVR Grand | 3 BHK Ready Flats, Jaswanth Nagar',
    description:
      'AVR Grand in Jaswanth Nagar, Mogappair offers ready-to-move east-facing 3 BHK flats across 3 floors with only 6 homes, lift, piped gas & covered parking.',
    keywords: ['AVR Grand', '3 BHK flats Jaswanth Nagar Mogappair', 'Ready to move flats Mogappair', 'AVR HOMES'],
  },
};
