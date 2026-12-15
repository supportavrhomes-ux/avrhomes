import { ArrowUpRight, Compass, Download, Home, LayoutGrid } from 'lucide-react';
import type { ProjectData } from '../../types/project';
import { EditorialRule } from '../common/OrnamentalSvg';
import { AvrButton } from '../common/AvrButton';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';
import { useEnquiry } from '../EnquiryForm/EnquiryContext';

export function ApartmentSpecsSection({ project }: { project: ProjectData }) {
  const { openEnquiry } = useEnquiry();
  const configurations = project.apartmentConfigurations;
  const specifications = project.technicalSpecifications;
  const hasConfigurations = Boolean(configurations && configurations.length > 0);
  const hasBrochure = project.brochureAvailable !== false;

  if (!hasConfigurations && !specifications?.length) {
    return null;
  }

  return (
    <section
      id="configurations"
      className="bg-[#FFFFFF] py-16 md:py-24 border-t border-[#D8C8B3] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D8C8B3]">
          <div className="max-w-2xl">
            <RevealText>
              <EditorialRule
                label={
                  hasConfigurations
                    ? 'Configurations & Specifications'
                    : 'Project Specifications'
                }
              />
            </RevealText>
            <RevealText delay={0.08} className="mt-3">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#292B27] leading-tight">
                {hasConfigurations
                  ? `${project.name} Configurations & Specifications`
                  : `${project.name} Technical Specifications`}
              </h2>
            </RevealText>
            <FadeInSection delay={0.14}>
              <p className="mt-2.5 text-sm font-light text-[#5A5C56] leading-relaxed">
                {hasConfigurations
                  ? hasBrochure
                    ? `Verified built-up areas and residential specifications directly from the official ${project.name} project brochure.`
                    : `Verified built-up areas and residential specifications for ${project.name}.`
                  : hasBrochure
                    ? `Verified residential specifications directly from the official ${project.name} project brochure.`
                    : `Verified residential specifications for ${project.name}.`}
              </p>
            </FadeInSection>
          </div>

          {hasBrochure ? (
            <AvrButton
              variant="primary"
              wrapperClassName="self-start md:self-auto"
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
              Download Brochure
            </AvrButton>
          ) : (
            <AvrButton
              variant="primary"
              wrapperClassName="self-start md:self-auto"
              onClick={() =>
                openEnquiry({
                  projectSlug: project.slug,
                  projectName: project.name,
                  actionSource: 'enquiry',
                  originatingPage: `/projects/${project.slug}`,
                })
              }
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </AvrButton>
          )}
        </div>

        {/* Apartment Configuration Cards */}
        {configurations && configurations.length > 0 && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {configurations.map((cfg, idx) => (
              <FadeInSection key={cfg.units} delay={idx * 0.08}>
                <div className="h-full border border-[#D8C8B3] bg-[#F5F1E9] flex flex-col">
                  {cfg.interiorImage && (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#D8C8B3] bg-[#292B27]">
                      <img
                        src={cfg.interiorImage}
                        alt={cfg.interiorTitle ?? `${project.name} ${cfg.units} interior visual`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="arch-img-zoom h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8C8B3]">
                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A65F45]">
                            Unit Series
                          </p>
                          <h3 className="mt-1 font-serif text-3xl font-normal text-[#292B27] tabular-nums">
                            {cfg.units}
                          </h3>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#5A5C56]">
                            Built-up Area
                          </p>
                          <p className="mt-1 font-serif text-3xl font-normal text-[#A65F45] tabular-nums">
                            {cfg.builtUpArea}
                          </p>
                        </div>
                      </div>

                      <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="border border-[#D8C8B3]/80 bg-[#FFFFFF] p-3.5">
                          <dt className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A5C56]">
                            <Home className="h-3.5 w-3.5 text-[#A65F45]" />
                            <span>Type</span>
                          </dt>
                          <dd className="mt-1.5 font-serif text-lg text-[#292B27]">
                            {cfg.bedrooms}
                          </dd>
                        </div>
                        <div className="border border-[#D8C8B3]/80 bg-[#FFFFFF] p-3.5">
                          <dt className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A5C56]">
                            <Compass className="h-3.5 w-3.5 text-[#A65F45]" />
                            <span>Entrance</span>
                          </dt>
                          <dd className="mt-1.5 font-serif text-lg text-[#292B27]">
                            {cfg.entranceFacing}
                          </dd>
                        </div>
                        <div className="border border-[#D8C8B3]/80 bg-[#FFFFFF] p-3.5">
                          <dt className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A5C56]">
                            <LayoutGrid className="h-3.5 w-3.5 text-[#A65F45]" />
                            <span>Balconies</span>
                          </dt>
                          <dd className="mt-1.5 font-serif text-lg text-[#292B27] tabular-nums">
                            {cfg.balconies}
                          </dd>
                        </div>
                        <div className="border border-[#D8C8B3]/80 bg-[#FFFFFF] p-3.5">
                          <dt className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A5C56]">
                            <LayoutGrid className="h-3.5 w-3.5 text-[#A65F45]" />
                            <span>Toilets</span>
                          </dt>
                          <dd className="mt-1.5 font-serif text-lg text-[#292B27] tabular-nums">
                            {cfg.toilets}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        )}

        {/* Technical Specifications Matrix */}
        {specifications && specifications.length > 0 && (
          <FadeInSection delay={0.14} className="mt-12">
            <div className="border border-[#D8C8B3] bg-[#FAF8F4]">
              <div className="px-6 py-4 border-b border-[#D8C8B3] bg-[#F5F1E9] flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-normal text-[#292B27]">
                  {hasBrochure
                    ? 'Technical Specifications & Brochure Details'
                    : 'Technical Specifications & Project Details'}
                </h3>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
                  {hasBrochure ? 'Brochure Verified' : 'Verified Specifications'}
                </span>
              </div>

              <dl className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[#D8C8B3]/60">
                {specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-[#FFFFFF] px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5A5C56]">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-normal text-[#292B27] sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeInSection>
        )}
      </div>
    </section>
  );
}
