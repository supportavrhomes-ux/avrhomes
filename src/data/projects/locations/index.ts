import type {
  ExplorerCategoryDefinition,
  LocationCategoryId,
  ProjectLocationConfig,
} from '../../../types/locationExplorer';
import { avrAuraLocationConfig } from './aura';
import { avrLorexLocationConfig } from './lorex';
import { avrLuxeLocationConfig } from './luxe';
import { avrVistaLocationConfig } from './vista';
import { avrGrandLocationConfig } from './grand';
import { avrPansyLocationConfig } from './pansy';
import { avrMalarEnclaveLocationConfig } from './malar-enclave';
import { avrDuplexVillaLocationConfig } from './duplex-villa';
import { avrParadiseLocationConfig } from './paradise';
import { avrEnclaveLocationConfig } from './enclave';

export const EXPLORER_CATEGORIES: ExplorerCategoryDefinition[] = [
  {
    id: 'schools',
    label: 'Schools',
    shortLabel: 'Schools',
    queryPhrase: 'schools',
    includedType: 'school',
  },
  {
    id: 'hospitals',
    label: 'Hospitals',
    shortLabel: 'Hospitals',
    queryPhrase: 'hospitals',
    includedType: 'hospital',
  },
  {
    id: 'shopping_malls',
    label: 'Shopping Malls',
    shortLabel: 'Malls',
    queryPhrase: 'shopping malls',
    includedType: 'shopping_mall',
  },
  {
    id: 'supermarkets',
    label: 'Supermarkets',
    shortLabel: 'Supermarkets',
    queryPhrase: 'supermarkets',
    includedType: 'supermarket',
  },
  {
    id: 'metro_stations',
    label: 'Metro Stations',
    shortLabel: 'Metro',
    queryPhrase: 'metro stations',
    includedType: 'subway_station',
  },
  {
    id: 'bus_terminals',
    label: 'Bus Terminals',
    shortLabel: 'Bus Terminals',
    queryPhrase: 'bus terminus and bus stand',
    includedType: 'bus_station',
  },
  {
    id: 'it_parks',
    label: 'IT Parks',
    shortLabel: 'IT Parks',
    queryPhrase: 'IT parks and tech parks',
  },
  {
    id: 'restaurants',
    label: 'Restaurants',
    shortLabel: 'Restaurants',
    queryPhrase: 'restaurants',
    includedType: 'restaurant',
  },
  {
    id: 'banks',
    label: 'Banks',
    shortLabel: 'Banks',
    queryPhrase: 'banks',
    includedType: 'bank',
  },
];

export const EXPLORER_CATEGORY_MAP: Record<LocationCategoryId, ExplorerCategoryDefinition> =
  EXPLORER_CATEGORIES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<LocationCategoryId, ExplorerCategoryDefinition>,
  );

export const PROJECT_LOCATION_CONFIGS: Record<string, ProjectLocationConfig> = {
  'avr-aura': avrAuraLocationConfig,
  'avr-lorex': avrLorexLocationConfig,
  'avr-luxe': avrLuxeLocationConfig,
  'avr-vista': avrVistaLocationConfig,
  'avr-grand': avrGrandLocationConfig,
  'avr-pansy': avrPansyLocationConfig,
  'avr-malar-enclave': avrMalarEnclaveLocationConfig,
  'avr-duplex-villa': avrDuplexVillaLocationConfig,
  'avr-paradise': avrParadiseLocationConfig,
  'avr-enclave': avrEnclaveLocationConfig,
};

export function getProjectLocationConfig(slug: string): ProjectLocationConfig | null {
  return PROJECT_LOCATION_CONFIGS[slug] ?? null;
}
