import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrLorex: ProjectData = {
  slug: 'avr-lorex',
  order: 2,
  name: 'AVR Lorex',
  displayTop: 'AVR',
  displayBottom: 'Lorex',
  propertyType: 'Spacious 2, 3 & 4 BHK Flats',
  status: 'Ready to Move',
  location: 'Mogappair Extension, Chennai · Near Velammal Vidyalaya (CBSE)',
  shortLocation: 'Mogappair, Chennai',
  tagline: 'Crafted for Elevated Living',
  heroSubline: 'Stilt + 3 Floors · Where modern architecture meets timeless comfort.',
  cardSummary:
    'Stilt + 3 Floors development offering spacious 2, 3 & 4 BHK flats in Mogappair Extension with biometric security and well-planned architectural designs.',
  brochurePhone: '7397287999',
  brochureFilename: 'AVR_Lorex_-_CP_a3643a99.pdf',
  brochureDownloadName: 'AVR-Lorex-Brochure.pdf',
  heroImage: '/images/projects/lorex/elevation-dusk.jpg',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/images/projects/lorex/elevation-day.jpg',
  overviewImage: '/images/projects/lorex/balcony-detail.jpg',
  overviewImageAuthenticity: 'illustrative_visual',
  ctaBackdropImage: '/images/corporate/cta-living-backdrop.jpg',
  overviewKicker: 'Project Overview',
  overviewHeading: 'A Perfect Blend of Comfort, Elegance & Modern Living',
  overviewParagraphs: [
    'AVR Lorex is a residential project thoughtfully designed for families seeking comfort, elegance, and modern living. Located in Mogappair Extension near Velammal Vidyalaya (CBSE), the project offers spacious 2, 3 & 4 BHK flats, quality red-brick construction, and spacious, well-planned architectural designs.',
    'With easy approach and access to schools, hospitals, shopping centers, and key city destinations, AVR Lorex delivers the ideal blend of convenience, architectural style, and everyday comfort.',
  ],
  keyFacts: [
    { label: 'Spacious 2, 3 & 4 BHK Flats', sublabel: 'Stilt + 3 Floors', icon: 'layers' },
    { label: 'Near Velammal Vidyalaya (CBSE)', sublabel: 'Mogappair Extension, Chennai', icon: 'pin' },
    { label: 'Easy Approach and Access', sublabel: 'Connected Residential Hub', icon: 'road' },
    { label: 'Spacious, Well-Planned Architectural Designs', sublabel: 'Red-Brick Construction', icon: 'layout' },
  ],
  highlightsKicker: 'Project Highlights',
  highlightsHeading: 'Designed for a Modern & Convenient Lifestyle',
  highlights: [
    { title: 'Spacious 2, 3 & 4 BHK Flats', icon: 'home' },
    { title: 'Red-Brick Construction', icon: 'building' },
    { title: '100% Vastu', icon: 'compass' },
    { title: 'Easy Approach and Access', icon: 'road' },
    { title: 'Modern Contemporary Elevation Design', icon: 'building' },
    { title: 'Spacious, Well-Planned Architectural Designs', icon: 'layout' },
    { title: 'Excellent Natural Ventilation & Daylight', icon: 'wind' },
    { title: 'Individual Piped Gas', icon: 'flame' },
    { title: 'Automatic Lift', icon: 'elevator' },
    { title: 'Covered Car Parking', icon: 'car' },
    { title: 'Biometric Security Entrance', icon: 'fingerprint' },
    { title: 'Video Door Calling System', icon: 'video' },
    { title: 'Smart Door Lock', icon: 'lock' },
    { title: 'Borewell and Sump Water Connection with Automatic Control', icon: 'droplet' },
    { title: 'Rainwater Harvesting System', icon: 'cloudRain' },
    { title: 'Quality Hardware & Sanitaryware', icon: 'sparkles' },
    { title: 'Automatic Timer-Controlled Common Area Lighting', icon: 'lightbulb' },
    { title: 'Clear Property Title & Documentation', icon: 'shield' },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: "Well-Connected to Life's Essentials",
  locationSubtext:
    'Strategically located in Mogappair Extension near Velammal Vidyalaya (CBSE), with easy approach and access to schools, hospitals, shopping, Metro, and bus connectivity.',
  locationCategories: buildMogappairNearbyCategories({
    extraSchools: [
      { name: 'Dawn School', distance: 'Nolambur' },
      { name: 'Narayana Olympiad (CBSE) School', distance: 'Mogappair' },
    ],
    extraColleges: [
      { name: 'Mar Gregorios College', distance: 'Mogappair' },
      { name: 'Thai Moogambigai Dental College and Hospital', distance: 'Maduravoyal' },
    ],
    extraHospitals: [
      { name: 'Sundaram Medical Foundation', distance: 'Anna Nagar' },
      { name: 'ACS Medical College and Hospital', distance: 'Velappanchavadi' },
    ],
    extraItParks: [
      { name: 'AMBIT IT Park', distance: 'Ambattur Industrial Estate' },
    ],
  }),
  connectivitySplit: MOGAPPAIR_CONNECTIVITY_SPLIT,
  gallery: [
    {
      src: '/images/projects/lorex/elevation-day.jpg',
      title: 'AVR Lorex Daylight Elevation',
      caption: 'Stilt + 3 Floors architectural facade — from the official AVR Lorex brochure.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/lorex/elevation-twilight.jpg',
      title: 'AVR Lorex Evening View',
      caption: 'Warm facade lighting and glass balcony design — from the official brochure.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/lorex/elevation-dusk.jpg',
      title: 'AVR Lorex Night Illumination',
      caption: 'Evening architectural perspective of AVR Lorex at Mogappair Extension.',
      authenticity: 'brochure_elevation',
    },
  ],
  floorPlanMeta: {
    available: true,
    planCount: 1,
    previews: [
      {
        id: 'floor-plan',
        label: 'AVR Lorex — Floor Plan',
        previewSrc: '/images/floor-plans-preview/avr-lorex/floor-plan-preview.jpg',
      },
    ],
  },
  ctaHeading: 'AVR Lorex',
  ctaSubtext: 'Schedule a private walkthrough at Mogappair Extension today.',
  seo: {
    title: 'AVR Lorex — Spacious 2, 3 & 4 BHK Flats in Mogappair Extension | AVR HOMES',
    description:
      'Discover AVR Lorex by AVR HOMES in Mogappair Extension, Chennai. Stilt + 3 Floors with spacious 2, 3 & 4 BHK flats, biometric security, piped gas, and well-planned architectural designs.',
    keywords: ['AVR Lorex', 'Mogappair Extension flats', 'Spacious 2 3 4 BHK Chennai', 'AVR HOMES'],
  },
};
