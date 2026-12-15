import type {
  DiscoveredLandmark,
  ProjectLocationConfig,
  ResolvedProjectReference,
} from '../../types/locationExplorer';

/**
 * Builds an official Google Maps Directions URL using Google Maps URLs API v1.
 * No custom routing or distance calculations are performed.
 */
export function buildDirectionsUrl(
  config: ProjectLocationConfig,
  reference: ResolvedProjectReference | null,
  destination: DiscoveredLandmark,
): string {
  const params = new URLSearchParams({
    api: '1',
    travelmode: 'driving',
  });

  if (reference) {
    if (reference.isExactEntranceVerified && reference.placeId) {
      params.set('origin', reference.formattedAddress || config.projectName);
      params.set('origin_place_id', reference.placeId);
    } else if (reference.isExactEntranceVerified) {
      params.set('origin', `${reference.center.lat},${reference.center.lng}`);
    } else if (reference.placeId) {
      params.set('origin', reference.formattedAddress || config.brochureLocality);
      params.set('origin_place_id', reference.placeId);
    } else {
      params.set('origin', `${reference.center.lat},${reference.center.lng}`);
    }
  } else {
    params.set('origin', config.verifiedAddress ?? config.brochureLocality);
  }

  params.set(
    'destination',
    destination.address ? `${destination.name}, ${destination.address}` : destination.name,
  );
  if (destination.id) {
    params.set('destination_place_id', destination.id);
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * Builds an official Google Maps Place URL to inspect a discovered landmark directly on Google Maps.
 */
export function buildPlaceMapsUrl(landmark: DiscoveredLandmark): string {
  const params = new URLSearchParams({
    api: '1',
    query: landmark.address ? `${landmark.name}, ${landmark.address}` : landmark.name,
  });
  if (landmark.id) {
    params.set('query_place_id', landmark.id);
  }
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/**
 * Builds an official Google Maps search URL for the project or its brochure locality.
 */
export function buildProjectAreaMapsUrl(
  config: ProjectLocationConfig,
  reference: ResolvedProjectReference | null,
): string {
  const params = new URLSearchParams({
    api: '1',
    query:
      reference?.isExactEntranceVerified && config.verifiedAddress
        ? `${config.projectName}, ${config.verifiedAddress}`
        : reference?.formattedAddress || config.brochureLocality,
  });
  if (reference?.placeId) {
    params.set('query_place_id', reference.placeId);
  }
  return `https://www.google.com/maps/search/?${params.toString()}`;
}
