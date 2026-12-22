import { MapPin, Star } from 'lucide-react';
import type {
  DiscoveredLandmark,
  ProjectLocationConfig,
  ResolvedProjectReference,
} from '../../types/locationExplorer';
import { DirectionsLink } from './DirectionsLink';

interface LandmarkCardProps {
  index: number;
  landmark: DiscoveredLandmark;
  config: ProjectLocationConfig;
  reference: ResolvedProjectReference | null;
  isSelected: boolean;
  onSelect: (landmark: DiscoveredLandmark) => void;
}

export function LandmarkCard({
  index,
  landmark,
  config,
  reference,
  isSelected,
  onSelect,
}: LandmarkCardProps) {
  return (
    <article
      className={`border transition-colors duration-200 ${
        isSelected
          ? 'border-[#A65F45] bg-[#FAF8F4]'
          : 'border-[#D8C8B3] bg-[#FFFFFF] hover:bg-[#FAF8F4]/70'
      }`}
    >
      <div className="p-4">
        <button
          type="button"
          onClick={() => onSelect(landmark)}
          aria-pressed={isSelected}
          className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A65F45] focus-visible:ring-offset-2"
        >
          <div className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[11px] font-medium tabular-nums border ${
                isSelected
                  ? 'bg-[#A65F45] border-[#A65F45] text-[#FFFFFF]'
                  : 'bg-[#292B27] border-[#292B27] text-[#FFFFFF]'
              }`}
              aria-hidden="true"
            >
              {index + 1}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h4 className="font-serif text-lg font-medium text-[#292B27] leading-snug">
                  {landmark.name}
                </h4>

                {landmark.rating !== null && (
                  <span
                    className="inline-flex items-center gap-1 shrink-0 text-xs font-medium text-[#292B27] tabular-nums"
                    title="Google rating"
                  >
                    <Star
                      className="h-3.5 w-3.5 fill-[#A65F45] text-[#A65F45]"
                      aria-hidden="true"
                    />
                    <span>{landmark.rating.toFixed(1)}</span>
                    {landmark.userRatingCount !== null && (
                      <span className="text-[11px] font-light text-[#5A5C56]">
                        ({landmark.userRatingCount.toLocaleString('en-IN')})
                      </span>
                    )}
                  </span>
                )}
              </div>

              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#A65F45]">
                {landmark.primaryTypeLabel ?? landmark.categoryLabel}
              </p>

              {landmark.address && (
                <p className="mt-2 flex items-start gap-1.5 text-xs font-light text-[#5A5C56] leading-relaxed">
                  <MapPin
                    className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#A65F45]/80 stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <span>{landmark.address}</span>
                </p>
              )}
            </div>
          </div>
        </button>

        <div className="pl-9">
          {landmark.attributions.length > 0 && (
            <div className="mt-2 text-[10px] text-[#5A5C56]">
              Source:{' '}
              {landmark.attributions.map((attr, idx) => (
                <span key={`${attr.provider}-${idx}`}>
                  {idx > 0 ? ', ' : ''}
                  {attr.providerURI ? (
                    <a
                      href={attr.providerURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#A65F45]"
                    >
                      {attr.provider}
                    </a>
                  ) : (
                    attr.provider
                  )}
                </span>
              ))}
            </div>
          )}

          <div className="mt-3 pt-3 border-t border-[#D8C8B3]/60 flex flex-wrap items-center justify-between gap-2">
            <DirectionsLink
              config={config}
              reference={reference}
              landmark={landmark}
              compact
              showPlaceLink
            />
            <button
              type="button"
              onClick={() => onSelect(landmark)}
              aria-pressed={isSelected}
              aria-label={`Focus ${landmark.name} on map`}
              className="text-[10px] uppercase tracking-[0.12em] text-[#5A5C56] hover:text-[#A65F45] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A65F45] focus-visible:ring-offset-2"
            >
              {isSelected ? 'Focused on Map' : 'Select to Focus'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
