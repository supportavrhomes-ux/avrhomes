import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrAura: ProjectData = {
  slug: 'avr-aura',
  order: 1,
  name: 'AVR Aura',
  displayTop: 'AVR',
  displayBottom: 'Aura',
  propertyType: 'Spacious 3 BHK Flats',
  status: 'Ready to Move',
  location: 'Mogappair, Chennai',
  shortLocation: 'Mogappair, Chennai',
  tagline: 'Exclusive Living. Defined by Privacy and Prestige.',
  heroSubline: 'One Flat Per Floor · Ready to Move · Complete Privacy and Prestige.',
  cardSummary:
    'Ready-to-move east-facing spacious 3 BHK flats in Mogappair on a 40-feet wide road with one flat per floor and semi-interior finishes.',
  brochurePhone: '7397287999',
  brochureFilename: 'AVR_Aura_-_CP_cdbf61c7.pdf',
  brochureDownloadName: 'AVR-Aura-Brochure.pdf',
  heroImage: '/images/projects/aura/hero-elevation.jpg',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/images/projects/aura/elevation-day.jpg',
  overviewImage: '/images/projects/aura/balcony-detail.jpg',
  overviewImageAuthenticity: 'illustrative_visual',
  ctaBackdropImage: '/images/corporate/cta-living-backdrop.jpg',
  overviewKicker: 'Project Overview',
  overviewHeading: 'A Home for Refined Living',
  overviewParagraphs: [
    'AVR Aura is a ready-to-move residential development in Mogappair created for families who value privacy, craftsmanship, and peaceful living. With only one spacious 3 BHK residence on each floor and semi-interior finishes including false ceiling, designer lights, and designer fans, every home offers enduring comfort.',
    'Planned with 100% Vastu-compliant east-facing architectural designs, Parryware bathroom and sanitary fittings, GM electrical switches, automatic borewell and metro-water connection, and a controlled sump-water system, AVR Aura delivers clear property title documentation and easy approach and access in Mogappair, Chennai.',
  ],
  keyFacts: [
    { label: 'Spacious 3 BHK Flats', sublabel: 'Ready to Move · One Residence Per Floor', icon: 'home' },
    { label: 'East-Facing · 100% Vastu', icon: 'compass' },
    { label: 'Easy Approach and Access', icon: 'road' },
    { label: 'Mogappair, Chennai', icon: 'pin' },
  ],
  technicalSpecifications: [
    { label: 'Project Status', value: 'Ready to Move' },
    { label: 'Power Backup', value: 'Inverter provision only (No generator backup)' },
    { label: 'Bathroom & Sanitary Fittings', value: 'Parryware bathroom and sanitary fittings' },
    { label: 'Electrical Switches', value: 'GM electrical switches' },
    { label: 'Interior Finish', value: 'Semi-interior finish with false ceiling and interior works' },
    { label: 'Lighting & Ventilation Fixtures', value: 'Designer lights and designer fans' },
    { label: 'Water Supply', value: 'Automatic borewell and metro-water connection' },
    { label: 'Sump Management', value: 'Controlled sump-water system' },
    { label: 'Orientation & Vastu', value: 'East-facing entrance · 100% Vastu compliant' },
    { label: 'Approach Road', value: '40-Feet Wide Road · Easy Approach and Access' },
    { label: 'Legal & Documentation', value: 'Clear property title and documentation' },
  ],
  highlightsKicker: 'Project Highlights & Specifications',
  highlightsHeading: 'Designed for Comfort, Safety & Lasting Quality',
  highlights: [
    { title: 'Spacious, Well-Planned Architectural Designs', icon: 'layout' },
    { title: '100% Vastu · East-Facing Entrance', icon: 'compass' },
    { title: 'Semi-Interior Finish & False Ceiling Works', icon: 'sparkles' },
    { title: 'Designer Lights & Designer Fans', icon: 'lightbulb' },
    { title: 'Parryware Bathroom & Sanitary Fittings', icon: 'droplet' },
    { title: 'GM Electrical Switches', icon: 'zap' },
    { title: 'Inverter Provision Only (No Generator)', icon: 'check' },
    { title: 'Automatic Borewell & Metro-Water Connection', icon: 'droplet' },
    { title: 'Controlled Sump-Water System & Rainwater Harvesting', icon: 'cloudRain' },
    { title: 'Covered Car Parking & Individual Piped Gas', icon: 'car' },
    { title: 'Biometric Common Entrance, Video Door Calling & Smart Lock', icon: 'fingerprint' },
    { title: 'Clear Property Title & Documentation', icon: 'shield' },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: "Well-Connected to Life's Essentials",
  locationSubtext:
    'A prime Mogappair address with easy approach and access to schools, healthcare, shopping, IT corridors, Metro, and bus hubs.',
  locationCategories: buildMogappairNearbyCategories({
    extraSchools: [
      { name: 'Sri Chaitanya Techno School', distance: 'Nolambur / Mogappair' },
      { name: 'Dawn School', distance: 'Nolambur' },
      { name: 'Maharishi Vidya Mandir (CBSE)', distance: 'Mogappair' },
    ],
    extraColleges: [
      { name: 'Mar Gregorios College', distance: 'Mogappair' },
      { name: 'Thai Moogambigai Dental College and Hospital', distance: 'Maduravoyal' },
    ],
    extraHospitals: [
      { name: 'Sundaram Medical Foundation', distance: 'Anna Nagar' },
      { name: 'Frontier Lifeline Hospital', distance: 'Mogappair' },
    ],
    extraItParks: [
      { name: 'AMBIT IT Park', distance: 'Ambattur Industrial Estate' },
      { name: 'Prince Info Park', distance: 'Ambattur Industrial Estate' },
    ],
  }),
  connectivitySplit: MOGAPPAIR_CONNECTIVITY_SPLIT,
  gallery: [
    {
      src: '/images/projects/aura/elevation-day.jpg',
      title: 'AVR Aura Front Elevation',
      caption: 'Contemporary facade with glass balconies and timber louvers — from the official brochure.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/aura/brochure-elevation.jpg',
      title: 'AVR Aura Architectural Perspective',
      caption: 'East-facing single-residence-per-floor architectural design on a 40-feet wide road.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/aura/balcony-detail.jpg',
      title: 'Balcony Architectural Detail',
      caption: 'Illustrative architectural detail showcasing warm lighting and glass railing concept.',
      authenticity: 'illustrative_visual',
    },
  ],
  floorPlanMeta: {
    available: true,
    planCount: 1,
    previews: [
      {
        id: 'floor-plan',
        label: 'AVR Aura — Floor Plan',
        previewSrc: '/images/floor-plans-preview/avr-aura/floor-plan-preview.jpg',
      },
    ],
  },
  officialVideo: {
    videoId: 'bjjIK46qbv0',
    watchUrl: 'https://www.youtube.com/watch?v=bjjIK46qbv0',
    embedUrl: 'https://www.youtube-nocookie.com/embed/bjjIK46qbv0?rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/bjjIK46qbv0/maxresdefault.jpg',
    title: 'AVR Aura — Official YouTube Presentation',
    originalYoutubeTitle: 'Youtube videos',
    format: 'video',
    publishedDate: '2026-08-06',
    caption:
      'Published on @avrhomeschennai highlighting AVR Aura spacious 3 BHK single-flat-per-floor living in Mogappair, Chennai.',
    sourceLabel: 'Official YouTube Channel (@avrhomeschennai)',
  },
  ctaHeading: 'AVR Aura',
  ctaSubtext:
    'Schedule a private walkthrough of our ready-to-move spacious 3 BHK flats in Mogappair, Chennai.',
  seo: {
    title: 'AVR Aura — Ready-to-Move Spacious 3 BHK Flats in Mogappair, Chennai | AVR HOMES',
    description:
      'Explore AVR Aura by AVR HOMES in Mogappair, Chennai. Ready-to-move east-facing spacious 3 BHK flats with Parryware fittings, GM switches, semi-interior finish, and clear property title.',
    keywords: [
      'AVR Aura',
      'Ready to move 3 BHK flats Mogappair',
      'AVR HOMES Chennai',
      'one flat per floor Mogappair',
    ],
  },
};
