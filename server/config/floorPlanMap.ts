import path from 'path';

export interface FloorPlanAssetRecord {
  id: string;
  label: string;
  relativePath: string;
  mimeType: string;
}

export const FLOOR_PLAN_BASE_DIR = path.resolve(
  process.cwd(),
  'server',
  'private-assets',
  'floor-plans',
);

export const FLOOR_PLAN_MAP: Record<string, FloorPlanAssetRecord[]> = {
  'avr-grand': [
    {
      id: 'floor-plan',
      label: 'AVR Grand — Floor Plan',
      relativePath: 'avr-grand/avr-grand-floor-plan.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-pansy': [
    {
      id: 'floor-plan',
      label: 'AVR Pansy — Floor Plan',
      relativePath: 'avr-pansy/avr-pansy-floor-plan.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-lorex': [
    {
      id: 'floor-plan',
      label: 'AVR Lorex — Floor Plan',
      relativePath: 'avr-lorex/avr-lorex-floor-plan.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-aura': [
    {
      id: 'floor-plan',
      label: 'AVR Aura — Floor Plan',
      relativePath: 'avr-aura/avr-aura-floor-plan.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-luxe': [
    {
      id: 'floor-plan',
      label: 'AVR Luxe — Floor Plan',
      relativePath: 'avr-luxe/avr-luxe-floor-plan.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-malar-enclave': [
    {
      id: 'floor-plan',
      label: 'AVR Malar Enclave — Floor Plan',
      relativePath: 'avr-malar-enclave/avr-malar-enclave-floor-plan.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-enclave': [
    {
      id: 'floor-plan',
      label: 'AVR Enclave — Floor Plan',
      relativePath: 'avr-enclave/avr-enclave-floor-plan.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-duplex-villa': [
    {
      id: 'villa-3a-ground-floor',
      label: 'Villa 3A — Ground Floor',
      relativePath: 'avr-duplex-villa/villa-3a-ground-floor.jpeg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'villa-3a-first-floor',
      label: 'Villa 3A — First Floor',
      relativePath: 'avr-duplex-villa/villa-3a-first-floor.jpeg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'villa-3a-second-floor',
      label: 'Villa 3A — Second Floor',
      relativePath: 'avr-duplex-villa/villa-3a-second-floor.jpeg',
      mimeType: 'image/jpeg',
    },
  ],
  'avr-vista': [
    {
      id: 'floor-plan-1',
      label: 'AVR Vista — Floor Plan 1',
      relativePath: 'avr-vista/avr-vista-floor-plan-1.png',
      mimeType: 'image/png',
    },
    {
      id: 'floor-plan-2',
      label: 'AVR Vista — Floor Plan 2',
      relativePath: 'avr-vista/avr-vista-floor-plan-2.png',
      mimeType: 'image/png',
    },
  ],
  // Explicitly confirmed: no supplied floor plans yet
  'avr-paradise': [],
};

export function getProjectFloorPlans(projectSlug: string): FloorPlanAssetRecord[] {
  return FLOOR_PLAN_MAP[projectSlug] ?? [];
}
