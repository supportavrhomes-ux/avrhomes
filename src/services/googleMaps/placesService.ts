import { EXPLORER_CATEGORY_MAP } from '../../data/projects/locations';
import type {
  DiscoveredLandmark,
  LocationCategoryId,
  PlaceAttributionItem,
  ProjectLocationConfig,
  ResolvedProjectReference,
} from '../../types/locationExplorer';

export const GMP_INTERNAL_ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

const referenceCache: Record<string, ResolvedProjectReference> = {};
const categoryResultsCache: Record<string, DiscoveredLandmark[]> = {};

export class PlacesServiceError extends Error {
  readonly kind: 'quota' | 'permission' | 'network' | 'unavailable';

  constructor(
    message: string,
    kind: 'quota' | 'permission' | 'network' | 'unavailable' = 'unavailable',
  ) {
    super(message);
    this.name = 'PlacesServiceError';
    this.kind = kind;
  }
}

export function isQuotaOrRateLimitError(err: unknown): boolean {
  const text = String(
    err instanceof Error ? `${err.name} ${err.message}` : err ?? '',
  ).toLowerCase();
  return (
    text.includes('resource_exhausted') ||
    text.includes('over_query_limit') ||
    text.includes('overquotamaperror') ||
    text.includes('quotaexceeded') ||
    text.includes('quota exceeded') ||
    text.includes('429')
  );
}

function isPermissionOrBillingError(err: unknown): boolean {
  const text = String(
    err instanceof Error ? `${err.name} ${err.message}` : err ?? '',
  ).toLowerCase();
  return (
    text.includes('permission_denied') ||
    text.includes('referer') ||
    text.includes('referrer') ||
    text.includes('api_key') ||
    text.includes('not activated') ||
    text.includes('billing') ||
    text.includes('403')
  );
}

function notifyQuotaExceeded(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
}

function handlePlacesError(err: unknown, fallbackMessage: string): never {
  if (isQuotaOrRateLimitError(err)) {
    notifyQuotaExceeded();
    throw new PlacesServiceError(
      'Live Google Places lookup temporarily reached its usage limit. Brochure reference landmarks remain available below.',
      'quota',
    );
  }
  if (isPermissionOrBillingError(err)) {
    throw new PlacesServiceError(
      'Google Places API (New) is currently restricted or awaiting activation for this domain. Brochure reference landmarks remain available below.',
      'permission',
    );
  }
  throw new PlacesServiceError(fallbackMessage, 'unavailable');
}

function toLatLngLiteral(
  loc: google.maps.LatLng | google.maps.LatLngLiteral | null | undefined,
): { lat: number; lng: number } | null {
  if (!loc) return null;
  if (typeof (loc as google.maps.LatLng).lat === 'function') {
    const ll = loc as google.maps.LatLng;
    return { lat: ll.lat(), lng: ll.lng() };
  }
  const lit = loc as google.maps.LatLngLiteral;
  if (typeof lit.lat === 'number' && typeof lit.lng === 'number') {
    return { lat: lit.lat, lng: lit.lng };
  }
  return null;
}

function toViewportLiteral(
  viewport: google.maps.LatLngBounds | google.maps.LatLngBoundsLiteral | null | undefined,
): ResolvedProjectReference['viewport'] | undefined {
  if (!viewport) return undefined;
  if (typeof (viewport as google.maps.LatLngBounds).toJSON === 'function') {
    const json = (viewport as google.maps.LatLngBounds).toJSON();
    return {
      north: json.north,
      south: json.south,
      east: json.east,
      west: json.west,
    };
  }
  const lit = viewport as google.maps.LatLngBoundsLiteral;
  if (
    typeof lit.north === 'number' &&
    typeof lit.south === 'number' &&
    typeof lit.east === 'number' &&
    typeof lit.west === 'number'
  ) {
    return {
      north: lit.north,
      south: lit.south,
      east: lit.east,
      west: lit.west,
    };
  }
  return undefined;
}

function extractAttributions(place: google.maps.places.Place): PlaceAttributionItem[] {
  const raw = (place as unknown as { attributions?: Array<{ provider?: string; providerURI?: string }> })
    .attributions;
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is { provider: string; providerURI?: string } =>
      Boolean(item && typeof item.provider === 'string' && item.provider.trim()),
    )
    .map((item) => ({
      provider: item.provider.trim(),
      providerURI:
        typeof item.providerURI === 'string' && item.providerURI.trim()
          ? item.providerURI.trim()
          : null,
    }));
}

