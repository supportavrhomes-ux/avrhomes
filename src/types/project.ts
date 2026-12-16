export type ProjectSlug =
  | 'avr-aura'
  | 'avr-lorex'
  | 'avr-luxe'
  | 'avr-vista'
  | 'avr-grand'
  | 'avr-pansy'
  | 'avr-malar-enclave'
  | 'avr-duplex-villa'
  | 'avr-paradise'
  | 'avr-enclave';

export type AvailabilityStatus = 'ONGOING' | 'READY TO MOVE' | 'UPCOMING';

export interface ApartmentConfiguration {
  units: string;
  builtUpArea: string;
  bedrooms: string;
  entranceFacing: string;
  balconies: number;
  toilets: number;
  interiorImage?: string;
  interiorTitle?: string;
}

export interface TechnicalSpecification {
  label: string;
  value: string;
}

export type MediaAuthenticity =
  | 'actual_photograph'
  | 'brochure_elevation'
  | 'brochure_interior_render'
  | 'illustrative_visual';

export interface ProjectKeyFact {
  label: string;
  sublabel?: string;
  icon:
    | 'building'
    | 'layers'
    | 'compass'
    | 'road'
    | 'users'
    | 'key'
    | 'ruler'
    | 'home'
    | 'pin'
    | 'layout';
}

export interface ProjectHighlight {
  title: string;
  description?: string;
  icon:
    | 'building'
    | 'layout'
    | 'wind'
    | 'flame'
    | 'zap'
    | 'elevator'
    | 'sun'
    | 'car'
    | 'fingerprint'
    | 'video'
    | 'lock'
    | 'droplet'
    | 'cloudRain'
    | 'lightbulb'
    | 'road'
    | 'sparkles'
    | 'shield'
    | 'users'
    | 'home'
    | 'diamond'
    | 'compass'
    | 'check';
}

export interface LocationItem {
  name: string;
  distance?: string;
}

export interface LocationCategory {
  id: string;
  title: string;
  travelTime?: string;
  icon:
    | 'school'
    | 'college'
    | 'hospital'
    | 'shopping'
    | 'itPark'
    | 'metro'
    | 'bus'
    | 'connectivity'
    | 'supermarket';
  items: LocationItem[];
}

export interface ConnectivityBadge {
  time: string;
  place: string;
  icon: 'bus' | 'metro' | 'hospital' | 'school' | 'shopping' | 'itPark';
}

export interface ConnectivitySplit {
  metroTitle?: string;
  busTitle?: string;
  metro: LocationItem[];
  bus: LocationItem[];
}

export interface GalleryImage {
  src: string;
  title: string;
  caption?: string;
  authenticity: MediaAuthenticity;
}

export interface FloorPlanPreviewItem {
  id: string;
  label: string;
  previewSrc: string;
}

export interface FloorPlanMeta {
  available: boolean;
  planCount: number;
  groupTitle?: string;
  confirmedLabels?: string[];
  previews?: FloorPlanPreviewItem[];
}

export interface ProjectOfficialVideo {
  videoId: string;
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  title: string;
  originalYoutubeTitle: string;
  format: 'video' | 'short';
  publishedDate: string;
  caption: string;
  sourceLabel: string;
}

export interface ProjectData {
  slug: ProjectSlug;
  order: number;
  name: string;
  displayTop: string;
  displayBottom: string;
  propertyType: string;
  status?: string;
  location: string;
  shortLocation: string;
  tagline: string;
  heroSubline?: string;
  cardSummary: string;
  brochurePhone?: string;
  brochureFilename: string;
  brochureDownloadName: string;
  brochureAvailable?: boolean;
  heroImage: string;
  heroImageAuthenticity: MediaAuthenticity;
  cardImage: string;
  overviewImage: string;
  overviewImageAuthenticity: MediaAuthenticity;
  ctaBackdropImage: string;
  ctaBackdropFit?: 'cover' | 'contain';
  ctaBackdropObjectPositionClass?: string;
  ctaBackdropAlt?: string;
  overviewKicker: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  keyFacts: ProjectKeyFact[];
  apartmentConfigurations?: ApartmentConfiguration[];
  technicalSpecifications?: TechnicalSpecification[];
  highlightsKicker: string;
  highlightsHeading: string;
  highlights: ProjectHighlight[];
  locationLayout: 'dark-icons-with-drawer' | 'light-columns' | 'dark-detailed-grid';
  locationKicker: string;
  locationHeading: string;
  locationSubtext: string;
  locationOverviewRibbon?: string;
  locationCategories: LocationCategory[];
  connectivitySplit?: ConnectivitySplit;
  connectivityStrip?: ConnectivityBadge[];
  gallery: GalleryImage[];
  floorPlanMeta?: FloorPlanMeta;
  officialVideo?: ProjectOfficialVideo;
  ctaHeading: string;
  ctaSubtext: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  brochureDiscrepancyNote?: string;
}
