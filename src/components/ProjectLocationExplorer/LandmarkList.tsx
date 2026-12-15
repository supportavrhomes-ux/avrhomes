import { AlertCircle, MapPinOff, RefreshCw } from 'lucide-react';
import { EXPLORER_CATEGORY_MAP } from '../../data/projects/locations';
import type {
  DiscoveredLandmark,
  LocationCategoryId,
  ProjectLocationConfig,
  ResolvedProjectReference,
} from '../../types/locationExplorer';
import { LandmarkCard } from './LandmarkCard';

interface LandmarkListProps {
  config: ProjectLocationConfig;
  reference: ResolvedProjectReference | null;
  activeCategory: LocationCategoryId;
  landmarks: DiscoveredLandmark[];
  selectedLandmarkId: string | null;
  isLoading: boolean;
  errorMessage: string | null;
  onSelectLandmark: (landmark: DiscoveredLandmark) => void;
  onRetry: () => void;
}

export function LandmarkList({
  config,
  reference,
  activeCategory,
  landmarks,
  selectedLandmarkId,
  isLoading,
  errorMessage,
  onSelectLandmark,
  onRetry,
}: LandmarkListProps) {
  const category = EXPLORER_CATEGORY_MAP[activeCategory];

  return (
    <div className="flex flex-col border border-[#D8C8B3] bg-[#FFFFFF] h-[420px] sm:h-[480px] lg:h-[580px]">
      <div className="px-5 py-4 border-b border-[#D8C8B3] bg-[#FAF8F4] flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
            Live Google Places Discovery
          </p>
          <h3 className="mt-0.5 font-serif text-xl font-normal text-[#292B27]">
            {category.label} near {config.brochureLocality}
          </h3>
        </div>
        {!isLoading && !errorMessage && (
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5A5C56] tabular-nums shrink-0">
            {landmarks.length} {landmarks.length === 1 ? 'Place' : 'Places'}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {isLoading ? (
          <div className="space-y-3" aria-busy="true" aria-label="Loading nearby places">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="border border-[#D8C8B3]/70 bg-[#FAF8F4] p-4 animate-pulse"
              >
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 bg-[#D8C8B3]/60 shrink-0" />
                  <div className="flex-1 space-y-2.5">
                    <div className="h-4 w-2/3 bg-[#D8C8B3]/60" />
                    <div className="h-3 w-1/3 bg-[#D8C8B3]/45" />
                    <div className="h-3 w-5/6 bg-[#D8C8B3]/40" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : errorMessage ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8">
            <span className="flex h-10 w-10 items-center justify-center border border-[#D8C8B3] bg-[#FAF8F4] text-[#A65F45] mb-3">
              <AlertCircle className="h-5 w-5 stroke-[1.5]" />
            </span>
            <p className="font-serif text-xl text-[#292B27]">Live Place Search Unavailable</p>
            <p className="mt-2 text-xs font-light text-[#5A5C56] max-w-sm leading-relaxed">
              {errorMessage}
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-5 inline-flex items-center gap-2 border border-[#292B27] bg-[#292B27] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#A65F45] hover:border-[#A65F45] transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 stroke-[1.6]" />
              <span>Retry Search</span>
            </button>
          </div>
        ) : landmarks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8">
            <span className="flex h-10 w-10 items-center justify-center border border-[#D8C8B3] bg-[#FAF8F4] text-[#A65F45] mb-3">
              <MapPinOff className="h-5 w-5 stroke-[1.5]" />
            </span>
            <p className="font-serif text-xl text-[#292B27]">
              No {category.label} Returned
            </p>
            <p className="mt-2 text-xs font-light text-[#5A5C56] max-w-sm leading-relaxed">
              Google Places did not return matching {category.label.toLowerCase()} for this
              immediate search filter. Select another category above or review the brochure
              reference list below.
            </p>
          </div>
        ) : (
          landmarks.map((landmark, index) => (
            <LandmarkCard
              key={landmark.id}
              index={index}
              landmark={landmark}
              config={config}
              reference={reference}
              isSelected={landmark.id === selectedLandmarkId}
              onSelect={onSelectLandmark}
            />
          ))
        )}
      </div>

      <div className="px-4 py-2.5 border-t border-[#D8C8B3] bg-[#FAF8F4] flex items-center justify-between gap-2 text-[10px] text-[#5A5C56]">
        <span>Live place data powered by Google Places</span>
        <span className="uppercase tracking-[0.12em]">India · EN</span>
      </div>
    </div>
  );
}
