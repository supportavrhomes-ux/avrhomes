import type { ProjectLocationConfig } from '../../../types/locationExplorer';
import { buildMogappairFallbackDataset } from './mogappairFallback';

export const avrGrandLocationConfig: ProjectLocationConfig = {
  projectSlug: 'avr-grand',
  projectName: 'AVR Grand',
  propertyType: 'Spacious 3 BHK Flats (Ready to Move)',
  entranceLocationStatus: 'pending_verification',
  verifiedEntranceCoordinates: null,
  verifiedPlaceId: null,
  verifiedAddress: null,
  brochureLocality: 'Jaswanth Nagar, Mogappair, Chennai',
  brochureRoadNote: '3 Floors · Only 6 Apartments · East-Facing 1300 Sq.Ft',
  projectSearchQuery: 'AVR Grand Jaswanth Nagar Mogappair Chennai Tamil Nadu India',
  localitySearchQuery: 'Jaswanth Nagar, Mogappair, Chennai, Tamil Nadu, India',
  regionCode: 'IN',
  defaultCategory: 'schools',
  markerInfo: {
    title: 'AVR Grand',
    subtitle: 'Ready to Move · Spacious 3 BHK Flats · Jaswanth Nagar, Mogappair',
    badgeText: 'AVR Grand',
  },
  verificationNote:
    'Exact building entrance coordinates for AVR Grand are pending site verification. Live nearby landmarks are discovered around Jaswanth Nagar, Mogappair, Chennai.',
  fallbackDataset: buildMogappairFallbackDataset(
    'Jaswanth Nagar, Mogappair Locality Reference (Entrance Coordinates Pending Verification)',
    'schools',
  ),
};
