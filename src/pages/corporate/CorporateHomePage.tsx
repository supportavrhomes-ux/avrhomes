import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  Download,
  Home,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SiteHeader } from '../../components/Header/SiteHeader';
import { SiteFooter } from '../../components/Footer/SiteFooter';
import { SeoHead } from '../../components/SEO/SeoHead';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { CustomerReviews } from '../../components/CustomerReviews/CustomerReviews';
import { WhatsAppButton } from '../../components/WhatsAppEnquiry/WhatsAppButton';
import { EditorialRule } from '../../components/common/OrnamentalSvg';
import { AvrButton } from '../../components/common/AvrButton';
import {
  ARCH_EASE,
  AnimatedCounter,
  FadeInSection,
  PageTransition,
  RevealText,
} from '../../components/common/MotionPrimitives';
import { useEnquiry } from '../../components/EnquiryForm/EnquiryContext';
import { ALL_PROJECTS } from '../../data/projects';
import {
  CORPORATE_ABOUT,
  CORPORATE_INSIGHTS,
  CORPORATE_SERVICES,
  WHY_CHOOSE_AVR,
  type CorporateInsight,
  type WhyChooseItem,
} from '../../data/corporate';
import { CORPORATE_CONFIG, getProjectHref } from '../../config/siteConfig';

function WhyIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  const cls = 'h-6 w-6 text-[#8F4B32] stroke-[1.45]';
  switch (icon) {
    case 'award':
      return <Award className={cls} />;
    case 'pin':
      return <MapPin className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'leaf':
      return <Leaf className={cls} />;
    default:
      return <Home className={cls} />;
  }
}

