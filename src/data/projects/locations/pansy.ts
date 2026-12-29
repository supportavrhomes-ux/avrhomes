import type { ProjectLocationConfig } from '../../../types/locationExplorer';
import { buildMogappairFallbackDataset } from './mogappairFallback';

export const avrPansyLocationConfig: ProjectLocationConfig = {
  projectSlug: 'avr-pansy',
  projectName: 'AVR Pansy',
  propertyType: 'Spacious 3 BHK Flats',
  entranceLocationStatus: 'pending_verification',
  verifiedEntranceCoordinates: null,
  verifiedPlaceId: null,
  verifiedAddress: 'Vignesh Nagar, Nolambur, Mogappair, Chennai, Tamil Nadu 600037',
  brochureLocality: 'Vignesh Nagar, Nolambur, Mogappair, Chennai',
  brochureRoadNote: '30-Feet Wide Road · Vignesh Nagar, Nolambur',
  projectSearchQuery: 'AVR Pansy Vignesh Nagar Nolambur Mogappair Chennai Tamil Nadu India',
  localitySearchQuery: 'Vignesh Nagar, Nolambur, Mogappair, Chennai, Tamil Nadu 600037, India',
  regionCode: 'IN',
  defaultCategory: 'hospitals',
  markerInfo: {
    title: 'AVR Pansy',
    subtitle: 'Spacious 3 BHK Flats · Vignesh Nagar, Nolambur, Mogappair',
    badgeText: 'AVR Pansy',
  },
  verificationNote:
    'Exact plot entrance coordinates for AVR Pansy are pending site verification. Live nearby landmarks are discovered around Vignesh Nagar, Nolambur, Mogappair, Chennai.',
  fallbackDataset: buildMogappairFallbackDataset(
    'Vignesh Nagar / Nolambur – Mogappair Locality Reference (Entrance Coordinates Pending Verification)',
    'hospitals',
  ),
};
