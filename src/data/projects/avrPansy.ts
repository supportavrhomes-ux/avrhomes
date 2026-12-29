import type { ProjectData } from '../../types/project';
import {
  buildMogappairNearbyCategories,
  MOGAPPAIR_CONNECTIVITY_SPLIT,
} from './nearbyAmenities';

export const avrPansy: ProjectData = {
  slug: 'avr-pansy',
  order: 6,
  name: 'AVR Pansy',
  displayTop: 'AVR',
  displayBottom: 'Pansy',
  propertyType: 'Spacious 3 BHK Flats',
  status: 'Ready to Move',
  location: 'Mogappair West, Nolambur, Vignesh Nagar, Chennai',
  shortLocation: 'Mogappair, Chennai',
  tagline: 'Where Elegance Meets Comfort',
  heroSubline: 'A Perfect Address for a Better Lifestyle in Mogappair.',
  cardSummary:
    'Thoughtfully crafted spacious 3 BHK flats on a 30-feet road in Mogappair with biometric entrance and modern interior designs.',
  brochurePhone: '7397287999',
  brochureFilename: 'Pansy_broucher_cp_121f657e.pdf',
  brochureDownloadName: 'AVR-Pansy-Brochure.pdf',
  heroImage: '/assets/aistudio/image_b2717120.png',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/assets/aistudio/image_b2717120.png',
  overviewImage: '/images/projects/pansy/elevation-day.jpg',
  overviewImageAuthenticity: 'brochure_elevation',
  ctaBackdropImage: '/assets/aistudio/image_b2717120.png',
  ctaBackdropAlt: 'AVR Pansy architectural elevation — AVR HOMES',
  overviewKicker: 'Project Overview',
  overviewHeading: 'A Home for Modern Families',
  overviewParagraphs: [
    'AVR Pansy is a thoughtfully crafted residential project designed for families who seek comfort, elegance, and modern urban living.',
    'Located in the well-established neighbourhood of Mogappair, AVR Pansy combines quality construction with spacious, well-planned architectural designs for a refined lifestyle experience.',
  ],
  keyFacts: [
    { label: 'Spacious 3 BHK Flats', sublabel: 'Refined Urban Living', icon: 'home' },
    { label: 'Easy Approach and Access', icon: 'road' },
    { label: 'Nolambur, Vignesh Nagar', sublabel: 'Mogappair, Chennai', icon: 'pin' },
    { label: 'Biometric & Video Security', sublabel: 'Lift Backup & Covered Parking', icon: 'key' },
  ],
  highlightsKicker: 'Project Highlights',
  highlightsHeading: 'Designed for a Comfortable & Secure Lifestyle',
  highlights: [
    { title: 'Contemporary Elevation Design', icon: 'building' },
    { title: '100% Vastu', icon: 'compass' },
    { title: 'Spacious, Well-Planned Architectural Designs', icon: 'layout' },
    { title: 'Excellent Natural Ventilation & Lighting', icon: 'wind' },
    { title: 'Automatic Lift Facility', icon: 'elevator' },
    { title: 'Covered Car Parking', icon: 'car' },
    { title: 'Biometric Security Common Entrance', icon: 'fingerprint' },
    { title: 'Video Door Calling', icon: 'video' },
    { title: 'Power Backup for Lift', icon: 'zap' },
    { title: 'Borewell & Metro Water Connection', icon: 'droplet' },
    { title: 'Rainwater Harvesting System', icon: 'cloudRain' },
    { title: '30-Feet Approach Road', icon: 'road' },
    { title: 'Individual Piped Gas', icon: 'flame' },
    { title: 'Common Light Automatic Controller', icon: 'lightbulb' },
  ],
  locationLayout: 'dark-icons-with-drawer',
  locationKicker: 'Easy Approach and Access',
  locationHeading: 'Close to Key Destinations from Nolambur',
  locationSubtext:
    'Everything your family needs — perfectly connected in Vignesh Nagar, Nolambur, Mogappair, Chennai.',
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
      src: '/images/projects/pansy/interior-living.jpg',
      title: 'Living & Dining Area',
      caption: 'A glimpse of refined living — interior visual from the official AVR Pansy brochure.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/pansy/interior-kitchen.jpg',
      title: 'Contemporary Modular Kitchen',
      caption: 'Warm wood and marble-finish kitchen interior concept from the AVR Pansy brochure.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/pansy/interior-master-bedroom.jpg',
      title: 'Master Bedroom Suite',
      caption: 'Spacious bedroom with study corner and natural daylight — brochure interior visual.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/pansy/interior-bedroom-2.jpg',
      title: 'Bedroom 2',
      caption: 'Modern slatted accent wall and wardrobe concept from the AVR Pansy brochure.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/pansy/interior-bedroom-3.jpg',
      title: 'Bedroom 3',
      caption: 'Warm family bedroom interior visual from the official AVR Pansy brochure.',
      authenticity: 'brochure_interior_render',
    },
    {
      src: '/images/projects/pansy/elevation-day.jpg',
      title: 'AVR Pansy Daylight Elevation',
      caption: 'Architectural exterior elevation featuring stone cladding and timber louvers.',
      authenticity: 'brochure_elevation',
    },
  ],
  floorPlanMeta: {
    available: true,
    planCount: 1,
    previews: [
      {
        id: 'floor-plan',
        label: 'AVR Pansy — Floor Plan',
        previewSrc: '/images/floor-plans-preview/avr-pansy/floor-plan-preview.jpg',
      },
    ],
  },
  ctaHeading: 'AVR Pansy',
  ctaSubtext: 'Get in touch to know more about AVR Pansy, architectural designs, and site visits.',
  seo: {
    title: 'AVR Pansy | 3 BHK Flats in Nolambur, Mogappair',
    description:
      'AVR Pansy offers ready-to-move 3 BHK flats in Vignesh Nagar, Nolambur, Mogappair West on a 30-ft road with piped gas & covered car parking.',
    keywords: ['AVR Pansy', '3 BHK flats Nolambur Mogappair', 'Vignesh Nagar apartments', 'AVR HOMES Chennai'],
  },
};
