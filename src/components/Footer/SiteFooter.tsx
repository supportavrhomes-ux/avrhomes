import { Link } from 'react-router-dom';
import { Globe, Mail, Phone } from 'lucide-react';
import { BrandLogo, SkylineLineArt } from '../common/OrnamentalSvg';
import { SocialMediaGroup } from '../SocialButtons/SocialMediaGroup';
import { CORPORATE_CONFIG, getProjectHref } from '../../config/siteConfig';
import { PROJECT_SUMMARIES } from '../../data/projects/summaries';
import type { ProjectData } from '../../types/project';

interface SiteFooterProps {
  project?: ProjectData;
}

export function SiteFooter({ project }: SiteFooterProps) {
  return (
    <footer className="bg-[#292B27] text-[#F5F1E9] border-t border-[#D8C8B3]/35">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-14 pb-8">
        {/* Top Corporate Identity & Verified Contact Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8 pb-9 border-b border-[#D8C8B3]/25">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 min-w-0">
            <Link
              to="/"
              aria-label="AVR HOMES — Creating Dreams"
              className="inline-flex items-center self-start md:self-center shrink-0"
            >
              <BrandLogo variant="dark" loading="lazy" decoding="async" />
            </Link>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-normal text-[#FFFFFF]/95 min-w-0">
              <div className="inline-flex flex-wrap items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 text-[#E5B869] shrink-0" />
                {CORPORATE_CONFIG.phones.map((phone, idx) => (
                  <span key={phone.href} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span className="text-[#D8C8B3]/50">|</span>}
                    <a href={phone.href} className="hover:text-[#F2E5CE] transition-colors">
                      {phone.display}
                    </a>
                  </span>
                ))}
              </div>

              <a
                href={CORPORATE_CONFIG.emailHref}
                className="inline-flex items-center gap-2.5 hover:text-[#F2E5CE] transition-colors break-all sm:break-normal"
              >
                <Mail className="h-4 w-4 text-[#E5B869] shrink-0" />
                {CORPORATE_CONFIG.email}
              </a>

              <Link
                to="/"
                className="inline-flex items-center gap-2.5 hover:text-[#F2E5CE] transition-colors"
              >
                <Globe className="h-4 w-4 text-[#E5B869] shrink-0" />
                {CORPORATE_CONFIG.websiteDisplay}
              </Link>
            </div>
          </div>

          {/* Expandable Branded Social Media Buttons */}
          <div className="self-start lg:self-center shrink-0">
            <SocialMediaGroup />
          </div>
        </div>

        {/* Ecosystem Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 text-sm">
          <div className="md:col-span-4 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2E5CE]">
              {project ? `${project.name} · AVR HOMES` : `AVR HOMES · Since ${CORPORATE_CONFIG.foundingYear}`}
            </p>
            <p className="text-sm font-normal text-[#F5F1E9]/95 leading-relaxed max-w-sm">
              Trusted Chennai residential builder since {CORPORATE_CONFIG.foundingYear} — crafting
              low-density apartments, independent duplex villas, and clear-title plots.
            </p>
            {project && (
              <Link
                to="/"
                className="inline-block pt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F2E5CE] hover:text-[#FFFFFF] border-b border-[#E5B869] pb-0.5 transition-colors"
              >
                ← Main AVR HOMES Website
              </Link>
            )}
          </div>

          <div className="md:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2E5CE] mb-4">
              All Projects
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-5 gap-y-4">
              {PROJECT_SUMMARIES.map((item) => (
                <Link
                  key={item.slug}
                  to={getProjectHref(item.slug)}
                  className={`group block transition-colors ${
                    project?.slug === item.slug
                      ? 'text-[#FFFFFF]'
                      : 'text-[#FFFFFF]/92 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span
                    className={`block font-serif text-base lg:text-lg font-normal leading-snug ${
                      project?.slug === item.slug
                        ? 'text-[#F2E5CE]'
                        : 'group-hover:text-[#F2E5CE]'
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className="block text-[10px] font-normal uppercase tracking-[0.12em] text-[#F2E5CE]/90 mt-0.5">
                    {item.shortLocation}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Fine Architectural Skyline Drawing */}
        <div className="mx-auto max-w-3xl opacity-65 pt-2">
          <SkylineLineArt className="w-full h-11" stroke="#F2E5CE" />
        </div>

        {/* Quiet Copyright & Legal Bar */}
        <div className="mt-5 pt-5 border-t border-[#D8C8B3]/25 flex flex-col sm:flex-row items-center justify-between gap-y-5 sm:gap-y-3 gap-x-4 text-xs font-normal text-[#F2E5CE]/90 text-center sm:text-left">
          <p>© {new Date().getFullYear()} AVR HOMES · Since {CORPORATE_CONFIG.foundingYear}. All rights reserved. Chennai, India.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-3">
            <Link to="/privacy-policy" className="badgepop-link">
              <span className="badgepop-text">Privacy Policy</span>
              <span className="badgepop-badge" aria-hidden="true">READ NOW</span>
            </Link>
            <span className="text-[#D8C8B3]/40 hidden sm:inline" aria-hidden="true">|</span>
            <p>Official residential project information verified against approved AVR HOMES documentation.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