export function CorporateHomePage() {
  const { openEnquiry } = useEnquiry();
  const [activeInsight, setActiveInsight] = useState<CorporateInsight | null>(null);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: CORPORATE_CONFIG.brandName,
    url: `${CORPORATE_CONFIG.mainDomain}/`,
    email: CORPORATE_CONFIG.email,
    telephone: CORPORATE_CONFIG.phones.map((p) => p.formatted),
    foundingDate: String(CORPORATE_CONFIG.foundingYear),
    areaServed: CORPORATE_CONFIG.chennaiFootprintAreas.map((name) => ({
      '@type': 'Place',
      name: `${name}, Chennai`,
    })),
    sameAs: CORPORATE_CONFIG.socials.map((s) => s.href),
    description: `${CORPORATE_CONFIG.companyDescription} Residential plots also available across Chennai.`,
  };

  return (
    <>
      <SeoHead
        title="AVR HOMES — Creating Dreams Since 2011 | Flats, Duplex Villas & Plots in Chennai"
        description={`${CORPORATE_CONFIG.companyDescription} Trusted residential developer in Chennai since 2011, also offering plots across Chennai.`}
        canonicalPath="/"
        ogImage="/images/corporate/hero-cinematic.jpg"
        structuredData={structuredData}
      />

      <div id="home" className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B27]">
        {/* Header with Approved AVR HOMES Logo */}
        <SiteHeader />

        <PageTransition className="flex-1 flex flex-col">
          <main className="flex-1">
            {/* 1. Architectural Hero — Full-bleed Twilight Residential Background */}
            <section className="relative overflow-hidden bg-[#18202C] text-[#F5F1E9] border-b border-[#D8C8B3]/30">
              <div className="absolute inset-0">
                <img
                  src="/assets/aistudio/image_e821907a.png"
                  alt="Luxury twilight residential architecture overlooking tranquil waters — AVR HOMES"
                  width={1554}
                  height={1012}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[76%_54%] sm:object-[72%_52%] lg:object-[center_52%] select-none"
                />

                {/* Subtle directional scrim keeping left sky dark for legible copy while preserving the right-side residence */}
                <div
                  className="absolute inset-0 sm:hidden pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,21,32,0.74) 0%, rgba(19,25,36,0.58) 58%, rgba(19,24,31,0.34) 100%)',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="hidden sm:block absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(96deg, rgba(14,20,32,0.76) 0%, rgba(18,24,35,0.52) 44%, rgba(20,25,33,0.16) 72%, rgba(20,25,33,0.04) 100%)',
                  }}
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] xl:min-h-[780px] flex items-center py-20 md:py-24">
                <div className="max-w-xl lg:max-w-2xl">
                  <RevealText immediate delay={0.05}>
                    <EditorialRule label="AVR HOMES · Chennai · Since 2011" dark />
                  </RevealText>

                  <div className="mt-6 font-serif font-light leading-[1.12] tracking-[0.02em]">
                    <RevealText immediate delay={0.14}>
                      <h1 className="pb-2 text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-light text-[#FFFFFF]">
                        <span className="block">Building Aspirations.</span>
                        <span className="block italic text-[#F2E5CE] mt-1">Delivering Value.</span>
                      </h1>
                    </RevealText>
                  </div>

                  <RevealText immediate delay={0.28} className="mt-6">
                    <p className="text-base sm:text-[17px] font-normal text-[#F5F1E9]/95 leading-[1.75] max-w-xl">
                      {CORPORATE_CONFIG.companyDescription} Also offering residential plots across Chennai.
                    </p>
                  </RevealText>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.42, ease: ARCH_EASE }}
                    className="mt-10 flex flex-wrap items-center gap-4"
                  >
                    <AvrButton as="a" href="#projects" variant="gold">
                      Explore Projects
                    </AvrButton>

                    <AvrButton
                      variant="gold"
                      onClick={() =>
                        openEnquiry({
                          projectSlug: 'corporate',
                          projectName: 'AVR HOMES',
                          actionSource: 'enquiry',
                          originatingPage: '/',
                        })
                      }
                    >
                      Enquire Now
                    </AvrButton>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* 2. Featured Portfolio — All Projects, Ongoing Residential Projects & Plots Across Chennai */}
            <section id="projects" className="bg-[#F5F1E9] py-20 md:py-28 scroll-mt-20">
              <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
                <div className="pb-10 border-b border-[#D8C8B3]">
                  <div className="max-w-2xl">
                    <RevealText>
                      <EditorialRule label="AVR HOMES Portfolio · Since 2011" />
                    </RevealText>
                    <RevealText delay={0.08} className="mt-3">
                      <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light text-[#292B27] leading-[1.08]">
                        All Projects
                      </h2>
                    </RevealText>
                    <p className="mt-3 text-sm sm:text-[15px] font-normal text-[#444640] leading-relaxed">
                      Spacious, well-planned architectural designs — apartments, independent duplex villas,
                      and residential plots across Chennai.
                    </p>
                  </div>
                </div>

                {/* Residential Projects Grid — Increased Scale (3-Column Large Imagery Showcase) */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10 lg:gap-x-8 lg:gap-y-12">
                  {ALL_PROJECTS.map((project, idx) => (
                    <FadeInSection
                      key={project.slug}
                      delay={Math.min(idx * 0.05, 0.25)}
                      className="relative hover:z-10 focus-within:z-10"
                    >
                      <ProjectCard project={project} />
                    </FadeInSection>
                  ))}
                </div>

                {/* Dedicated Plots Across Chennai Showcase Band */}
                <FadeInSection delay={0.12} className="mt-14">
                    <div className="border border-[#D8C8B3] bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      <div className="lg:col-span-5 bg-[#292B27] text-[#F5F1E9] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D8C8B3]/25">
                        <div>
                          <EditorialRule label="Land & Plots Offering" dark />
                          <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-light text-[#FFFFFF] leading-tight">
                            Residential Plots{' '}
                            <span className="italic text-[#F2E5CE]">Across Chennai</span>
                          </h3>
                          <p className="mt-3 text-sm font-normal text-[#F2E5CE]/90 leading-relaxed">
                            In addition to spacious 2, 3 &amp; 4 BHK flats and duplex villas, AVR HOMES
                            assists families and investors with clear-title residential plots across
                            established and emerging Chennai localities.
                          </p>
                        </div>

                        <div className="mt-7 pt-5 border-t border-[#D8C8B3]/20 flex flex-wrap gap-3">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F2E5CE]">
                            <ShieldCheck className="h-4 w-4 text-[#E5B869]" />
                            Clear Title &amp; Documentation
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F2E5CE]">
                            <Compass className="h-4 w-4 text-[#E5B869]" />
                            Chennai Growth Corridors
                          </span>
                        </div>
                      </div>

                      <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between bg-[#FAF8F4]">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F4B32]">
                            Direct Consultation for Current Plot Availability
                          </p>
                          <p className="mt-3 text-[15px] font-normal text-[#292B27]/88 leading-relaxed">
                            Connect directly with our Chennai sales desk for verified plot locations,
                            dimensions, road access, and documentation details tailored to your
                            requirements.
                          </p>
                          <p className="mt-3 text-xs font-medium text-[#444640]">
                            Serving homebuyers across {CORPORATE_CONFIG.chennaiFootprintAreas.join(', ')}, and wider Chennai.
                          </p>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-3.5">
                          <AvrButton
                            variant="gold"
                            onClick={() =>
                              openEnquiry({
                                projectSlug: 'plots',
                                projectName: 'Residential Plots Across Chennai',
                                actionSource: 'enquiry',
                                originatingPage: '/',
                              })
                            }
                          >
                            Enquire About Plots
                            <ArrowUpRight className="h-4 w-4 shrink-0" />
                          </AvrButton>

                          <WhatsAppButton
                            projectName="Residential Plots Across Chennai"
                            variant="outline"
                          />
                        </div>
                      </div>
                    </div>
                  </FadeInSection>
              </div>
            </section>

            {/* 3. About AVR HOMES (Our Legacy Since 2011) & Animated Milestones Band */}
            <section
              id="about"
              className="bg-[#292B27] text-[#F5F1E9] border-y border-[#D8C8B3]/25 py-20 md:py-28 scroll-mt-20"
            >
              <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Architectural Line Study */}
                  <FadeInSection className="hidden lg:block lg:col-span-3 pt-2" y={14}>
                    <svg viewBox="0 0 260 160" fill="none" className="w-full h-auto opacity-75" aria-hidden="true">
                      <g stroke="#F2E5CE" strokeWidth="0.95" strokeOpacity="0.65">
                        <rect x="20" y="54" width="66" height="90" />
                        <line x1="20" y1="74" x2="86" y2="74" />
                        <line x1="20" y1="96" x2="86" y2="96" />
                        <line x1="20" y1="118" x2="86" y2="118" />
                        <rect x="86" y="24" width="84" height="120" />
                        <line x1="86" y1="48" x2="170" y2="48" />
                        <line x1="86" y1="74" x2="170" y2="74" />
                        <line x1="86" y1="100" x2="170" y2="100" />
                        <line x1="86" y1="126" x2="170" y2="126" />
                        <rect x="170" y="64" width="64" height="80" />
                        <line x1="10" y1="144" x2="250" y2="144" />
                      </g>
                    </svg>
                  </FadeInSection>

                  {/* Center Legacy Heading */}
                  <div className="lg:col-span-4 lg:border-r lg:border-[#D8C8B3]/25 lg:pr-10">
                    <RevealText>
                      <EditorialRule label={CORPORATE_ABOUT.kicker} dark />
                    </RevealText>
                    <RevealText delay={0.08} className="mt-3">
                      <h2 className="font-serif text-4xl sm:text-[44px] font-light text-[#FFFFFF] leading-[1.1]">
                        {CORPORATE_ABOUT.heading}
                      </h2>
                    </RevealText>
                  </div>

                  {/* Right Corporate Story */}
                  <FadeInSection
                    delay={0.14}
                    className="lg:col-span-5 space-y-4 text-[15px] font-normal text-[#F5F1E9]/92 leading-[1.8]"
                  >
                    <p>{CORPORATE_ABOUT.summary}</p>
                    <p className="text-[#F2E5CE]/90">{CORPORATE_ABOUT.extended}</p>
                  </FadeInSection>
                </div>

                {/* Animated Milestones Strip */}
                <FadeInSection delay={0.14}>
                  <div
                    aria-label="AVR HOMES key milestones"
                    className="mt-14 md:mt-16 pt-10 md:pt-12 border-t border-[#D8C8B3]/25 grid grid-cols-1 md:grid-cols-3 divide-y divide-[#D8C8B3]/20 md:divide-y-0 md:divide-x md:divide-[#D8C8B3]/25"
                  >
                    {CORPORATE_CONFIG.stats.map((stat) => (
                      <div
                        key={stat.id}
                        className="py-7 first:pt-0 last:pb-0 md:py-0 md:px-7 lg:px-10 first:md:pl-0 last:md:pr-0 min-w-0 flex flex-col"
                      >
                        <p className="font-serif text-[48px] sm:text-[52px] md:text-[50px] lg:text-[60px] font-light leading-none tracking-[0.01em] text-[#F2E5CE] tabular-nums">
                          <AnimatedCounter
                            target={stat.target}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                            format={stat.format}
                            durationMs={stat.durationMs}
                          />
                        </p>
                        <span
                          className="mt-4 h-[1px] w-8 bg-[#C87D55]/70"
                          aria-hidden="true"
                        />
                        <h3 className="mt-3.5 text-[11px] lg:text-xs font-semibold text-[#FFFFFF] uppercase tracking-[0.16em] lg:tracking-[0.2em] leading-snug">
                          {stat.label}
                        </h3>
                        <p className="mt-2.5 text-[13px] lg:text-sm font-normal text-[#F2E5CE]/85 leading-[1.65] max-w-md md:max-w-[300px]">
                          {stat.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </FadeInSection>
              </div>
            </section>

            {/* 4. Why Choose AVR HOMES — Minimal Architectural 6-Column Strip */}
            <section id="why-avr" className="bg-[#F5F1E9] py-20 md:py-28 scroll-mt-20">
              <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
                <div className="text-center max-w-2xl mx-auto">
                  <RevealText>
                    <EditorialRule label="Our Philosophy" centered />
                  </RevealText>
                  <RevealText delay={0.08} className="mt-3">
                    <h2 className="font-serif text-4xl sm:text-[46px] font-light text-[#292B27] leading-tight">
                      Why AVR Homes
                    </h2>
                  </RevealText>
                </div>

                <FadeInSection delay={0.14}>
                  <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-0 lg:divide-x lg:divide-[#D8C8B3]">
                    {WHY_CHOOSE_AVR.map((item) => (
                      <div
                        key={item.title}
                        className="lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col items-start sm:items-center sm:text-center"
                      >
                        <WhyIcon icon={item.icon} />
                        <h3 className="mt-4 font-serif text-xl font-medium text-[#292B27] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs font-normal text-[#444640] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </FadeInSection>
              </div>
            </section>

            {/* 5. Services Section — Secondary Warm Sand Surface */}
            <section
              id="services"
              className="bg-[#EAE1D3]/45 py-20 md:py-28 border-y border-[#D8C8B3] scroll-mt-20"
            >
              <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div>
                    <RevealText>
                      <EditorialRule label="Our Craft" />
                    </RevealText>
                    <RevealText delay={0.08} className="mt-3">
                      <h2 className="font-serif text-4xl sm:text-[46px] font-light text-[#292B27] leading-tight">
                        End-to-End Residential Development
                      </h2>
                    </RevealText>
                  </div>
                  <FadeInSection delay={0.14}>
                    <p className="text-sm font-normal text-[#444640] max-w-md leading-relaxed">
                      From apartments and duplex villas to residential plots across Chennai — backed by
                      clear documentation and dependable construction standards.
                    </p>
                  </FadeInSection>
                </div>

                <FadeInSection delay={0.16}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D8C8B3] bg-[#F5F1E9]">
                    {CORPORATE_SERVICES.map((service) => (
                      <div
                        key={service.number}
                        className="p-7 sm:p-8 border-r border-b border-[#D8C8B3] flex flex-col justify-between hover:bg-[#FFFFFF] transition-colors duration-300"
                      >
                        <div>
                          <span className="font-serif text-3xl font-normal text-[#8F4B32] tabular-nums">
                            {service.number}
                          </span>
                          <h3 className="mt-4 font-serif text-2xl font-normal text-[#292B27] leading-snug">
                            {service.title}
                          </h3>
                          <p className="mt-3 text-sm font-normal text-[#444640] leading-[1.7]">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </FadeInSection>
              </div>
            </section>

            {/* 6. Journal / Insights & Articles Section */}
            <section id="insights" className="bg-[#F5F1E9] py-20 md:py-28 scroll-mt-20">
              <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div>
                    <RevealText>
                      <EditorialRule label="Journal & Guides" />
                    </RevealText>
                    <RevealText delay={0.08} className="mt-3">
                      <h2 className="font-serif text-4xl sm:text-[46px] font-light text-[#292B27] leading-tight">
                        Chennai Homebuyer Perspectives
                      </h2>
                    </RevealText>
                  </div>
                  <FadeInSection delay={0.14}>
                    <p className="text-sm font-normal text-[#444640] max-w-md leading-relaxed">
                      Practical architectural perspectives on West Chennai connectivity, spacious
                      apartment designs, and red-brick duplex villa living.
                    </p>
                  </FadeInSection>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                  {CORPORATE_INSIGHTS.map((article, idx) => (
                    <FadeInSection key={article.id} delay={idx * 0.08}>
                      <article className="h-full bg-[#FFFFFF] border border-[#D8C8B3] p-7 flex flex-col justify-between hover:border-[#8F4B32] transition-colors duration-500">
                        <div>
                          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32]">
                            <span>{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#444640]">{article.readTime}</span>
                          </div>
                          <h3 className="mt-3 font-serif text-2xl sm:text-[26px] font-normal text-[#292B27] leading-snug">
                            {article.title}
                          </h3>
                          <p className="mt-3 text-sm font-normal text-[#444640] leading-[1.7]">
                            {article.excerpt}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#D8C8B3]/70 flex flex-wrap items-center justify-between gap-3">
                          <AvrButton
                            variant="secondary"
                            size="compact"
                            onClick={() => setActiveInsight(article)}
                          >
                            <BookOpen className="h-4 w-4 shrink-0" />
                            Read Guide
                          </AvrButton>
                          <Link
                            to={getProjectHref(article.relatedProjectSlug)}
                            className="text-xs font-medium text-[#444640] hover:text-[#8F4B32] transition-colors"
                          >
                            {article.relatedProjectName} →
                          </Link>
                        </div>
                      </article>
                    </FadeInSection>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. Verified Google Customer Reviews & WhatsApp Assistance */}
            <CustomerReviews />

            {/* 8. Our Presence in Chennai & Contact Band */}
            <section
              id="contact"
              className="bg-[#EAE1D3]/45 py-20 md:py-28 border-t border-[#D8C8B3] scroll-mt-20"
            >
              <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                  {/* Left: Our Presence in Chennai + Panoramic Heritage Skyline Study */}
                  <FadeInSection className="lg:col-span-7 bg-[#FFFFFF] border border-[#D8C8B3] p-8 sm:p-10 flex flex-col justify-between gap-7">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className="md:col-span-7">
                        <EditorialRule label="Location Footprint" />
                        <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#292B27] leading-tight">
                          Our Presence in <span className="italic text-[#8F4B32]">Chennai</span>
                        </h2>
                        <p className="mt-3 text-sm font-normal text-[#444640] leading-relaxed">
                          {CORPORATE_CONFIG.companyDescription} Also offering residential plots across
                          Chennai.
                        </p>
                      </div>

                      <div className="md:col-span-5 md:border-l md:border-[#D8C8B3] md:pl-6 space-y-3 text-xs font-medium text-[#292B27]">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F4B32]">
                          Direct Sales Desk
                        </p>
                        <div className="flex items-start gap-2.5 tabular-nums">
                          <Phone className="mt-0.5 h-3.5 w-3.5 text-[#8F4B32] shrink-0" />
                          <div className="flex flex-col gap-1.5 leading-snug">
                            <a
                              href={CORPORATE_CONFIG.phones[0].href}
                              className="whitespace-nowrap hover:text-[#8F4B32] transition-colors"
                            >
                              {CORPORATE_CONFIG.phones[0].formatted}
                            </a>
                            <a
                              href={CORPORATE_CONFIG.phones[1].href}
                              className="whitespace-nowrap hover:text-[#8F4B32] transition-colors"
                            >
                              {CORPORATE_CONFIG.phones[1].formatted}
                            </a>
                          </div>
                        </div>
                        <p className="flex items-center gap-2.5 break-all sm:break-normal">
                          <Mail className="h-3.5 w-3.5 text-[#8F4B32] shrink-0" />
                          <a href={CORPORATE_CONFIG.emailHref} className="hover:text-[#8F4B32] transition-colors">
                            {CORPORATE_CONFIG.email}
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#D8C8B3]/70">
                      <img
                        src="/images/corporate/chennai-skyline.jpg"
                        alt="Chennai heritage temple and residential skyline illustration"
                        width={460}
                        height={105}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto max-h-[150px] object-contain object-center mix-blend-multiply opacity-95"
                      />
                    </div>
                  </FadeInSection>

                  {/* Right: Charcoal Architectural Get in Touch Panel */}
                  <FadeInSection delay={0.12} className="lg:col-span-5">
                    <div className="group relative h-full overflow-hidden bg-[#292B27] text-[#F5F1E9] border border-[#292B27]">
                      <img
                        src="/images/corporate/cta-living-backdrop.jpg"
                        alt="Warm residential living room backdrop"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="arch-img-zoom absolute inset-0 h-full w-full object-cover opacity-35"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-[#292B27]/95 via-[#292B27]/85 to-[#292B27]/65"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 h-full p-8 sm:p-10 flex flex-col justify-between">
                        <div>
                          <EditorialRule label="Private Enquiries" dark />
                          <h2 className="mt-3 font-serif text-4xl font-light text-[#FFFFFF] leading-tight">
                            Get in Touch
                          </h2>
                          <p className="mt-3 text-sm font-normal text-[#F2E5CE]/92 max-w-sm leading-relaxed">
                            Have a home or plot in mind? Speak with our team to review architectural
                            designs, current availability, and private site visits across Chennai.
                          </p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3.5">
                          <AvrButton
                            variant="gold"
                            onClick={() =>
                              openEnquiry({
                                projectSlug: 'corporate',
                                projectName: 'AVR HOMES',
                                actionSource: 'enquiry',
                                originatingPage: '/',
                              })
                            }
                          >
                            Enquire Now
                          </AvrButton>

                          <AvrButton
                            variant="secondary"
                            onClick={() =>
                              openEnquiry({
                                projectSlug: 'corporate',
                                projectName: 'AVR HOMES',
                                actionSource: 'brochure_download',
                                originatingPage: '/',
                              })
                            }
                          >
                            <Download className="h-4 w-4 shrink-0" />
                            Brochure PDF
                          </AvrButton>

                          <WhatsAppButton variant="dark-outline" />
                        </div>
                      </div>
                    </div>
                  </FadeInSection>
                </div>
              </div>
            </section>
          </main>
        </PageTransition>

        {/* Corporate Footer */}
        <SiteFooter />

        {/* Direct WhatsApp Quick-Action */}
        <WhatsAppButton variant="floating" />

        {/* Journal Article Reader Modal */}
        {activeInsight && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E201D]/75 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="avr-insight-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveInsight(null);
            }}
          >
            <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#F5F1E9] border border-[#D8C8B3] shadow-2xl">
              <div className="sticky top-0 bg-[#292B27] px-7 py-6 text-[#F5F1E9] border-b border-[#D8C8B3]/25 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F2E5CE]">
                    {activeInsight.category} · {activeInsight.readTime}
                  </p>
                  <h2 id="avr-insight-title" className="mt-1.5 font-serif text-3xl font-light text-[#FFFFFF] leading-tight">
                    {activeInsight.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveInsight(null)}
                  aria-label="Close article"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-[#F2E5CE] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-7 space-y-4 text-[15px] font-normal leading-[1.8] text-[#292B27]/88">
                {activeInsight.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <div className="pt-5 border-t border-[#D8C8B3] flex flex-wrap items-center justify-between gap-4">
                  <AvrButton
                    as="link"
                    to={getProjectHref(activeInsight.relatedProjectSlug)}
                    onClick={() => setActiveInsight(null)}
                    variant="gold"
                  >
                    Explore {activeInsight.relatedProjectName}
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </AvrButton>
                  <AvrButton
                    variant="secondary"
                    size="compact"
                    onClick={() => setActiveInsight(null)}
                  >
                    Close Guide
                  </AvrButton>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
