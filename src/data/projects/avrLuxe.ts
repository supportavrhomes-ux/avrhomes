import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrLuxe: ProjectData = {
  slug: 'avr-luxe',
  order: 3,
  name: 'AVR Luxe',
  displayTop: 'AVR',
  displayBottom: 'Luxe',
  propertyType: 'Spacious 2 & 3 BHK Flats',
  status: 'Ready to Move',
  location: 'Mogappair – Eri Scheme, Chennai',
  shortLocation: 'Mogappair, Chennai',
  tagline: 'Where Elegance Meets Everyday.',
  heroSubline: 'East-Facing Entrance · Spacious 2 & 3 BHK Flats in Mogappair – Eri Scheme.',
  cardSummary:
    'East-facing spacious 2 & 3 BHK flats in Mogappair – Eri Scheme on a 30-feet wide road with biometric security and well-planned architectural designs.',
  brochurePhone: '7397287999',
  brochureFilename: 'Avr_Luxe_cp_pdf_fe8f69aa.pdf',
  brochureDownloadName: 'AVR-Luxe-Brochure.pdf',
  heroImage: '/images/projects/luxe/elevation-evening.jpg',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/images/projects/luxe/elevation-day.jpg',
  overviewImage: '/images/projects/luxe/balcony-detail.jpg',
  overviewImageAuthenticity: 'illustrative_visual',
  ctaBackdropImage: '/images/corporate/cta-living-backdrop.jpg',
  overviewKicker: 'Project Overview',
  overviewHeading: 'Thoughtfully Designed Homes for Modern Families',
  overviewParagraphs: [
    'AVR Luxe is a residential project thoughtfully designed for families seeking comfort, elegance, and modern living. Located in Mogappair – Eri Scheme, Chennai, the project offers east-facing spacious 2 & 3 BHK flats, dependable construction quality, and spacious, well-planned architectural designs.',
    'With easy approach and access to schools, hospitals, shopping centers, and key city destinations, AVR Luxe delivers the ideal blend of convenience, style, and everyday comfort.',
  ],
  keyFacts: [
    { label: 'Spacious 2 & 3 BHK Flats', sublabel: 'East-Facing Entrance', icon: 'home' },
    { label: 'Easy Approach and Access', icon: 'road' },
    { label: 'Mogappair – Eri Scheme', sublabel: 'Chennai', icon: 'pin' },
    { label: 'Spacious, Well-Planned Architectural Designs', sublabel: 'Ventilation & Daylight', icon: 'layout' },
  ],
  technicalSpecifications: [
    { label: 'Configuration', value: 'Spacious 2 & 3 BHK Flats' },
    { label: 'Main Entrance', value: 'East-Facing Entrance' },
    { label: 'Vastu', value: '100% Vastu' },
    { label: 'Location', value: 'Mogappair – Eri Scheme, Chennai' },
    { label: 'Approach Road', value: '30-Feet Wide Road · Easy Approach and Access' },
    { label: 'Water Supply', value: 'Borewell and metro-water connection with rainwater harvesting' },
    { label: 'Vertical Access & Parking', value: 'Automatic lift with power backup & covered car parking' },
    { label: 'Security & Smart Access', value: 'Biometric security entrance & video door calling' },
    { label: 'Documentation', value: 'Clear property title and documentation' },
  ],
  highlightsKicker: 'Project Highlights',
  highlightsHeading: 'A Complete Lifestyle of Comfort & Convenience',
  highlights: [
    { title: 'Spacious 2 & 3 BHK Flats', icon: 'home' },
    { title: 'East-Facing Entrance', icon: 'compass' },
    { title: '100% Vastu', icon: 'compass' },
    { title: 'Spacious, Well-Planned Architectural Designs', icon: 'layout' },
    { title: 'Excellent Natural Ventilation & Daylight', icon: 'wind' },
    { title: 'Individual Flat Piped Gas System', icon: 'flame' },
    { title: 'Automatic Lift with Power Backup', icon: 'elevator' },
    { title: 'Covered Car Parking', icon: 'car' },
    { title: 'Biometric Security Entrance', icon: 'fingerprint' },
    { title: 'Video Door Calling System', icon: 'video' },
    { title: 'Borewell & Metro-Water Connection', icon: 'droplet' },
    { title: 'Rainwater Harvesting System', icon: 'cloudRain' },
    { title: 'Quality Bath Fittings, Tiles & Paint Finishes', icon: 'sparkles' },
    { title: 'Automatic Timer-Controlled Common Area Lighting', icon: 'lightbulb' },
    { title: 'Clear Property Title & Documentation', icon: 'shield' },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: "Well-Connected to Life's Essentials",
  locationSubtext:
    'Live in the heart of convenience in Mogappair – Eri Scheme, Chennai, with easy approach and access to schools, hospitals, shopping, Metro, and bus hubs.',
  locationCategories: buildMogappairNearbyCategories({
    extraSchools: [
      { name: 'Narayana Olympiad (CBSE) School', distance: 'Mogappair' },
      { name: 'MGR Adarsh Senior Secondary School', distance: 'Mogappair' },
    ],
    extraColleges: [
      { name: 'Mar Gregorios College', distance: 'Mogappair' },
      { name: 'Thai Moogambigai Dental College and Hospital', distance: 'Maduravoyal' },
    ],
    extraHospitals: [
      { name: 'Frontier Lifeline Hospital', distance: 'Mogappair' },
      { name: 'Medway Hospitals', distance: 'Mogappair' },
    ],
    extraItParks: [
      { name: 'AMBIT IT Park', distance: 'Ambattur Industrial Estate' },
    ],
  }),
  connectivitySplit: MOGAPPAIR_CONNECTIVITY_SPLIT,
  gallery: [
    {
      src: '/images/projects/luxe/elevation-day.jpg',
      title: 'AVR Luxe Daylight Facade',
      caption: 'Terracotta facade accent and contemporary white elevation — from the official brochure.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/luxe/elevation-evening.jpg',
      title: 'AVR Luxe Evening Facade',
      caption: 'Illuminated architectural view of AVR Luxe at Mogappair – Eri Scheme.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/luxe/balcony-detail.jpg',
      title: 'Balcony Architectural Detail',
      caption: 'Illustrative architectural detail showcasing warm ceiling soffit and railing aesthetic.',
      authenticity: 'illustrative_visual',
    },
  ],
  floorPlanMeta: {
    available: true,
    planCount: 1,
    previews: [
      {
        id: 'floor-plan',
        label: 'AVR Luxe — Floor Plan',
        previewSrc: '/images/floor-plans-preview/avr-luxe/floor-plan-preview.jpg',
      },
    ],
  },
  ctaHeading: 'AVR Luxe',
  ctaSubtext: 'Take the next step towards a refined lifestyle in Mogappair – Eri Scheme.',
  seo: {
    title: 'AVR Luxe — Spacious 2 & 3 BHK Flats in Mogappair Eri Scheme, Chennai | AVR HOMES',
    description:
      'Explore AVR Luxe by AVR HOMES in Mogappair – Eri Scheme, Chennai. East-facing spacious 2 & 3 BHK flats on a 30-feet wide road with biometric security and well-planned architectural designs.',
    keywords: [
      'AVR Luxe',
      '2 and 3 BHK flats Mogappair Eri Scheme',
      'East facing flats Mogappair',
      'AVR HOMES Chennai',
    ],
  },
};
