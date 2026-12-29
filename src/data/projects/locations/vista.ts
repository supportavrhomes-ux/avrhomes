import type { ProjectLocationConfig } from '../../../types/locationExplorer';
import { buildMogappairFallbackDataset } from './mogappairFallback';

export const avrVistaLocationConfig: ProjectLocationConfig = {
  projectSlug: 'avr-vista',
  projectName: 'AVR Vista',
  propertyType: 'Spacious 2, 3 & 4 BHK Flats',
  entranceLocationStatus: 'pending_verification',
  verifiedEntranceCoordinates: null,
  verifiedPlaceId: null,
  verifiedAddress: null,
  brochureLocality: 'Mogappair, Chennai',
  brochureRoadNote: 'Ready to Move · Mogappair, Chennai',
  projectSearchQuery: 'AVR Vista Mogappair Chennai Tamil Nadu India',
  localitySearchQuery: 'Mogappair, Chennai, Tamil Nadu, India',
  regionCode: 'IN',
  defaultCategory: 'schools',
  markerInfo: {
    title: 'AVR Vista',
    subtitle: 'Spacious 2, 3 & 4 BHK Flats · Mogappair, Chennai',
    badgeText: 'AVR Vista',
  },
  verificationNote:
    'Exact building entrance coordinates for AVR Vista are pending site verification. Live nearby landmarks are discovered around Mogappair, Chennai.',
  fallbackDataset: buildMogappairFallbackDataset(
    'Mogappair, Chennai Locality Reference (Entrance Coordinates Pending Verification)',
    'schools',
  ),
};
