import type { ProjectLocationConfig } from '../../../types/locationExplorer';
import { buildMogappairFallbackDataset } from './mogappairFallback';

export const avrLorexLocationConfig: ProjectLocationConfig = {
  projectSlug: 'avr-lorex',
  projectName: 'AVR Lorex',
  propertyType: 'Spacious 2, 3 & 4 BHK Flats',
  entranceLocationStatus: 'pending_verification',
  verifiedEntranceCoordinates: null,
  verifiedPlaceId: null,
  verifiedAddress: null,
  brochureLocality: 'Mogappair West Extension, Chennai · Near Velammal Vidyalaya (CBSE)',
  brochureRoadNote: 'Stilt + 3 Floors · Mogappair West Extension',
  projectSearchQuery: 'AVR Lorex Mogappair West Extension Chennai Tamil Nadu India',
  localitySearchQuery: 'Mogappair West Extension, Ayanambakkam, Chennai, Tamil Nadu, India',
  regionCode: 'IN',
  defaultCategory: 'schools',
  markerInfo: {
    title: 'AVR Lorex',
    subtitle: 'Spacious 2, 3 & 4 BHK Flats · Mogappair West Extension, Chennai',
    badgeText: 'AVR Lorex',
  },
  verificationNote:
    'Exact building entrance coordinates for AVR Lorex are pending site verification. Live nearby landmarks are discovered around Mogappair West Extension, Chennai.',
  fallbackDataset: buildMogappairFallbackDataset(
    'Mogappair West Extension Locality Reference (Entrance Coordinates Pending Verification)',
    'schools',
  ),
};
