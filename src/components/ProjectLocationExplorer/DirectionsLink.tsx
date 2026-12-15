import { ExternalLink, Navigation } from 'lucide-react';
import {
  buildDirectionsUrl,
  buildPlaceMapsUrl,
} from '../../services/googleMaps/directionsService';
import type {
  DiscoveredLandmark,
  ProjectLocationConfig,
  ResolvedProjectReference,
} from '../../types/locationExplorer';

interface DirectionsLinkProps {
  config: ProjectLocationConfig;
  reference: ResolvedProjectReference | null;
  landmark: DiscoveredLandmark;
  compact?: boolean;
  showPlaceLink?: boolean;
}

export function DirectionsLink({
  config,
  reference,
  landmark,
  compact = false,
  showPlaceLink = false,
}: DirectionsLinkProps) {
  const directionsUrl = buildDirectionsUrl(config, reference, landmark);
  const placeUrl = buildPlaceMapsUrl(landmark);

  return (
    <div
      className="flex flex-wrap items-center gap-2.5"
      onClick={(e) => e.stopPropagation()}
    >
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 border border-[#292B27] bg-[#292B27] text-[#FFFFFF] hover:bg-[#A65F45] hover:border-[#A65F45] transition-colors duration-200 uppercase tracking-[0.12em] font-medium ${
          compact ? 'px-2.5 py-1.5 text-[10px]' : 'px-3.5 py-2 text-[11px]'
        }`}
        aria-label={`Get driving directions to ${landmark.name} on Google Maps`}
      >
        <Navigation className="h-3 w-3 stroke-[1.75]" aria-hidden="true" />
        <span>Get Directions</span>
      </a>

      {showPlaceLink && (
        <a
          href={placeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 text-[#5A5C56] hover:text-[#A65F45] transition-colors duration-200 uppercase tracking-[0.11em] font-medium ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
          aria-label={`Open ${landmark.name} on Google Maps`}
        >
          <span>View on Maps</span>
          <ExternalLink className="h-3 w-3 stroke-[1.6]" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
