import type { ProjectData, ProjectSlug } from '../../types/project';
import { avrAura } from './avrAura';
import { avrLorex } from './avrLorex';
import { avrLuxe } from './avrLuxe';
import { avrVista } from './avrVista';
import { avrGrand } from './avrGrand';
import { avrPansy } from './avrPansy';
import { avrMalarEnclave } from './avrMalarEnclave';
import { avrDuplexVilla } from './avrDuplexVilla';
import { avrParadise } from './avrParadise';
import { avrEnclave } from './avrEnclave';

export const ALL_PROJECTS: ProjectData[] = [
  avrAura,
  avrLorex,
  avrLuxe,
  avrVista,
  avrGrand,
  avrPansy,
  avrMalarEnclave,
  avrDuplexVilla,
  avrParadise,
  avrEnclave,
];

export const PROJECTS_BY_SLUG: Record<ProjectSlug, ProjectData> = {
  'avr-aura': avrAura,
  'avr-lorex': avrLorex,
  'avr-luxe': avrLuxe,
  'avr-vista': avrVista,
  'avr-grand': avrGrand,
  'avr-pansy': avrPansy,
  'avr-malar-enclave': avrMalarEnclave,
  'avr-duplex-villa': avrDuplexVilla,
  'avr-paradise': avrParadise,
  'avr-enclave': avrEnclave,
};

export function getProjectBySlug(slug: string | undefined): ProjectData | undefined {
  if (!slug) return undefined;
  return PROJECTS_BY_SLUG[slug as ProjectSlug];
}
