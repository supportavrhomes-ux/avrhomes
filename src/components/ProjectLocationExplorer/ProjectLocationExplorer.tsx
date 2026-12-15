import { useCallback, useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { Compass, ExternalLink, MapPin } from 'lucide-react';
import { getProjectLocationConfig } from '../../data/projects/locations';
import { buildProjectAreaMapsUrl } from '../../services/googleMaps/directionsService';
import {
  clearSessionCategoryErrorCache,
  resolveProjectReference,
  searchNearbyCategory,
} from '../../services/googleMaps/placesService';
import type {
  DiscoveredLandmark,
  LocationCategoryId,
  ProjectLocationConfig,
  ResolvedProjectReference,
} from '../../types/locationExplorer';
import type { ProjectData } from '../../types/project';
import { CategorySelector } from './CategorySelector';
import { FallbackAmenityMap } from './FallbackAmenityMap';
import { useGoogleMapsConfig } from './GoogleMapsContext';
import { InteractiveMap } from './InteractiveMap';
import { LandmarkList } from './LandmarkList';

interface LiveMapsWorkspaceProps {
  mapId: string;
  config: ProjectLocationConfig;
  activeCategory: LocationCategoryId;
  onSelectCategory: (categoryId: LocationCategoryId) => void;
}

/**
 * Mounted ONLY after <APIProvider> is active so useMapsLibrary hooks always execute
 * inside an active Google Maps context.
 */
function LiveMapsWorkspace({
  mapId,
  config,
  activeCategory,
  onSelectCategory,
}: LiveMapsWorkspaceProps) {
  const placesLib = useMapsLibrary('places');

  const [reference, setReference] = useState<ResolvedProjectReference | null>(null);
  const [referenceError, setReferenceError] = useState<string | null>(null);

  const [debouncedCategory, setDebouncedCategory] = useState<LocationCategoryId>(activeCategory);
  const [landmarks, setLandmarks] = useState<DiscoveredLandmark[]>([]);
  const [selectedLandmark, setSelectedLandmark] = useState<DiscoveredLandmark | null>(null);
  const [focusRequestTick, setFocusRequestTick] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  // Reset state cleanly when switching between the 8 independent project landing pages
  useEffect(() => {
    setReference(null);
    setReferenceError(null);
    setLandmarks([]);
    setSelectedLandmark(null);
    setSearchError(null);
    setDebouncedCategory(config.defaultCategory);
  }, [config.projectSlug, config.defaultCategory]);

  // Debounce rapid category clicks (220ms) to minimize unnecessary Places API requests
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedCategory(activeCategory);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [activeCategory]);

  // Step 1: Resolve project verified entrance or brochure locality area via Places API (New)
  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    setReferenceError(null);

    resolveProjectReference(placesLib, config)
      .then((resolved) => {
        if (!cancelled) {
          setReference(resolved);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setReferenceError(
            err instanceof Error
              ? err.message
              : `Unable to resolve ${config.brochureLocality} on Google Maps.`,
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, config, retryCounter]);

  // Step 2: Query real nearby places for the active category via Place.searchByText()
  useEffect(() => {
    if (!placesLib || !reference) return;
    let cancelled = false;

    setIsSearching(true);
    setSearchError(null);
    setSelectedLandmark(null);

    searchNearbyCategory(placesLib, config, reference, debouncedCategory)
      .then((results) => {
        if (!cancelled) {
          setLandmarks(results);
          setIsSearching(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLandmarks([]);
          setSearchError(
            err instanceof Error
              ? err.message
              : 'Unable to load nearby places right now. Please try again.',
          );
          setIsSearching(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, config, reference, debouncedCategory, retryCounter]);

  const handleSelectLandmark = useCallback((landmark: DiscoveredLandmark | null) => {
    setSelectedLandmark(landmark);
    if (landmark) {
      setFocusRequestTick((n) => n + 1);
    }
  }, []);

  const handleRetry = useCallback(() => {
    if (!reference) {
      clearSessionCategoryErrorCache(config.projectSlug);
    } else {
      clearSessionCategoryErrorCache(config.projectSlug, debouncedCategory);
    }
    setRetryCounter((n) => n + 1);
  }, [config.projectSlug, debouncedCategory, reference]);

  return (
    <div className="space-y-5">
      <CategorySelector
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8">
          <InteractiveMap
            mapId={mapId}
            config={config}
            reference={reference}
            activeCategory={debouncedCategory}
            landmarks={landmarks}
            selectedLandmark={selectedLandmark}
            onSelectLandmark={handleSelectLandmark}
            focusRequestTick={focusRequestTick}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <LandmarkList
            config={config}
            reference={reference}
            activeCategory={debouncedCategory}
            landmarks={landmarks}
            selectedLandmarkId={selectedLandmark?.id ?? null}
            isLoading={!placesLib || (!reference && !referenceError) || isSearching}
            errorMessage={referenceError ?? searchError}
            onSelectLandmark={handleSelectLandmark}
            onRetry={handleRetry}
          />
        </div>
      </div>
    </div>
  );
}

export function ProjectLocationExplorer({ project }: { project: ProjectData }) {
  const config = getProjectLocationConfig(project.slug);
  const { isActivated, configStatus, mapId, hasApiKey, activateMaps } = useGoogleMapsConfig();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<LocationCategoryId>(
    config?.defaultCategory ?? 'schools',
  );

  useEffect(() => {
    if (config) {
      setActiveCategory(config.defaultCategory);
    }
  }, [config]);

  // Lazy-activate Google Maps JS API only when the explorer section approaches the viewport
  useEffect(() => {
    if (isActivated) return;
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      activateMaps();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activateMaps();
          observer.disconnect();
        }
      },
      { rootMargin: '260px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isActivated, activateMaps]);

  if (!config) return null;

  return (
    <div
      ref={containerRef}
      className="bg-[#F5F1E9] text-[#292B27] border-t border-[#D8C8B3] py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Explorer Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8C8B3]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#A65F45]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A65F45]">
                Interactive Neighbourhood Explorer
              </span>
            </div>
            <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#292B27] leading-tight">
              Explore {config.projectName} on Google Maps
            </h3>
            <p className="mt-2 text-sm font-light text-[#5A5C56] leading-relaxed">
              Discover live nearby schools, hospitals, shopping malls, metro stations, transit
              hubs, IT parks, dining, and banks around{' '}
              <span className="text-[#292B27] font-normal">{config.brochureLocality}</span>.
              Select any category or landmark for direct Google Maps navigation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 border border-[#D8C8B3] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#292B27]">
              <MapPin className="h-3.5 w-3.5 text-[#A65F45] stroke-[1.6]" />
              <span className="font-normal">
                {config.verifiedAddress ?? config.brochureLocality}
              </span>
            </div>

            <a
              href={buildProjectAreaMapsUrl(config, null)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#292B27] bg-transparent px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#292B27] hover:bg-[#292B27] hover:text-[#FFFFFF] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3 stroke-[1.6]" />
            </a>
          </div>
        </div>

        {/* Explorer Body */}
        <div className="mt-6">
          {configStatus === 'missing_key' ? (
            config.fallbackDataset ? (
              <FallbackAmenityMap config={config} dataset={config.fallbackDataset} />
            ) : (
              <div className="border border-[#D8C8B3] bg-[#FFFFFF] p-8 sm:p-10 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center border border-[#D8C8B3] bg-[#FAF8F4] text-[#A65F45] mb-4">
                  <Compass className="h-5 w-5 stroke-[1.5]" />
                </span>
                <h4 className="font-serif text-2xl font-normal text-[#292B27]">
                  Google Maps Explorer Awaiting API Configuration
                </h4>
                <p className="mt-2 mx-auto max-w-lg text-sm font-light text-[#5A5C56] leading-relaxed">
                  Live interactive map and Places discovery require a Google Maps Platform browser
                  key configured via environment variables. Brochure-verified nearby amenities for{' '}
                  {config.projectName} remain displayed in full alongside this section.
                </p>
                <a
                  href={buildProjectAreaMapsUrl(config, null)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 border border-[#292B27] bg-[#292B27] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#A65F45] hover:border-[#A65F45] transition-colors"
                >
                  <span>Inspect {config.brochureLocality} on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.6]" />
                </a>
              </div>
            )
          ) : isActivated && hasApiKey ? (
            <LiveMapsWorkspace
              mapId={mapId}
              config={config}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
            />
          ) : (
            <div className="border border-[#D8C8B3] bg-[#FFFFFF] h-[420px] flex flex-col items-center justify-center p-8 text-center">
              <span className="flex h-10 w-10 items-center justify-center border border-[#D8C8B3] bg-[#FAF8F4] text-[#A65F45] mb-3">
                <Compass className="h-5 w-5 stroke-[1.5]" />
              </span>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
                Interactive Map Ready
              </p>
              <p className="mt-1.5 text-sm font-light text-[#5A5C56] max-w-md">
                {configStatus === 'loading'
                  ? `Initializing Google Maps Platform for ${config.projectName}...`
                  : `Scroll into view or click below to load live nearby places around ${config.brochureLocality}.`}
              </p>
              {!isActivated && (
                <button
                  type="button"
                  onClick={activateMaps}
                  className="mt-4 inline-flex items-center gap-2 border border-[#292B27] bg-[#292B27] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#A65F45] hover:border-[#A65F45] transition-colors cursor-pointer"
                >
                  Load Interactive Map
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