/**
 * Ensures a text search match for an unverified project listing actually matches
 * the specific AVR HOMES project name rather than a generic neighbourhood or street.
 */
function matchesSpecificProjectName(displayName: string, projectName: string): boolean {
  const normalizedDisplay = displayName.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const normalizedProject = projectName.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');

  if (!normalizedDisplay.includes('avr')) {
    return false;
  }

  const distinctiveTokens = normalizedProject
    .split(/\s+/)
    .filter((token) => token.length > 2 && token !== 'avr' && token !== 'homes');

  return (
    distinctiveTokens.length > 0 &&
    distinctiveTokens.every((token) => normalizedDisplay.includes(token))
  );
}

/**
 * Resolves the map reference for a project using official Google Places API (New):
 * 1. Verified Place ID / verified entrance coordinates when present in config.
 * 2. Live Google Places search for an exact matching project listing (marked unverified).
 * 3. Live Google Places search for the brochure-verified locality area.
 */
export async function resolveProjectReference(
  placesLib: google.maps.PlacesLibrary,
  config: ProjectLocationConfig,
): Promise<ResolvedProjectReference> {
  const cached = referenceCache[config.projectSlug];
  if (cached) {
    return cached;
  }

  try {
    // Path 1A: Verified Google Maps Place ID supplied in project config
    if (config.entranceLocationStatus === 'verified' && config.verifiedPlaceId) {
      const place = new placesLib.Place({
        id: config.verifiedPlaceId,
        requestedLanguage: 'en',
      });
      await place.fetchFields({
        fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
      });
      const center = toLatLngLiteral(place.location);
      if (center) {
        const resolved: ResolvedProjectReference = {
          source: 'verified_entrance',
          isExactEntranceVerified: true,
          center,
          viewport: toViewportLiteral(place.viewport),
          placeId: config.verifiedPlaceId,
          displayLabel: config.markerInfo.title,
          formattedAddress:
            config.verifiedAddress ?? place.formattedAddress ?? config.brochureLocality,
        };
        referenceCache[config.projectSlug] = resolved;
        return resolved;
      }
    }

    // Path 1B: Verified entrance coordinates supplied in project config
    if (config.entranceLocationStatus === 'verified' && config.verifiedEntranceCoordinates) {
      const resolved: ResolvedProjectReference = {
        source: 'verified_entrance',
        isExactEntranceVerified: true,
        center: config.verifiedEntranceCoordinates,
        placeId: config.verifiedPlaceId,
        displayLabel: config.markerInfo.title,
        formattedAddress: config.verifiedAddress ?? config.brochureLocality,
      };
      referenceCache[config.projectSlug] = resolved;
      return resolved;
    }

    // Path 2: Check whether Google Places (New) has a specific listing matching the exact project name
    const projectLookupRequest: google.maps.places.SearchByTextRequest & {
      internalUsageAttributionIds?: string[];
    } = {
      textQuery: config.projectSearchQuery,
      fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport'],
      region: config.regionCode,
      language: 'en',
      maxResultCount: 1,
      internalUsageAttributionIds: GMP_INTERNAL_ATTRIBUTION_IDS,
    };

    const projectLookup = await placesLib.Place.searchByText(projectLookupRequest);
    const candidate = projectLookup.places?.[0];
    const candidateLoc = candidate ? toLatLngLiteral(candidate.location) : null;
    const candidateName = candidate?.displayName ?? '';

    if (
      candidate &&
      candidateLoc &&
      candidateName &&
      matchesSpecificProjectName(candidateName, config.projectName)
    ) {
      const resolved: ResolvedProjectReference = {
        source: 'google_project_listing_unverified',
        isExactEntranceVerified: false,
        center: candidateLoc,
        viewport: toViewportLiteral(candidate.viewport),
        placeId: candidate.id ?? null,
        displayLabel: `${config.projectName} · Unverified Listing Reference`,
        formattedAddress: candidate.formattedAddress ?? config.brochureLocality,
      };
      referenceCache[config.projectSlug] = resolved;
      return resolved;
    }

    // Path 3: Resolve the brochure-verified locality area via Google Places API (New)
    const localityLookupRequest: google.maps.places.SearchByTextRequest & {
      internalUsageAttributionIds?: string[];
    } = {
      textQuery: config.localitySearchQuery,
      fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport'],
      region: config.regionCode,
      language: 'en',
      maxResultCount: 1,
      internalUsageAttributionIds: GMP_INTERNAL_ATTRIBUTION_IDS,
    };

    const localityLookup = await placesLib.Place.searchByText(localityLookupRequest);
    const localityPlace = localityLookup.places?.[0];
    const localityLoc = localityPlace ? toLatLngLiteral(localityPlace.location) : null;

    if (!localityPlace || !localityLoc) {
      throw new PlacesServiceError(
        `Unable to resolve the ${config.brochureLocality} neighbourhood on Google Maps right now.`,
        'unavailable',
      );
    }

    const resolved: ResolvedProjectReference = {
      source: 'brochure_locality_area',
      isExactEntranceVerified: false,
      center: localityLoc,
      viewport: toViewportLiteral(localityPlace.viewport),
      placeId: localityPlace.id ?? null,
      displayLabel: `${config.brochureLocality} (Locality Area)`,
      formattedAddress: localityPlace.formattedAddress ?? config.brochureLocality,
    };

    referenceCache[config.projectSlug] = resolved;
    return resolved;
  } catch (err) {
    if (err instanceof PlacesServiceError) {
      throw err;
    }
    handlePlacesError(
      err,
      `Could not load the map reference for ${config.brochureLocality}. Please try again shortly.`,
    );
  }
}

