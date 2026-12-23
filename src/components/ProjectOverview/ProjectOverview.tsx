import {
  Building2,
  Compass,
  Download,
  Home,
  KeyRound,
  Layers,
  LayoutGrid,
  MapPin,
  Route,
  Ruler,
  Users,
} from 'lucide-react';
import type { ProjectData, ProjectKeyFact } from '../../types/project';
import { EditorialRule } from '../common/OrnamentalSvg';
import { AvrButton } from '../common/AvrButton';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { useEnquiry } from '../EnquiryForm/EnquiryContext';

function FactIcon({ icon }: { icon: ProjectKeyFact['icon'] }) {
  const cls = 'h-4 w-4 text-[#A65F45] stroke-[1.5]';
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'road':
      return <Route className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'key':
      return <KeyRound className={cls} />;
    case 'ruler':
      return <Ruler className={cls} />;
    case 'pin':
      return <MapPin className={cls} />;
    case 'layout':
      return <LayoutGrid className={cls} />;
    default:
      return <Home className={cls} />;
  }
}

export function ProjectOverview({ project }: { project: ProjectData }) {
  const { openEnquiry } = useEnquiry();
  const hasOverviewImage = Boolean(project.overviewImage && project.overviewImage.trim().length > 0);
  const hasBrochure = project.brochureAvailable !== false;

  return (
    <section id="overview" className="bg-[#F5F1E9] py-16 md:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Architectural Detail Image */}
          <FadeInSection className="lg:col-span-4">
            <figure className="group overflow-hidden border border-[#D8C8B3] bg-[#FFFFFF]">
              <div className="aspect-[4/3.2] w-full overflow-hidden">
                {hasOverviewImage ? (
                  <ResponsiveImage
                    src={project.overviewImage}
                    alt={`${project.name} architectural detail`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="arch-img-zoom h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#292B27] px-6 text-center">
                    <ResponsiveImage
                      src="/logo/avr-homes-emblem.png"
                      alt="AVR HOMES emblem"
                      loading="lazy"
                      className="h-16 w-16 object-contain"
                    />
                    <p className="mt-3 font-serif text-xl font-light text-[#FFFFFF]">
                      {project.name}
                    </p>
                    <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2E5CE]">
                      Details Available on Enquiry
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="px-4 py-2.5 text-[11px] font-normal tracking-wide text-[#444640] bg-[#FAF8F4] border-t border-[#D8C8B3]/70">
                {!hasOverviewImage
                  ? `${project.name} — Approved visuals awaiting release`
                  : project.overviewImageAuthenticity === 'brochure_elevation'
                    ? `Official ${project.name} brochure elevation`
                    : project.overviewImageAuthenticity === 'brochure_interior_render'
                      ? `Official ${project.name} brochure interior visual`
                      : 'Illustrative architectural detail (concept visual)'}
              </figcaption>
            </figure>
          </FadeInSection>

          {/* Center Overview Editorial Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <RevealText>
              <EditorialRule label={project.overviewKicker} />
            </RevealText>

            <RevealText delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#292B27] leading-[1.12]">
                {project.overviewHeading}
              </h2>
            </RevealText>

            <FadeInSection delay={0.14} className="space-y-3.5 text-[15px] font-normal leading-[1.75] text-[#292B27]/88">
              {project.overviewParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </FadeInSection>

            <FadeInSection delay={0.2} className="pt-3">
              {hasBrochure ? (
                <AvrButton
                  variant="secondary"
                  onClick={() =>
                    openEnquiry({
                      projectSlug: project.slug,
                      projectName: project.name,
                      actionSource: 'brochure_download',
                      originatingPage: `/projects/${project.slug}`,
                    })
                  }
                >
                  <Download className="h-4 w-4 shrink-0" />
                  Download Official {project.name} Brochure (PDF)
                </AvrButton>
              ) : (
                <AvrButton
                  variant="primary"
                  onClick={() =>
                    openEnquiry({
                      projectSlug: project.slug,
                      projectName: project.name,
                      actionSource: 'enquiry',
                      originatingPage: `/projects/${project.slug}`,
                    })
                  }
                >
                  Request Official {project.name} Details
                </AvrButton>
              )}
            </FadeInSection>
          </div>

          {/* Right Key Facts Stack separated by Sand Beige vertical hairline */}
          <FadeInSection delay={0.16} className="lg:col-span-3 lg:border-l lg:border-[#D8C8B3] lg:pl-8">
            <ul className="divide-y divide-[#D8C8B3]/70">
              {project.keyFacts.map((fact) => (
                <li key={fact.label} className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#D8C8B3] bg-[#FAF8F4]">
                    <FactIcon icon={fact.icon} />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-normal text-[#292B27] leading-snug tabular-nums">
                      {fact.label}
                    </p>
                    {fact.sublabel && (
                      <p className="mt-0.5 text-xs font-normal text-[#444640]">{fact.sublabel}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
