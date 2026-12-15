import type { DiscoveredLandmark, LatLngPoint } from '../../types/locationExplorer';

const MAX_AUTO_FIT_ZOOM = 15;
const FOCUS_LANDMARK_ZOOM = 16;

/**
 * Automatically fits the Google Map viewport to encompass the project/locality reference
 * and all currently visible category landmarks using google.maps.LatLngBounds + map.fitBounds().
 */
export function fitMapToLocations(
  map: google.maps.Map,
  coreLib: google.maps.CoreLibrary,
  referenceCenter: LatLngPoint | null,
  landmarks: DiscoveredLandmark[],
  includeReference = true,
): void {
  const bounds = new coreLib.LatLngBounds();
  let pointCount = 0;

  if (includeReference && referenceCenter) {
    bounds.extend(referenceCenter);
    pointCount += 1;
  }

  for (const landmark of landmarks) {
    bounds.extend(landmark.location);
    pointCount += 1;
  }

  if (pointCount === 0) {
    return;
  }

  if (pointCount === 1) {
    const singleTarget = landmarks[0]?.location ?? referenceCenter;
    if (singleTarget) {
      map.panTo(singleTarget);
      map.setZoom(15);
    }
    return;
  }

  map.fitBounds(bounds, {
    top: 64,
    right: 48,
    bottom: 64,
    left: 48,
  });

  // Prevent overly tight zoom when all markers cluster closely together
  const listener = map.addListener('idle', () => {
    const currentZoom = map.getZoom();
    if (typeof currentZoom === 'number' && currentZoom > MAX_AUTO_FIT_ZOOM) {
      map.setZoom(MAX_AUTO_FIT_ZOOM);
    }
    listener.remove();
  });
}

/**
 * Smoothly focuses the map camera on a single selected landmark using map.panTo() + map.setZoom().
 */
export function focusLandmarkOnMap(
  map: google.maps.Map,
  location: LatLngPoint,
  targetZoom = FOCUS_LANDMARK_ZOOM,
): void {
  map.panTo(location);
  const currentZoom = map.getZoom();
  if (typeof currentZoom !== 'number' || currentZoom < targetZoom) {
    map.setZoom(targetZoom);
  }
}
