import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { AvrButton } from '../common/AvrButton';
import { PROJECT_SUMMARIES } from '../../data/projects/summaries';
import { getProjectHref, isExternalProjectUrl } from '../../config/siteConfig';
import { useEnquiry } from '../EnquiryForm/EnquiryContext';
import { ResponsiveImage } from '../common/ResponsiveImage';
import type { ProjectData } from '../../types/project';

interface SiteHeaderProps {
  project?: ProjectData;
}

export function SiteHeader({ project }: SiteHeaderProps) {
  const { openEnquiry } = useEnquiry();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setProjectsMenuOpen(false);
    setMobileProjectsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProjectsMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProjectsMenuOpen(false);
        setMobileOpen(false);
        setMobileProjectsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleEnquireClick = () => {
    openEnquiry({
      projectSlug: project ? project.slug : 'corporate',
      projectName: project ? project.name : 'AVR HOMES',
      actionSource: 'enquiry',
      originatingPage: location.pathname,
    });
  };

  const isProjectPage = Boolean(project);
  const isHomePage = location.pathname === '/';
  const isSubPage = !isHomePage;
  const currentHash = location.hash;
  const isHomeActive = isHomePage && (!currentHash || currentHash === '#home');
  const isAboutActive = isHomePage && currentHash === '#about';
  const isProjectsActive = isProjectPage || (isHomePage && currentHash === '#projects');
  const isServicesActive = isHomePage && currentHash === '#services';
  const isJournalActive = isHomePage && currentHash === '#insights';
  const isContactActive = (isHomePage || isProjectPage) && currentHash === '#contact';

  const activeUnderline = 'text-[#A65F45] border-b-[1.5px] border-[#A65F45] pb-0.5';

  return (
    <header className="sticky top-0 z-40 bg-[#F5F1E9]/95 backdrop-blur-md border-b border-[#D8C8B3]">
      <div className="mx-auto max-w-[1440px] flex items-center justify-between gap-2 sm:gap-5 lg:gap-6 xl:gap-8 px-3 sm:px-7 lg:px-10 xl:px-14 h-[80px] sm:h-[88px] lg:h-[96px]">
        {/* Left — Complete AVR HOMES Brand Identity (Emblem Left + Centred Wordmark/Tagline Right) */}
        <Link
          to="/"
          aria-label="AVR HOMES — Creating Dreams"
          className="inline-flex items-center gap-[24px] sm:gap-[40px] xl:gap-[60px] shrink-0"
        >
          <span className="inline-flex items-center shrink-0">
            <ResponsiveImage
              src="/logo/avr-homes-header-logo.png"
              alt="AVR HOMES emblem"
              width={487}
              height={380}
              loading="eager"
              decoding="async"
              className="h-[44px] sm:h-[58px] lg:h-[66px] w-auto max-w-none object-contain shrink-0 block select-none"
            />
          </span>
          <span className="flex flex-col items-center justify-center text-center leading-none">
            <span className="text-center pl-[0.11em] sm:pl-[0.14em] font-serif text-[15px] sm:text-[21px] lg:text-[24px] xl:text-[26px] font-medium uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#292B27] leading-[0.95] whitespace-nowrap">
              AVR HOMES
            </span>
            <span className="-mt-0.5 w-full text-center pl-[0.05em] font-serif italic text-[10.5px] sm:text-[13px] lg:text-[14px] font-normal tracking-[0.05em] text-[#A65F45] leading-none whitespace-nowrap">
              Creating Dreams
            </span>
          </span>
        </Link>

        {/* Centre — Balanced Architectural Desktop Navigation */}
        <nav
          className="avr-nav-menu hidden lg:flex items-center gap-1 xl:gap-3.5 font-sans text-[11.5px] xl:text-[12px] font-medium uppercase tracking-[0.16em] text-[#292B27]"
          aria-label="Primary navigation"
        >
          {isSubPage ? (
            <Link to="/" className="avr-nav-link whitespace-nowrap shrink-0">
              <span>Home</span>
            </Link>
          ) : (
            <a
              href="#home"
              aria-current={isHomeActive ? 'page' : undefined}
              className="avr-nav-link whitespace-nowrap shrink-0"
            >
              <span className={isHomeActive ? activeUnderline : undefined}>Home</span>
            </a>
          )}

          {isSubPage ? (
            <Link to="/#about" className="avr-nav-link whitespace-nowrap shrink-0">
              <span>About</span>
            </Link>
          ) : (
            <a href="#about" className="avr-nav-link whitespace-nowrap shrink-0">
              <span className={isAboutActive ? activeUnderline : undefined}>About</span>
            </a>
          )}

          {/* Projects Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProjectsMenuOpen((v) => !v)}
              aria-expanded={projectsMenuOpen}
              aria-haspopup="true"
              className="avr-nav-link gap-1.5 uppercase tracking-[0.18em] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className={isProjectsActive ? activeUnderline : undefined}>Projects</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  projectsMenuOpen ? 'rotate-180 text-[#A65F45]' : ''
                }`}
              />
            </button>

            {projectsMenuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[580px] bg-[#FAF8F4] border border-[#D8C8B3] p-5 shadow-lg grid grid-cols-2 gap-x-6 gap-y-1">
                {isSubPage ? (
                  <Link
                    to="/#projects"
                    onClick={() => setProjectsMenuOpen(false)}
                    className="col-span-2 mb-1 pb-2.5 border-b border-[#D8C8B3] flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32] hover:text-[#292B27] transition-colors"
                  >
                    <span>All Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                ) : (
                  <a
                    href="#projects"
                    onClick={() => setProjectsMenuOpen(false)}
                    className="col-span-2 mb-1 pb-2.5 border-b border-[#D8C8B3] flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32] hover:text-[#292B27] transition-colors"
                  >
                    <span>All Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                )}
                {PROJECT_SUMMARIES.map((item) => {
                  const href = getProjectHref(item.slug);
                  const external = isExternalProjectUrl(item.slug);
                  const isCurrentProject = project?.slug === item.slug;
                  const content = (
                    <div
                      className={`flex items-center justify-between gap-2 py-2.5 border-b transition-colors ${
                        isCurrentProject
                          ? 'border-[#A65F45]'
                          : 'border-[#D8C8B3]/60 group-hover:border-[#A65F45]'
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`block font-serif text-lg font-normal normal-case tracking-[0.02em] transition-colors ${
                            isCurrentProject
                              ? 'text-[#8F4B32]'
                              : 'text-[#292B27] group-hover:text-[#8F4B32]'
                          }`}
                        >
                          {item.name}
                        </span>
                        <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#444640] truncate mt-0.5">
                          {item.propertyType} · {item.shortLocation}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 text-[#A65F45] transition-opacity shrink-0 ${
                          isCurrentProject ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      />
                    </div>
                  );

                  return external ? (
                    <a key={item.slug} href={href} className="group block">
                      {content}
                    </a>
                  ) : (
                    <Link
                      key={item.slug}
                      to={href}
                      aria-current={isCurrentProject ? 'page' : undefined}
                      className="group block"
                    >
                      {content}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setProjectsMenuOpen(false);
                    openEnquiry({
                      projectSlug: 'plots',
                      projectName: 'Residential Plots Across Chennai',
                      actionSource: 'enquiry',
                      originatingPage: location.pathname,
                    });
                  }}
                  className="col-span-2 mt-2 pt-3 border-t border-[#D8C8B3] flex items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <div>
                    <span className="block font-serif text-lg font-normal normal-case tracking-[0.02em] text-[#292B27] group-hover:text-[#8F4B32] transition-colors">
                      Plots Across Chennai
                    </span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#444640] mt-0.5">
                      Clear-Title Residential Plots · Direct Consultation
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8F4B32] shrink-0" />
                </button>
              </div>
            )}
          </div>

          {isSubPage ? (
            <Link to="/#services" className="avr-nav-link whitespace-nowrap shrink-0">
              <span>Services</span>
            </Link>
          ) : (
            <a href="#services" className="avr-nav-link whitespace-nowrap shrink-0">
              <span className={isServicesActive ? activeUnderline : undefined}>Services</span>
            </a>
          )}

          {isSubPage ? (
            <Link to="/#insights" className="avr-nav-link whitespace-nowrap shrink-0">
              <span>Journal</span>
            </Link>
          ) : (
            <a href="#insights" className="avr-nav-link whitespace-nowrap shrink-0">
              <span className={isJournalActive ? activeUnderline : undefined}>Journal</span>
            </a>
          )}

          {isSubPage && !isProjectPage ? (
            <Link to="/#contact" className="avr-nav-link whitespace-nowrap shrink-0">
              <span>Contact</span>
            </Link>
          ) : (
            <a href="#contact" className="avr-nav-link whitespace-nowrap shrink-0">
              <span className={isContactActive ? activeUnderline : undefined}>Contact</span>
            </a>
          )}
        </nav>

        {/* Right — Golden Enquire Now CTA (matching Explore Projects) + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <AvrButton
            variant="gold"
            size="compact"
            onClick={handleEnquireClick}
            className="!min-h-[40px] sm:!min-h-[46px] !px-3.5 sm:!px-6 !text-[12px] sm:!text-[14px]"
          >
            Enquire Now
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
          </AvrButton>

          <button
            type="button"
            onClick={() =>
              setMobileOpen((open) => {
                if (open) setMobileProjectsOpen(false);
                return !open;
              })
            }
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-[40px] w-[40px] sm:h-[42px] sm:w-[42px] items-center justify-center border border-[#D8C8B3] text-[#292B27] hover:border-[#A65F45] hover:text-[#A65F45] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer — Matches Desktop Primary Navigation & Hierarchy */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F5F1E9] border-t border-[#D8C8B3] px-5 sm:px-6 py-4 max-h-[calc(100vh-80px)] overflow-y-auto overflow-x-hidden">
          <nav
            aria-label="Mobile primary navigation"
            className="avr-nav-menu flex flex-col divide-y divide-[#D8C8B3]/60 text-xs font-medium uppercase tracking-[0.18em] text-[#292B27]"
          >
            {isSubPage ? (
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span>Home</span>
              </Link>
            ) : (
              <a
                href="#home"
                aria-current={isHomeActive ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span className={isHomeActive ? activeUnderline : undefined}>Home</span>
              </a>
            )}

            {isSubPage ? (
              <Link
                to="/#about"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span>About</span>
              </Link>
            ) : (
              <a
                href="#about"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span className={isAboutActive ? activeUnderline : undefined}>About</span>
              </a>
            )}

            {/* Collapsible Projects Submenu matching Desktop Projects Dropdown */}
            <div className="flex flex-col">
              <button
                type="button"
                onClick={() => setMobileProjectsOpen((v) => !v)}
                aria-expanded={mobileProjectsOpen}
                aria-controls="mobile-projects-submenu"
                className="avr-nav-link w-full justify-between !px-2 py-3.5 uppercase tracking-[0.18em] cursor-pointer"
              >
                <span className={isProjectsActive ? activeUnderline : undefined}>Projects</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                    mobileProjectsOpen ? 'rotate-180 text-[#A65F45]' : ''
                  }`}
                />
              </button>

              {mobileProjectsOpen && (
                <div
                  id="mobile-projects-submenu"
                  className="mb-2 ml-3 pl-4 border-l border-[#D8C8B3] flex flex-col divide-y divide-[#D8C8B3]/40"
                >
                  {isSubPage ? (
                    <Link
                      to="/#projects"
                      onClick={() => {
                        setMobileProjectsOpen(false);
                        setMobileOpen(false);
                      }}
                      className="py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F4B32] hover:text-[#292B27] transition-colors"
                    >
                      All Projects
                    </Link>
                  ) : (
                    <a
                      href="#projects"
                      onClick={() => {
                        setMobileProjectsOpen(false);
                        setMobileOpen(false);
                      }}
                      className="py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F4B32] hover:text-[#292B27] transition-colors"
                    >
                      All Projects
                    </a>
                  )}

                  {PROJECT_SUMMARIES.map((item) => {
                    const href = getProjectHref(item.slug);
                    const external = isExternalProjectUrl(item.slug);
                    const isCurrentProject = project?.slug === item.slug;
                    const linkClass = `py-2.5 text-sm font-normal normal-case tracking-[0.02em] transition-colors ${
                      isCurrentProject
                        ? 'text-[#8F4B32] font-medium'
                        : 'text-[#292B27] hover:text-[#8F4B32]'
                    }`;

                    return external ? (
                      <a
                        key={item.slug}
                        href={href}
                        onClick={() => {
                          setMobileProjectsOpen(false);
                          setMobileOpen(false);
                        }}
                        className={linkClass}
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        key={item.slug}
                        to={href}
                        aria-current={isCurrentProject ? 'page' : undefined}
                        onClick={() => {
                          setMobileProjectsOpen(false);
                          setMobileOpen(false);
                        }}
                        className={linkClass}
                      >
                        {item.name}
                      </Link>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      setMobileProjectsOpen(false);
                      setMobileOpen(false);
                      openEnquiry({
                        projectSlug: 'plots',
                        projectName: 'Residential Plots Across Chennai',
                        actionSource: 'enquiry',
                        originatingPage: location.pathname,
                      });
                    }}
                    className="py-2.5 text-left text-sm font-normal normal-case tracking-[0.02em] text-[#292B27] hover:text-[#8F4B32] transition-colors cursor-pointer"
                  >
                    Plots Across Chennai
                  </button>
                </div>
              )}
            </div>

            {isSubPage ? (
              <Link
                to="/#services"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span>Services</span>
              </Link>
            ) : (
              <a
                href="#services"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span className={isServicesActive ? activeUnderline : undefined}>Services</span>
              </a>
            )}

            {isSubPage ? (
              <Link
                to="/#insights"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span>Journal</span>
              </Link>
            ) : (
              <a
                href="#insights"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span className={isJournalActive ? activeUnderline : undefined}>Journal</span>
              </a>
            )}

            {isSubPage && !isProjectPage ? (
              <Link
                to="/#contact"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span>Contact</span>
              </Link>
            ) : (
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="avr-nav-link w-full justify-between !px-2 py-3.5"
              >
                <span className={isContactActive ? activeUnderline : undefined}>Contact</span>
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
