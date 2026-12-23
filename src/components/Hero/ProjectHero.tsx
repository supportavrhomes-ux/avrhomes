import { Download, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { ProjectData } from '../../types/project';
import { getProjectAvailabilityStatus } from '../../config/siteConfig';
import { EditorialRule } from '../common/OrnamentalSvg';
import { AvrButton } from '../common/AvrButton';
import { ARCH_EASE, RevealText } from '../common/MotionPrimitives';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { useEnquiry } from '../EnquiryForm/EnquiryContext';

interface ProjectHeroProps {
  project: ProjectData;
  exploreLabel?: string;
}

export function ProjectHero({ project, exploreLabel = 'Explore Project' }: ProjectHeroProps) {
  const { openEnquiry } = useEnquiry();
  const availability = getProjectAvailabilityStatus(project.slug);
  const isReadyToMove = availability === 'READY TO MOVE';
  const isUpcoming = availability === 'UPCOMING';
  const hasHeroImage = Boolean(project.heroImage && project.heroImage.trim().length > 0);
  const hasBrochure = project.brochureAvailable !== false;

  const ribbonToneClass = isReadyToMove
    ? 'avr-status-ribbon-ready'
    : isUpcoming
      ? 'avr-status-ribbon-upcoming'
      : 'avr-status-ribbon-ongoing';

  return (
    <section className="relative overflow-hidden bg-[#292B27] text-[#F5F1E9] border-b border-[#D8C8B3]/25">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Editorial Identity Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <RevealText immediate delay={0.04} className="w-full">
              <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-3">
                <span
                  className={`avr-status-ribbon shrink-0 inline-flex min-h-[30px] items-center rounded-[5px] px-3.5 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] leading-none text-[#FFFFFF] whitespace-nowrap ${ribbonToneClass}`}
                >
                  <span className="relative z-10">{availability}</span>
                </span>
                <div className="min-w-0 max-w-full">
                  <EditorialRule label={project.propertyType} dark />
                </div>
              </div>
            </RevealText>

            <RevealText immediate delay={0.14} className="mt-5">
              <h1 className="font-serif font-light tracking-[0.02em] leading-[0.96] text-[#FFFFFF]">
                <span className="block text-5xl sm:text-6xl md:text-[68px]">
                  {project.displayTop}
                </span>
                <span className="block text-5xl sm:text-6xl md:text-[72px] text-[#F2E5CE] mt-1">
                  {project.displayBottom}
                </span>
                <span className="mt-3 block font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#F2E5CE]/90 leading-snug">
                  {project.propertyType} in {project.shortLocation}
                </span>
              </h1>
            </RevealText>

            <RevealText immediate delay={0.26} className="mt-6">
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#F2E5CE]">
                <MapPin className="h-3.5 w-3.5 text-[#E5B869] shrink-0" />
                <span>{project.location}</span>
              </p>
            </RevealText>

            <RevealText immediate delay={0.34} className="mt-4">
              <p className="font-serif italic font-light text-2xl sm:text-[26px] text-[#F5F1E9] leading-snug max-w-md">
                {project.tagline}
              </p>
            </RevealText>

            {project.heroSubline && (
              <RevealText immediate delay={0.4} className="mt-3">
                <p className="text-sm font-normal text-[#F2E5CE]/90 leading-relaxed max-w-md">
                  {project.heroSubline}
                </p>
              </RevealText>
            )}

            {/* Primary & Secondary Pill Controls */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: ARCH_EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <AvrButton as="a" href="#overview" variant="gold">
                {exploreLabel}
              </AvrButton>

              <AvrButton
                variant="secondary"
                onClick={() =>
                  openEnquiry({
                    projectSlug: project.slug,
                    projectName: project.name,
                    actionSource: 'enquiry',
                    originatingPage: `/projects/${project.slug}`,
                  })
                }
              >
                Enquire Now
              </AvrButton>

              {hasBrochure && (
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
                  Brochure PDF
                </AvrButton>
              )}
            </motion.div>
          </div>

          {/* Right Large Architectural Elevation Plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.16, ease: ARCH_EASE }}
            className="lg:col-span-7"
          >
            <figure className="group overflow-hidden border border-[#D8C8B3]/35 bg-[#1E201D]">
              <div className="aspect-[16/11] sm:aspect-[16/10.5] w-full overflow-hidden">
                {hasHeroImage ? (
                  <ResponsiveImage
                    src={project.heroImage}
                    alt={`${project.name} official architectural building elevation in ${project.location}`}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="arch-img-zoom h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#292B27] via-[#20221E] to-[#171916] px-8 text-center">
                    <ResponsiveImage
                      src="/logo/avr-homes-emblem.png"
                      alt="AVR HOMES approved emblem"
                      className="h-24 w-24 object-contain"
                    />
                    <p className="mt-5 font-serif text-3xl font-light text-[#FFFFFF] tracking-wide">
                      {project.name}
                    </p>
                    <p className="mt-2 text-xs font-medium uppercase tracking-[0.22em] text-[#F2E5CE]">
                      Official Project Elevation &amp; Brochure Forthcoming
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[#1E201D] px-5 py-3 text-[11px] font-normal tracking-[0.12em] text-[#F2E5CE]/90 border-t border-[#D8C8B3]/25">
                <span>
                  {!hasHeroImage
                    ? `AVR HOMES · ${project.name} Portfolio Addition`
                    : project.heroImageAuthenticity === 'brochure_elevation'
                      ? `Official ${project.name} Brochure Elevation`
                      : 'Illustrative Architectural Visual'}
                </span>
                <span className="uppercase tracking-[0.18em] text-[#F2E5CE]">
                  {project.shortLocation}
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