/**
 * Discovers real nearby landmarks for a project and category using Place.searchByText().
 * Uses a minimal field mask and session-only in-memory caching to avoid duplicate API requests.
 */
export async function searchNearbyCategory(
  placesLib: google.maps.PlacesLibrary,
  config: ProjectLocationConfig,
  reference: ResolvedProjectReference,
  categoryId: LocationCategoryId,
): Promise<DiscoveredLandmark[]> {
  const cacheKey = `${config.projectSlug}:${categoryId}`;
  const cached = categoryResultsCache[cacheKey];
  if (cached) {
    return cached;
  }

  const category = EXPLORER_CATEGORY_MAP[categoryId];
  const textQuery = `${category.queryPhrase} near ${config.brochureLocality}`;

  const request: google.maps.places.SearchByTextRequest & {
    internalUsageAttributionIds?: string[];
  } = {
    textQuery,
    fields: [
      'id',
      'displayName',
      'formattedAddress',
      'location',
      'rating',
      'userRatingCount',
      'primaryTypeDisplayName',
    ],
    locationBias: reference.viewport ?? reference.center,
    region: config.regionCode,
    language: 'en',
    maxResultCount: 8,
    internalUsageAttributionIds: GMP_INTERNAL_ATTRIBUTION_IDS,
  };

  if (category.includedType) {
    request.includedType = category.includedType;
  }

  try {
    const response = await placesLib.Place.searchByText(request);
    const places = response.places ?? [];

    const mapped: DiscoveredLandmark[] = [];
    for (const place of places) {
      const loc = toLatLngLiteral(place.location);
      const name = place.displayName?.trim();
      if (!loc || !name) continue;

      mapped.push({
        id: place.id ?? `${categoryId}-${mapped.length}`,
        name,
        categoryId,
        categoryLabel: category.label,
        primaryTypeLabel:
          typeof place.primaryTypeDisplayName === 'string' && place.primaryTypeDisplayName.trim()
            ? place.primaryTypeDisplayName.trim()
            : null,
        address:
          typeof place.formattedAddress === 'string' && place.formattedAddress.trim()
            ? place.formattedAddress.trim()
            : null,
        location: loc,
        rating: typeof place.rating === 'number' ? place.rating : null,
        userRatingCount:
          typeof place.userRatingCount === 'number' ? place.userRatingCount : null,
        attributions: extractAttributions(place),
      });
    }

    categoryResultsCache[cacheKey] = mapped;
    return mapped;
  } catch (err) {
    if (err instanceof PlacesServiceError) {
      throw err;
    }
    handlePlacesError(
      err,
      `Unable to load nearby ${category.label.toLowerCase()} from Google Places right now.`,
    );
  }
}

export function clearSessionCategoryErrorCache(
  projectSlug: string,
  categoryId?: LocationCategoryId,
): void {
  if (categoryId) {
    delete categoryResultsCache[`${projectSlug}:${categoryId}`];
  } else {
    delete referenceCache[projectSlug];
  }
}
