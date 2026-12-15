import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import type { ProjectData } from '../../types/project';
import { SiteHeader } from '../../components/Header/SiteHeader';
import { SiteFooter } from '../../components/Footer/SiteFooter';
import { SeoHead } from '../../components/SEO/SeoHead';
import { PageTransition } from '../../components/common/MotionPrimitives';
import { WhatsAppButton } from '../../components/WhatsAppEnquiry/WhatsAppButton';
import { QualityPolicySection } from '../../components/QualityPolicy/QualityPolicySection';
import { ALL_PROJECTS } from '../../data/projects';
import { CORPORATE_CONFIG, getProjectHref } from '../../config/siteConfig';

interface ProjectPageShellProps {
  project: ProjectData;
  children: ReactNode;
}

export function ProjectPageShell({ project, children }: ProjectPageShellProps) {
  const currentIdx = ALL_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = ALL_PROJECTS[(currentIdx + 1) % ALL_PROJECTS.length];
  const resolvedOgImage =
    project.heroImage && project.heroImage.trim().length > 0
      ? project.heroImage
      : '/images/corporate/hero-cinematic.jpg';

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': project.slug === 'avr-duplex-villa' ? 'Residence' : 'ApartmentComplex',
    name: project.name,
    description: project.seo.description,
    url: `${CORPORATE_CONFIG.mainDomain}/projects/${project.slug}`,
    image: resolvedOgImage,
    address: {
      '@type': 'PostalAddress',
      addressLocality: project.location,
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    provider: {
      '@type': 'RealEstateAgent',
      name: CORPORATE_CONFIG.brandName,
      url: `${CORPORATE_CONFIG.mainDomain}/`,
      telephone: project.brochurePhone
        ? `+91-${project.brochurePhone}`
        : CORPORATE_CONFIG.phones[0].formatted,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B27]">
      <SeoHead
        title={project.seo.title}
        description={project.seo.description}
        canonicalPath={`/projects/${project.slug}`}
        ogImage={resolvedOgImage}
        structuredData={structuredData}
      />

      <SiteHeader project={project} />

      <PageTransition className="flex-1 flex flex-col">
        <main className="flex-1">
          {/* Unified Project Breadcrumb & Quick-Section Bar across all 10 project pages */}
          <div className="bg-[#222420] border-b border-[#D8C8B3]/20 text-[#F2E5CE]">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em]">
                  <li>
                    <Link
                      to="/"
                      className="text-[#F2E5CE]/80 hover:text-[#FFFFFF] transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-[#D8C8B3]/45">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </li>
                  <li>
                    <Link
                      to="/#projects"
                      className="text-[#F2E5CE]/80 hover:text-[#FFFFFF] transition-colors"
                    >
                      Projects
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-[#D8C8B3]/45">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </li>
                  <li aria-current="page" className="text-[#FFFFFF] font-semibold">
                    {project.name}
                  </li>
                </ol>
              </nav>

              <nav
                aria-label={`${project.name} page sections`}
                className="hidden md:flex items-center gap-5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#F2E5CE]/75"
              >
                <a href="#overview" className="hover:text-[#FFFFFF] transition-colors">
                  Overview
                </a>
                {(project.apartmentConfigurations?.length ||
                  project.technicalSpecifications?.length) && (
                  <a href="#configurations" className="hover:text-[#FFFFFF] transition-colors">
                    Specifications
                  </a>
                )}
                <a href="#highlights" className="hover:text-[#FFFFFF] transition-colors">
                  Highlights
                </a>
                {project.gallery.length > 0 && (
                  <a href="#gallery" className="hover:text-[#FFFFFF] transition-colors">
                    Gallery
                  </a>
                )}
                <a href="#floor-plans" className="hover:text-[#FFFFFF] transition-colors">
                  Floor Plans
                </a>
                <a href="#location" className="hover:text-[#FFFFFF] transition-colors">
                  Location
                </a>
                <a href="#contact" className="hover:text-[#FFFFFF] transition-colors">
                  Enquire
                </a>
              </nav>
            </div>
          </div>

          {children}

          {/* Unified AVR HOMES Quality Policy applied to every project page */}
          <QualityPolicySection projectName={project.name} />

          {/* Ecosystem Navigation Bar connecting back to Corporate Site & Next Projects */}
          <section className="bg-[#F5F1E9] border-t border-[#D8C8B3] py-7">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#292B27] hover:text-[#8F4B32] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#8F4B32]" />
                All Projects ({ALL_PROJECTS.length})
              </Link>

              {nextProject && (
                <Link
                  to={getProjectHref(nextProject.slug)}
                  className="inline-flex items-center gap-2.5 text-[#292B27] hover:text-[#8F4B32] transition-colors"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#444640]">
                    Next Project:
                  </span>
                  <span className="font-serif text-xl font-normal">{nextProject.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#8F4B32]" />
                </Link>
              )}
            </div>
          </section>
        </main>
      </PageTransition>

      <SiteFooter project={project} />
      <WhatsAppButton projectName={project.name} variant="floating" />
    </div>
  );
}
