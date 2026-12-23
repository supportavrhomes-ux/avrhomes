import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Phone } from 'lucide-react';
import { SiteHeader } from '../components/Header/SiteHeader';
import { SiteFooter } from '../components/Footer/SiteFooter';
import { SeoHead } from '../components/SEO/SeoHead';
import { AvrButton } from '../components/common/AvrButton';
import { PROJECT_SUMMARIES } from '../data/projects/summaries';
import { CORPORATE_CONFIG, getProjectHref } from '../config/siteConfig';

export function NotFoundPage() {
  const featured = PROJECT_SUMMARIES.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B27]">
      <SeoHead
        title="Page Not Found | AVR HOMES — Chennai"
        description="The requested AVR HOMES page could not be found. Explore our residential apartments, duplex villas, and plots in Chennai."
        noIndex
      />

      <SiteHeader />

      <main className="flex-1 py-16 md:py-24">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
          <div className="bg-[#FFFFFF] border border-[#D8C8B3] p-8 sm:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F4B32]">
              404 · Page Not Found
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#292B27] leading-tight">
              This page could not be found.
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] font-normal text-[#444640] leading-relaxed max-w-2xl">
              The URL may have changed or been mistyped. Explore our residential apartments and
              independent duplex villas across Chennai below, or return to the AVR HOMES homepage.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AvrButton as="link" to="/" variant="gold">
                <ArrowLeft className="h-4 w-4 shrink-0" />
                Back to AVR HOMES
              </AvrButton>

              <AvrButton as="a" href={CORPORATE_CONFIG.phones[0].href} variant="secondary">
                <Phone className="h-4 w-4 shrink-0" />
                Call {CORPORATE_CONFIG.phones[0].formatted}
              </AvrButton>
            </div>

            <div className="mt-12 pt-8 border-t border-[#D8C8B3]">
              <h2 className="font-serif text-2xl font-normal text-[#292B27]">
                Featured AVR HOMES Projects
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {featured.map((project) => (
                  <Link
                    key={project.slug}
                    to={getProjectHref(project.slug)}
                    className="group flex items-center justify-between border border-[#D8C8B3] bg-[#FAF8F4] px-4 py-3.5 hover:border-[#8F4B32] transition-colors"
                  >
                    <div>
                      <p className="font-serif text-lg font-medium text-[#292B27] group-hover:text-[#8F4B32] transition-colors">
                        {project.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#5A5C56]">
                        {project.shortLocation}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8F4B32] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
