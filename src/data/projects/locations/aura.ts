import type { ProjectLocationConfig } from '../../../types/locationExplorer';
import { buildMogappairFallbackDataset } from './mogappairFallback';

export const avrAuraLocationConfig: ProjectLocationConfig = {
  projectSlug: 'avr-aura',
  projectName: 'AVR Aura',
  propertyType: 'Spacious 3 BHK (1,590 sq. ft.) Flats',
  entranceLocationStatus: 'pending_verification',
  verifiedEntranceCoordinates: null,
  verifiedPlaceId: null,
  verifiedAddress: null,
  brochureLocality: 'Mogappair, Chennai',
  brochureRoadNote: 'Easy Approach and Access · East-Facing Entrance · Ready to Move',
  projectSearchQuery: 'AVR Aura Mogappair Chennai Tamil Nadu India',
  localitySearchQuery: 'Mogappair, Chennai, Tamil Nadu, India',
  regionCode: 'IN',
  defaultCategory: 'schools',
  markerInfo: {
    title: 'AVR Aura',
    subtitle: 'Ready to Move · 3 BHK (1,590 sq. ft.) Flats · Mogappair, Chennai',
    badgeText: 'AVR Aura',
  },
  verificationNote:
    'Exact building entrance coordinates for AVR Aura are pending site verification. Live nearby landmarks are discovered around Mogappair, Chennai.',
  fallbackDataset: buildMogappairFallbackDataset(
    'Mogappair, Chennai Locality Reference (Entrance Coordinates Pending Verification)',
    'schools',
  ),
};
