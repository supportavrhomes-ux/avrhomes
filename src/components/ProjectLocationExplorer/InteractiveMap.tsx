import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { AlertTriangle, Building2, Compass, Maximize2, Star } from 'lucide-react';
import { buildProjectAreaMapsUrl } from '../../services/googleMaps/directionsService';
import { fitMapToLocations, focusLandmarkOnMap } from '../../services/googleMaps/mapService';
import { GMP_INTERNAL_ATTRIBUTION_IDS } from '../../services/googleMaps/placesService';
import type {
  DiscoveredLandmark,
  LocationCategoryId,
  ProjectLocationConfig,
  ResolvedProjectReference,
} from '../../types/locationExplorer';
import { DirectionsLink } from './DirectionsLink';

interface InteractiveMapProps {
  mapId: string;
  config: ProjectLocationConfig;
  reference: ResolvedProjectReference | null;
  activeCategory: LocationCategoryId;
  landmarks: DiscoveredLandmark[];
  selectedLandmark: DiscoveredLandmark | null;
  onSelectLandmark: (landmark: DiscoveredLandmark | null) => void;
  focusRequestTick: number;
}

export function InteractiveMap({
  mapId,
  config,
  reference,
  activeCategory,
  landmarks,
  selectedLandmark,
  onSelectLandmark,
  focusRequestTick,
}: InteractiveMapProps) {
  const mapInstanceId = `avr-map-${config.projectSlug}`;
  const map = useMap(mapInstanceId);
  const coreLib = useMapsLibrary('core');
  const loadingStatus = useApiLoadingStatus();
  const [showReferenceInfo, setShowReferenceInfo] = useState(false);

  // Automatic map framing when reference or active category landmarks update
  useEffect(() => {
    if (!map || !coreLib || !reference) return;
    fitMapToLocations(map, coreLib, reference.center, landmarks, true);
  }, [map, coreLib, reference, landmarks, activeCategory]);

  // Smooth pan & zoom when a specific landmark is chosen by the visitor
  useEffect(() => {
    if (!map || !selectedLandmark) return;
    setShowReferenceInfo(false);
    focusLandmarkOnMap(map, selectedLandmark.location, 16);
  }, [map, selectedLandmark, focusRequestTick]);

  const handleFitAll = () => {
    if (!map || !coreLib || !reference) return;
    onSelectLandmark(null);
    setShowReferenceInfo(false);
    fitMapToLocations(map, coreLib, reference.center, landmarks, true);
  };

  if (
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    loadingStatus === APILoadingStatus.FAILED
  ) {
    return (
      <div className="h-[380px] sm:h-[460px] lg:h-[580px] w-full border border-[#D8C8B3] bg-[#FAF8F4] flex flex-col items-center justify-center p-8 text-center">
        <span className="flex h-11 w-11 items-center justify-center border border-[#D8C8B3] bg-[#FFFFFF] text-[#A65F45] mb-4">
          <AlertTriangle className="h-5 w-5 stroke-[1.5]" />
        </span>
        <h3 className="font-serif text-2xl font-normal text-[#292B27]">
          Interactive Google Map Temporarily Unavailable
        </h3>
        <p className="mt-2 text-xs sm:text-sm font-light text-[#5A5C56] max-w-md leading-relaxed">
          The map could not be authenticated for this domain right now. You can still inspect the
          neighbourhood directly on Google Maps or review all brochure-verified location details
          below.
        </p>
        <a
          href={buildProjectAreaMapsUrl(config, reference)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 border border-[#292B27] bg-[#292B27] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#A65F45] hover:border-[#A65F45] transition-colors"
        >
          Open {config.brochureLocality} in Google Maps
        </a>
      </div>
    );
  }

  if (!reference) {
    return (
      <div className="h-[380px] sm:h-[460px] lg:h-[580px] w-full border border-[#D8C8B3] bg-[#FAF8F4] flex flex-col items-center justify-center p-8 text-center">
        <span className="flex h-10 w-10 items-center justify-center border border-[#D8C8B3] bg-[#FFFFFF] text-[#A65F45] mb-3 animate-pulse">
          <Compass className="h-5 w-5 stroke-[1.5]" />
        </span>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
          Loading Interactive Map
        </p>
        <p className="mt-1.5 text-sm font-light text-[#5A5C56]">
          Resolving {config.brochureLocality} via Google Maps Platform...
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] sm:h-[460px] lg:h-[580px] w-full border border-[#D8C8B3] bg-[#FAF8F4] overflow-hidden">
      <GoogleMap
        id={mapInstanceId}
        mapId={mapId}
        defaultCenter={reference.center}
        defaultZoom={14}
        gestureHandling="cooperative"
        zoomControl={true}
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        clickableIcons={false}
        internalUsageAttributionIds={GMP_INTERNAL_ATTRIBUTION_IDS}
        style={{ width: '100%', height: '100%' }}
        onClick={() => {
          onSelectLandmark(null);
          setShowReferenceInfo(false);
        }}
      >
        {/* Project Entrance Marker (if verified) OR Clearly Labeled Locality Area Reference */}
        <AdvancedMarker
          key={`ref-${config.projectSlug}-${reference.source}`}
          position={reference.center}
          title={reference.displayLabel}
          zIndex={50}
          onClick={() => {
            onSelectLandmark(null);
            setShowReferenceInfo(true);
          }}
        >
          {reference.isExactEntranceVerified ? (
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 border border-[#FFFFFF] bg-[#A65F45] px-3 py-1.5 text-[#FFFFFF] shadow-sm">
                <Building2 className="h-3.5 w-3.5 stroke-[1.6]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap">
                  {config.markerInfo.badgeText}
                </span>
              </div>
              <div className="h-2.5 w-2.5 rotate-45 -mt-1.5 bg-[#A65F45] border-r border-b border-[#FFFFFF]" />
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 border border-dashed border-[#D8C8B3] bg-[#292B27]/95 px-2.5 py-1.5 text-[#F5F1E9] shadow-sm">
                <Compass className="h-3.5 w-3.5 text-[#D8C8B3] stroke-[1.6]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.12em] whitespace-nowrap">
                  {config.projectName} · Area Ref
                </span>
              </div>
              <div className="h-2 w-2 rotate-45 -mt-1 bg-[#292B27]/95 border-r border-b border-[#D8C8B3]" />
            </div>
          )}
        </AdvancedMarker>

        {/* Reference Marker InfoWindow */}
        {showReferenceInfo && (
          <InfoWindow
            position={reference.center}
            pixelOffset={[0, -34]}
            onCloseClick={() => setShowReferenceInfo(false)}
          >
            <div className="max-w-[260px] p-1 text-[#292B27]">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A65F45]">
                {reference.isExactEntranceVerified
                  ? 'Verified Project Entrance'
                  : 'Pending Entrance Verification'}
              </p>
              <h4 className="mt-1 font-serif text-lg font-medium text-[#292B27] leading-snug">
                {config.markerInfo.title}
              </h4>
              <p className="mt-1 text-xs font-light text-[#5A5C56]">
                {reference.formattedAddress}
              </p>
              {config.brochureRoadNote && (
                <p className="mt-1.5 text-[11px] text-[#292B27]/85">{config.brochureRoadNote}</p>
              )}
              {!reference.isExactEntranceVerified && (
                <p className="mt-2 pt-2 border-t border-[#D8C8B3] text-[11px] font-light text-[#5A5C56] leading-relaxed">
                  {config.verificationNote}
                </p>
              )}
            </div>
          </InfoWindow>
        )}

        {/* Active Category Discovered Landmark Markers */}
        {landmarks.map((landmark, index) => {
          const isSelected = selectedLandmark?.id === landmark.id;
          return (
            <AdvancedMarker
              key={`${config.projectSlug}:${activeCategory}:${landmark.id}`}
              position={landmark.location}
              title={landmark.name}
              zIndex={isSelected ? 40 : 20}
              onClick={() => {
                setShowReferenceInfo(false);
                onSelectLandmark(landmark);
              }}
            >
              <Pin
                background={isSelected ? '#A65F45' : '#292B27'}
                borderColor="#FFFFFF"
                glyphColor="#FFFFFF"
                glyphText={String(index + 1)}
                scale={isSelected ? 1.2 : 1.0}
              />
            </AdvancedMarker>
          );
        })}

        {/* Selected Landmark InfoWindow */}
        {selectedLandmark && (
          <InfoWindow
            position={selectedLandmark.location}
            pixelOffset={[0, -38]}
            onCloseClick={() => onSelectLandmark(null)}
          >
            <div className="max-w-[265px] p-1 text-[#292B27]">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A65F45]">
                {selectedLandmark.primaryTypeLabel ?? selectedLandmark.categoryLabel}
              </p>
              <h4 className="mt-1 font-serif text-lg font-medium text-[#292B27] leading-snug">
                {selectedLandmark.name}
              </h4>
              {selectedLandmark.rating !== null && (
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#292B27] tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-[#A65F45] text-[#A65F45]" />
                  <span>{selectedLandmark.rating.toFixed(1)}</span>
                  {selectedLandmark.userRatingCount !== null && (
                    <span className="text-[11px] font-light text-[#5A5C56]">
                      ({selectedLandmark.userRatingCount.toLocaleString('en-IN')})
                    </span>
                  )}
                </p>
              )}
              {selectedLandmark.address && (
                <p className="mt-1.5 text-xs font-light text-[#5A5C56] leading-relaxed">
                  {selectedLandmark.address}
                </p>
              )}
              <div className="mt-3">
                <DirectionsLink
                  config={config}
                  reference={reference}
                  landmark={selectedLandmark}
                  compact
                />
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Top-Left Map Legend & Fit All Control */}
      <div className="pointer-events-none absolute top-3 left-3 right-14 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto border border-[#D8C8B3] bg-[#FFFFFF]/95 px-3 py-1.5 text-[11px] text-[#292B27]">
          <span className="font-medium uppercase tracking-[0.12em]">
            {reference.isExactEntranceVerified ? 'Verified Entrance' : 'Locality Area Reference'}
          </span>
          <span className="mx-2 text-[#D8C8B3]">|</span>
          <span className="font-light text-[#5A5C56]">{config.brochureLocality}</span>
        </div>

        <button
          type="button"
          onClick={handleFitAll}
          className="pointer-events-auto inline-flex items-center gap-1.5 border border-[#D8C8B3] bg-[#FFFFFF]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#292B27] hover:bg-[#292B27] hover:text-[#FFFFFF] hover:border-[#292B27] transition-colors cursor-pointer"
        >
          <Maximize2 className="h-3 w-3 stroke-[1.6]" />
          <span>Fit All Markers</span>
        </button>
      </div>
    </div>
  );
}
