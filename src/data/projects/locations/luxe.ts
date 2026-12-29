import type { ProjectLocationConfig } from '../../../types/locationExplorer';
import { buildMogappairFallbackDataset } from './mogappairFallback';

export const avrLuxeLocationConfig: ProjectLocationConfig = {
  projectSlug: 'avr-luxe',
  projectName: 'AVR Luxe',
  propertyType: 'Spacious 2 & 3 BHK Flats',
  entranceLocationStatus: 'pending_verification',
  verifiedEntranceCoordinates: null,
  verifiedPlaceId: null,
  verifiedAddress: null,
  brochureLocality: 'Mogappair – Eri Scheme, Chennai',
  brochureRoadNote: '30-Feet Wide Road · East-Facing Entrance · Mogappair – Eri Scheme',
  projectSearchQuery: 'AVR Luxe Mogappair Eri Scheme Chennai Tamil Nadu India',
  localitySearchQuery: 'Mogappair Eri Scheme, Mogappair, Chennai, Tamil Nadu, India',
  regionCode: 'IN',
  defaultCategory: 'schools',
  markerInfo: {
    title: 'AVR Luxe',
    subtitle: 'Spacious 2 & 3 BHK Flats · Mogappair – Eri Scheme, Chennai',
    badgeText: 'AVR Luxe',
  },
  verificationNote:
    'Exact building entrance coordinates for AVR Luxe are pending site verification. Live nearby landmarks are discovered around Mogappair – Eri Scheme, Chennai.',
  fallbackDataset: buildMogappairFallbackDataset(
    'Mogappair – Eri Scheme Locality Reference (Entrance Coordinates Pending Verification)',
    'schools',
  ),
};
