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
    'Ready-to-move 1,300 sq. ft. east-facing spacious 3 BHK flats in Jaswanth Nagar, Mogappair — 3 floors, only 6 apartments.',
  brochurePhone: '7397287999',
  brochureFilename: 'AVR_Grand_-_02_V2_c1136421.pdf',
  brochureDownloadName: 'AVR-Grand-Brochure.pdf',
  heroImage: '/images/projects/grand/elevation-night.jpg',
  heroImageAuthenticity: 'brochure_elevation',
  cardImage: '/images/projects/grand/elevation-night.jpg',
  overviewImage: '/images/projects/grand/elevation-sunset.jpg',
  overviewImageAuthenticity: 'brochure_elevation',
  ctaBackdropImage: '/images/corporate/cta-living-backdrop.jpg',
  overviewKicker: 'Project Overview',
  overviewHeading: 'A Ready-to-Move Residential Project',
  overviewParagraphs: [
    'AVR GRAND offers ready-to-move spacious 3 BHK apartments in Jaswanth Nagar, Mogappair designed for modern family living.',
    'Thoughtfully crafted across 3 floors with only 6 exclusive 1,300 sq. ft. east-facing apartments, AVR Grand delivers the ideal balance of privacy, spacious, well-planned architectural designs, quality construction, and easy approach and access.',
  ],
  keyFacts: [
    { label: 'Spacious 3 BHK Flats (1,300 sq. ft.)', sublabel: 'Well-Planned Architectural Design', icon: 'ruler' },
    { label: '3 Floors · Only 6 Apartments', sublabel: 'Low-Density Community', icon: 'layers' },
    { label: 'Ready to Move', sublabel: 'East-Facing Entrance', icon: 'key' },
    { label: 'Jaswanth Nagar', sublabel: 'Mogappair, Chennai', icon: 'pin' },
  ],
  highlightsKicker: 'Project Highlights',
  highlightsHeading: 'Thoughtfully Designed for Modern Families',
  highlights: [
    { title: 'Spacious 3 BHK Flats (1,300 sq. ft.)', icon: 'home' },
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
  locationHeading: 'Close to Key Destinations',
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
      src: '/images/projects/grand/photo-living-room.jpg',
      title: 'Living Room',
      caption: 'Actual finished apartment photograph from AVR Grand showing vitrified flooring and balcony sliding door.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/images/projects/grand/photo-kitchen.jpg',
      title: 'Kitchen',
      caption: 'Actual finished kitchen photograph featuring granite counter and patterned ceramic wall dado.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/images/projects/grand/photo-bedroom-1.jpg',
      title: 'Bedroom 1',
      caption: 'Actual finished bedroom photograph with grilled window for cross ventilation and natural light.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/images/projects/grand/photo-bedroom-2.jpg',
      title: 'Bedroom 2',
      caption: 'Actual finished bedroom photograph showing designer flush door and overhead loft storage.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/images/projects/grand/photo-bedroom-3.jpg',
      title: 'Bedroom 3',
      caption: 'Actual finished corner bedroom photograph with dual tall windows for abundant daylight.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/images/projects/grand/photo-bathroom.jpg',
      title: 'Western & Indian Bathroom',
      caption: 'Actual finished bathroom photograph with designer wall tiling and modern sanitaryware.',
      authenticity: 'actual_photograph',
    },
    {
      src: '/images/projects/grand/elevation-dusk.jpg',
      title: 'AVR Grand Night Elevation',
      caption: 'Architectural facade lighting render — from the official AVR Grand brochure.',
      authenticity: 'brochure_elevation',
    },
    {
      src: '/images/projects/grand/concept-dining.jpg',
      title: 'Living & Dining Interior Concept',
      caption: 'Illustrative interior furnishing visual from the AVR Grand brochure (not an actual site photograph).',
      authenticity: 'illustrative_visual',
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
  officialVideo: {
    videoId: 'wjvaz8R6L7I',
    watchUrl: 'https://www.youtube.com/shorts/wjvaz8R6L7I',
    embedUrl: 'https://www.youtube-nocookie.com/embed/wjvaz8R6L7I?rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/wjvaz8R6L7I/hqdefault.jpg',
    title: 'AVR Grand — Ready-to-Move Spacious 3 BHK (1,300 sq. ft.) Showcase',
    originalYoutubeTitle: 'Find Your Dream Home in Mogappair West | 2 & 3 BHK Flats | AVR Homes',
    format: 'short',
    publishedDate: '2026-04-28',
    caption:
      'Official AVR HOMES YouTube Short showcasing AVR Grand ready-to-move 1,300 sq. ft. 3 BHK apartments in Jaswanth Nagar, Mogappair.',
    sourceLabel: 'Official YouTube Channel (@avrhomeschennai)',
  },
  ctaHeading: 'AVR Grand',
  ctaSubtext:
    'Book your site visit today to inspect our ready-to-move 1,300 sq. ft. spacious 3 BHK homes in Mogappair.',
  seo: {
    title: 'AVR Grand — Ready-to-Move Spacious 3 BHK (1,300 sq. ft.) Flats in Mogappair | AVR HOMES',
    description:
      'Explore AVR Grand by AVR HOMES in Jaswanth Nagar, Mogappair, Chennai. Ready-to-move 1,300 sq. ft. east-facing spacious 3 BHK apartments across 3 floors with only 6 residences.',
    keywords: ['AVR Grand', '1300 sqft 3BHK Mogappair', 'Ready to move flats Mogappair', 'AVR HOMES'],
  },
};
