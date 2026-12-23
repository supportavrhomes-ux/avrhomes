import type { ProjectData } from '../../types/project';
import { GoogleMapsProvider } from '../../components/ProjectLocationExplorer/GoogleMapsContext';
import { ProjectPageShell } from './ProjectPageShell';
import { ProjectHero } from '../../components/Hero/ProjectHero';
import { ProjectOverview } from '../../components/ProjectOverview/ProjectOverview';
import { ApartmentSpecsSection } from '../../components/ProjectOverview/ApartmentSpecsSection';
import { ProjectHighlights } from '../../components/Highlights/ProjectHighlights';
import { ProjectGallery } from '../../components/Gallery/ProjectGallery';
import { ProjectFloorPlans } from '../../components/FloorPlans/ProjectFloorPlans';
import { LocationAdvantages } from '../../components/Location/LocationAdvantages';
import { ProjectCtaBand } from '../../components/EnquiryForm/ProjectCtaBand';

/**
 * Unified Project Detail Template — applied identically across all 10 AVR HOMES featured projects.
 * Canonical Section Order:
 *   Header & Breadcrumb (ProjectPageShell)
 *   -> Hero Section (ProjectHero)
 *   -> Project Overview & Key Facts (ProjectOverview)
 *   -> Configurations & Technical Specifications (ApartmentSpecsSection — renders when project data exists)
 *   -> Project Highlights, Amenities & Facilities (ProjectHighlights)
 *   -> Architectural Gallery & Official Video (ProjectGallery — renders when gallery assets exist)
 *   -> Floor Plans & Layouts (ProjectFloorPlans — previews/unlock or unified empty state)
 *   -> Location Advantages, Connectivity & Interactive Explorer (LocationAdvantages)
 *   -> Enquiry & Brochure CTA Band (ProjectCtaBand)
 *   -> Quality Policy & Ecosystem Footer Navigation (ProjectPageShell)
 */
export function ProjectDetailTemplate({ project }: { project: ProjectData }) {
  return (
    <GoogleMapsProvider>
      <ProjectPageShell project={project}>
        <ProjectHero project={project} exploreLabel="Explore Project" />
        <ProjectOverview project={project} />
        <ApartmentSpecsSection project={project} />
        <ProjectHighlights project={project} />
        <ProjectGallery project={project} />
        <ProjectFloorPlans project={project} />
        <LocationAdvantages project={project} />
        <ProjectCtaBand project={project} />
      </ProjectPageShell>
    </GoogleMapsProvider>
  );
}
