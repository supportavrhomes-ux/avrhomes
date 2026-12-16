import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrVista: ProjectData = {
  slug: 'avr-vista',
  order: 4,
  name: 'AVR Vista',
  displayTop: 'AVR',
  displayBottom: 'Vista',
  propertyType: 'Spacious 2, 3 & 4 BHK Flats',
  status: 'Ready to Move',
  location: 'Mogappair, Chennai',
  shortLocation: 'Mogappair, Chennai',
  tagline: 'Crafting Spaces, Creating Lifestyles.',
  heroSubline: 'A Refined Residential Address in a Well-Connected Mogappair Neighbourhood.',
  cardSummary:
    'Spacious 2, 3 & 4 BHK flats in Mogappair with biometric security, automatic lift backup, piped gas, and well-planned architectural designs.',
  brochurePhone: '7397287999',
  brochureFilename: 'AVR_Vista_78cf0177.pdf',
  brochureDownloadName: 'AVR-Vista-Brochure.pdf',
  heroImage: '/images/projects/vista/elevation-hero.jpg',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/images/projects/vista/elevation-evening.jpg',
  overviewImage: '/images/projects/vista/facade-detail.jpg',
  overviewImageAuthenticity: 'brochure_elevation',
  ctaBackdropImage: '/assets/aistudio/AVR_Vista_at_Golden_Sunset_7e9398d6.png',
  ctaBackdropObjectPositionClass: 'object-[30%_center]',
  ctaBackdropAlt: 'AVR Vista residential building exterior at sunset — AVR HOMES',
  overviewKicker: 'Project Introduction',
  overviewHeading: 'Thoughtfully Planned Homes in Mogappair',
  overviewParagraphs: [
    'AVR Vista is a thoughtfully designed residential development in Mogappair, Chennai, offering spacious 2, 3 & 4 BHK flats for families seeking comfort, functionality, and contemporary urban living.',
    "Located in one of Chennai's most preferred residential neighbourhoods in Mogappair, AVR Vista offers serene surroundings, easy approach and access, and well-developed social infrastructure.",
  ],
  keyFacts: [
    { label: 'Spacious 2, 3 & 4 BHK Flats', sublabel: 'Contemporary Living', icon: 'home' },
    { label: 'Mogappair, Chennai', icon: 'pin' },
    { label: 'Spacious, Well-Planned Architectural Designs', sublabel: 'Natural Light & Ventilation', icon: 'layout' },
    { label: 'Biometric & Video Access', sublabel: 'Covered Car Parking', icon: 'key' },
  ],
  highlightsKicker: 'Project Highlights',
  highlightsHeading: 'Modern Comforts & Everyday Essentials',
  highlights: [
    { title: 'Spacious 2, 3 & 4 BHK Flats', icon: 'home' },
    { title: '100% Vastu', icon: 'compass' },
    { title: 'Contemporary Elevation Design', icon: 'building' },
    { title: 'Spacious, Well-Planned Architectural Designs', icon: 'layout' },
    { title: 'Excellent Natural Ventilation & Lighting', icon: 'wind' },
    { title: 'Automatic Lift Facility', icon: 'elevator' },
    { title: 'Covered Car Parking', icon: 'car' },
    { title: 'Biometric Security Entrance', icon: 'fingerprint' },
    { title: 'Video Door Calling', icon: 'video' },
    { title: 'Power Backup for Lift', icon: 'zap' },
    { title: 'Borewell & Metro-Water Connection', icon: 'droplet' },
    { title: 'Rainwater Harvesting System', icon: 'cloudRain' },
    { title: 'Individual Piped Gas', icon: 'flame' },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: 'Well-Connected to Everyday Essentials',
  locationSubtext:
    'A prime Mogappair address with easy approach and access across West Chennai.',
  locationOverviewRibbon:
    'Mogappair is a well-developed residential locality in Chennai, known for its strong social infrastructure, established neighbourhoods, and convenient Metro, bus, and IT-park connectivity.',
  locationCategories: buildMogappairNearbyCategories({
    extraSchools: [
      { name: 'Maharishi Vidya Mandir', distance: 'Mogappair' },
    ],
    extraHospitals: [
      { name: 'Sundaram Medical Foundation', distance: 'Anna Nagar' },
      { name: 'Frontier Lifeline Hospital', distance: 'Mogappair' },
    ],
    extraItParks: [
      { name: 'AMBIT IT Park', distance: 'Ambattur Industrial Estate' },
    ],
  }),
  connectivitySplit: MOGAPPAIR_CONNECTIVITY_SPLIT,
  gallery: [
    {
      src: '/images/projects/vista/elevation-hero.jpg',
      title: 'AVR Vista Front Elevation',
      caption: 'Official brochure architectural elevation (awaiting updated client replacement visuals).',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/vista/elevation-evening.jpg',
      title: 'AVR Vista Dusk Perspective',
      caption: 'Evening perspective from the official AVR Vista brochure.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/vista/facade-detail.jpg',
      title: 'AVR Vista Facade Detail',
      caption: 'Architectural stone and balcony detailing from the official AVR Vista brochure.',
      authenticity: 'brochure_elevation',
    },
  ],
  floorPlanMeta: {
    available: true,
    planCount: 2,
    previews: [
      {
        id: 'floor-plan-1',
        label: 'AVR Vista — Floor Plan 1',
        previewSrc: '/assets/aistudio/1_AVR_Vista_c1758d78.png',
      },
      {
        id: 'floor-plan-2',
        label: 'AVR Vista — Floor Plan 2',
        previewSrc: '/assets/aistudio/2_AVR_Vista.png_5f0b6a56.png',
      },
    ],
  },
  ctaHeading: 'AVR Vista',
  ctaSubtext: 'Get in touch to know more about AVR Vista, architectural designs, availability, and site visits.',
  seo: {
    title: 'AVR Vista — Spacious 2, 3 & 4 BHK Flats in Mogappair, Chennai | AVR HOMES',
    description:
      'Explore AVR Vista by AVR HOMES in Mogappair, Chennai. Spacious 2, 3 & 4 BHK flats with biometric entrance, automatic lift backup, piped gas, and covered car parking.',
    keywords: ['AVR Vista', 'Spacious 2 3 4 BHK flats Mogappair', 'Mogappair flats Chennai', 'AVR HOMES'],
  },
};
