import type { ProjectLocationConfig } from '../../../types/locationExplorer';
import { buildMogappairFallbackDataset } from './mogappairFallback';

export const avrDuplexVillaLocationConfig: ProjectLocationConfig = {
  projectSlug: 'avr-duplex-villa',
  projectName: 'AVR Duplex Villa',
  propertyType: 'Spacious 4 BHK Independent Duplex Villa',
  entranceLocationStatus: 'pending_verification',
  verifiedEntranceCoordinates: null,
  verifiedPlaceId: null,
  verifiedAddress: null,
  brochureLocality: 'Mogappair @ Nolambur, Chennai',
  brochureRoadNote: 'Red-Brick Construction · Independent 4 BHK Duplex Villa · Nolambur, Mogappair',
  projectSearchQuery: 'AVR Duplex Villa Nolambur Mogappair Chennai Tamil Nadu India',
  localitySearchQuery: 'Nolambur, Mogappair, Chennai, Tamil Nadu, India',
  regionCode: 'IN',
  defaultCategory: 'schools',
  markerInfo: {
    title: 'AVR Duplex Villa',
    subtitle: '4 BHK Duplex Villa · Mogappair @ Nolambur, Chennai',
    badgeText: 'AVR Duplex Villa',
  },
  verificationNote:
    'Exact villa entrance coordinates for AVR Duplex Villa are pending site verification. Live nearby landmarks are discovered around Nolambur, Mogappair, Chennai.',
  fallbackDataset: buildMogappairFallbackDataset(
    'Mogappair @ Nolambur Locality Reference (Entrance Coordinates Pending Verification)',
    'schools',
  ),
};
