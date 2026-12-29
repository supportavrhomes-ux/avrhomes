import { Download, Phone } from 'lucide-react';
import type { ProjectData } from '../../types/project';
import { useEnquiry } from './EnquiryContext';
import { CORPORATE_CONFIG } from '../../config/siteConfig';
import { AvrButton } from '../common/AvrButton';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { WhatsAppButton } from '../WhatsAppEnquiry/WhatsAppButton';

export function ProjectCtaBand({
  project,
  hideBrochureButton = false,
}: {
  project: ProjectData;
  hideBrochureButton?: boolean;
}) {
  const { openEnquiry } = useEnquiry();
  const phoneDisplay = project.brochurePhone || CORPORATE_CONFIG.phones[0].display;
  const hasBackdropImage = Boolean(project.ctaBackdropImage && project.ctaBackdropImage.trim().length > 0);
  const hasBrochure = project.brochureAvailable !== false;

  const useContainFit = project.ctaBackdropFit === 'contain';
  const objectPositionClass = project.ctaBackdropObjectPositionClass || 'object-center';
  const backdropAlt =
    project.ctaBackdropAlt || `${project.name} architectural elevation — AVR HOMES`;

  return (
    <section
      id="contact"
      className="bg-[#EAE1D3]/45 border-t border-[#D8C8B3] scroll-mt-20 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FadeInSection>
          <div className="group border border-[#D8C8B3] bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Interior Architectural Image / Official Project Visual */}
            <div
              className={`relative lg:col-span-4 min-h-[240px] overflow-hidden bg-[#292B27] ${
                useContainFit ? 'flex items-center justify-center' : ''
              }`}
            >
              {hasBackdropImage ? (
                <ResponsiveImage
                  src={project.ctaBackdropImage}
                  alt={backdropAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={
                    useContainFit
                      ? `arch-img-zoom w-full h-auto max-h-[420px] lg:max-h-none lg:absolute lg:inset-0 lg:h-full lg:w-full object-contain ${objectPositionClass}`
                      : `arch-img-zoom h-full w-full object-cover ${objectPositionClass}`
                  }
                />
              ) : (
                <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#292B27] via-[#222420] to-[#171916] p-8 text-center">
                  <ResponsiveImage
                    src="/logo/avr-homes-emblem.png"
                    alt="AVR HOMES emblem"
                    loading="lazy"
                    className="h-16 w-16 object-contain"
                  />
                  <p className="mt-4 font-serif text-2xl font-light text-[#FFFFFF]">
                    {project.name}
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2E5CE]">
                    AVR HOMES · Since {CORPORATE_CONFIG.foundingYear}
                  </p>
                </div>
              )}
            </div>

            {/* Center Project Enquiry Headline */}
            <div className="lg:col-span-5 px-7 py-9 lg:px-10 lg:py-12 lg:border-r lg:border-[#D8C8B3] flex flex-col justify-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F4B32]">
                Private Consultation &amp; Site Visit
              </p>
              <RevealText delay={0.06} className="mt-2">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#292B27] leading-[1.08]">
                  Enquire About{' '}
                  <span className="block text-[#8F4B32] mt-1">{project.ctaHeading}</span>
                </h2>
              </RevealText>
              <p className="mt-4 text-sm font-normal text-[#444640] leading-relaxed">
                {project.ctaSubtext}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#292B27] tabular-nums">
                <Phone className="h-3.5 w-3.5 text-[#8F4B32]" />
                Direct Sales Desk:{' '}
                <a
                  href={`tel:+91${phoneDisplay}`}
                  className="border-b border-[#D8C8B3] hover:border-[#8F4B32] hover:text-[#8F4B32] transition-colors"
                >
                  +91 {phoneDisplay}
                </a>
              </p>
            </div>

            {/* Right Pill Action Controls */}
            <div className="lg:col-span-3 px-7 pb-9 lg:px-8 lg:py-12 flex flex-col justify-center gap-3.5 bg-[#FAF8F4]">
              <AvrButton
                variant="primary"
                fullWidth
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

              {hasBrochure && !hideBrochureButton && (
                <AvrButton
                  variant="secondary"
                  fullWidth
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
              )}

              <WhatsAppButton
                projectName={project.name}
                variant="outline"
                className="w-full"
              />
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
