export type LocationCategoryId =
  | 'schools'
  | 'hospitals'
  | 'shopping_malls'
  | 'supermarkets'
  | 'metro_stations'
  | 'bus_terminals'
  | 'it_parks'
  | 'restaurants'
  | 'banks';

export interface ExplorerCategoryDefinition {
  id: LocationCategoryId;
  label: string;
  shortLabel: string;
  queryPhrase: string;
  includedType?: string;
}

export type EntranceVerificationStatus = 'verified' | 'pending_verification';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface ProjectMarkerInfo {
  title: string;
  subtitle: string;
  badgeText: string;
}

export type FallbackAmenityCategoryId =
  | 'hospitals'
  | 'it_parks'
  | 'schools'
  | 'colleges'
  | 'shopping'
  | 'transport';

export interface VerifiedFallbackAmenity {
  id: string;
  name: string;
  categoryId: FallbackAmenityCategoryId;
  categoryLabel: string;
  address: string;
  location: LatLngPoint;
  coordinatePrecision: 'osm_verified' | 'street_area_verified';
  listingStatus: 'Operational';
  brochureMentioned?: boolean;
  note?: string;
}

export interface VerifiedFallbackDataset {
  localityReferenceCenter: LatLngPoint;
  localityReferenceLabel: string;
  defaultCategory: FallbackAmenityCategoryId;
  amenities: VerifiedFallbackAmenity[];
}

export interface ProjectLocationConfig {
  projectSlug: string;
  projectName: string;
  propertyType: string;
  /**
   * 'verified' ONLY when exact building entrance coordinates or a confirmed
   * Google Maps Place ID have been supplied and verified by AVR HOMES.
   * 'pending_verification' prevents displaying a falsely precise entrance pin.
   */
  entranceLocationStatus: EntranceVerificationStatus;
  verifiedEntranceCoordinates: LatLngPoint | null;
  verifiedPlaceId: string | null;
  /**
   * Exact street/plot address only when verified from official records.
   * Null when only the brochure locality is confirmed.
   */
  verifiedAddress: string | null;
  /** Exact locality stated in the project's official brochure */
  brochureLocality: string;
  /** Road width / approach note when explicitly stated in the project's brochure */
  brochureRoadNote?: string;
  /** Query used against Google Places API (New) to check for an exact published listing */
  projectSearchQuery: string;
  /** Brochure-derived locality query resolved dynamically via Google Places API (New) */
  localitySearchQuery: string;
  /** Region bias code (India) */
  regionCode: 'IN';
  /** Default live Places category loaded first for this project */
  defaultCategory: LocationCategoryId;
  /** Project-specific marker label metadata */
  markerInfo: ProjectMarkerInfo;
  /** Discrepancy / verification note surfaced transparently in UI */
  verificationNote: string;
  /**
   * Optional independently verified static amenity dataset rendered via Leaflet/OpenStreetMap
   * ONLY when Google Maps API credentials are not configured. Never presented as live Google Places results.
   */
  fallbackDataset?: VerifiedFallbackDataset;
}

export interface PlaceAttributionItem {
  provider: string;
  providerURI: string | null;
}

export interface DiscoveredLandmark {
  id: string;
  name: string;
  categoryId: LocationCategoryId;
  categoryLabel: string;
  primaryTypeLabel: string | null;
  address: string | null;
  location: LatLngPoint;
  rating: number | null;
  userRatingCount: number | null;
  attributions: PlaceAttributionItem[];
}

export type ResolvedReferenceSource =
  | 'verified_entrance'
  | 'google_project_listing_unverified'
  | 'brochure_locality_area';

export interface ResolvedProjectReference {
  source: ResolvedReferenceSource;
  isExactEntranceVerified: boolean;
  center: LatLngPoint;
  viewport?: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  placeId: string | null;
  displayLabel: string;
  formattedAddress: string;
}
