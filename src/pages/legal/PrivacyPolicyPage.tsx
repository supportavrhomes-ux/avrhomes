import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';
import { SiteHeader } from '../../components/Header/SiteHeader';
import { SiteFooter } from '../../components/Footer/SiteFooter';
import { SeoHead } from '../../components/SEO/SeoHead';
import { PageTransition } from '../../components/common/MotionPrimitives';
import { WhatsAppButton } from '../../components/WhatsAppEnquiry/WhatsAppButton';
import { CORPORATE_CONFIG } from '../../config/siteConfig';

export function PrivacyPolicyPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy — AVR HOMES',
    url: `${CORPORATE_CONFIG.mainDomain}/privacy-policy`,
    description:
      'Privacy Policy for AVR Homes outlining how we collect, use, and safeguard your information.',
    isPartOf: {
      '@type': 'WebSite',
      name: CORPORATE_CONFIG.brandName,
      url: `${CORPORATE_CONFIG.mainDomain}/`,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B27]">
      <SeoHead
        title="Privacy Policy | AVR HOMES — Chennai"
        description="Privacy Policy for AVR Homes (avrhomes.in) outlining how we collect, use, and safeguard your personal and non-personal information."
        canonicalPath="/privacy-policy"
        ogImage="/images/corporate/hero-cinematic.jpg"
        structuredData={structuredData}
      />

      <SiteHeader />

      <PageTransition className="flex-1 flex flex-col">
        <main className="flex-1">
          {/* Architectural Editorial Header */}
          <section className="bg-[#292B27] text-[#F5F1E9] border-b border-[#D8C8B3]/30">
            <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10 pt-10 pb-12 sm:pt-14 sm:pb-16">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2E5CE] hover:text-[#FFFFFF] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#E5B869]" aria-hidden="true" />
                Back to AVR HOMES
              </Link>

              <div className="mt-7 max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#E5B869] shrink-0" aria-hidden="true" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2E5CE]">
                    AVR HOMES · Legal Information
                  </p>
                </div>

                <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[54px] font-light text-[#FFFFFF] leading-[1.08] tracking-[0.01em]">
                  Privacy Policy
                </h1>

                <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F2E5CE]/90 tabular-nums">
                  Effective Date: 1-6-2026
                </p>

                <p className="mt-5 text-[15px] sm:text-base font-light text-[#F5F1E9]/90 leading-[1.75] max-w-2xl">
                  At AVR Homes, accessible from{' '}
                  <a
                    href="https://avrhomes.in"
                    className="text-[#F2E5CE] underline decoration-[#E5B869]/70 underline-offset-4 hover:text-[#FFFFFF] transition-colors"
                  >
                    https://avrhomes.in
                  </a>
                  , we are committed to protecting your privacy. This Privacy Policy outlines how we
                  collect, use, and safeguard your information.
                </p>
              </div>
            </div>
          </section>

          {/* Policy Document Body */}
          <section className="py-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10">
              {/* Complete 9-Section Policy Article */}
              <article className="bg-[#FFFFFF] border border-[#D8C8B3] px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-14 divide-y divide-[#D8C8B3]/70">
                  {/* Section 1 */}
                  <section id="information-we-collect" className="pb-8 sm:pb-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      1. Information We Collect
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      We may collect the following types of information:
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="bg-[#FAF8F4] border border-[#D8C8B3]/80 p-5">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#292B27]">
                          Personal Information
                        </h3>
                        <ul className="mt-3.5 space-y-2 text-[14.5px] text-[#444640] leading-relaxed list-disc pl-5 marker:text-[#8F4B32]">
                          <li>Name</li>
                          <li>Phone number</li>
                          <li>Email address</li>
                          <li>Any details you submit through contact forms</li>
                        </ul>
                      </div>

                      <div className="bg-[#FAF8F4] border border-[#D8C8B3]/80 p-5">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#292B27]">
                          Non-Personal Information
                        </h3>
                        <ul className="mt-3.5 space-y-2 text-[14.5px] text-[#444640] leading-relaxed list-disc pl-5 marker:text-[#8F4B32]">
                          <li>Browser type</li>
                          <li>IP address</li>
                          <li>Device information</li>
                          <li>Pages visited on our website</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* Section 2 */}
                  <section
                    id="how-we-use-your-information"
                    className="py-8 sm:py-9 scroll-mt-32"
                  >
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      2. How We Use Your Information
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      We use the collected information to:
                    </p>
                    <ul className="mt-3.5 space-y-2.5 text-[15px] text-[#444640] leading-[1.75] list-disc pl-5 marker:text-[#8F4B32]">
                      <li>Respond to inquiries and provide customer support</li>
                      <li>Improve our website and services</li>
                      <li>Share project updates, offers, or promotions (only if opted in)</li>
                      <li>Ensure website security and prevent misuse</li>
                    </ul>
                  </section>

                  {/* Section 3 */}
                  <section id="cookies-and-tracking" className="py-8 sm:py-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      3. Cookies and Tracking Technologies
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      Our website may use cookies to enhance user experience. Cookies help us
                      understand user behavior and improve website performance.
                    </p>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      You can choose to disable cookies through your browser settings.
                    </p>
                  </section>

                  {/* Section 4 */}
                  <section id="sharing-of-information" className="py-8 sm:py-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      4. Sharing of Information
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      We do not sell, trade, or rent your personal information to third parties.
                    </p>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      We may share information only:
                    </p>
                    <ul className="mt-3.5 space-y-2.5 text-[15px] text-[#444640] leading-[1.75] list-disc pl-5 marker:text-[#8F4B32]">
                      <li>When required by law</li>
                      <li>To protect our legal rights</li>
                      <li>
                        With trusted service providers assisting in website operations (under
                        confidentiality)
                      </li>
                    </ul>
                  </section>

                  {/* Section 5 */}
                  <section id="data-security" className="py-8 sm:py-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      5. Data Security
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      We implement appropriate security measures to protect your personal
                      information. However, no online transmission is 100% secure.
                    </p>
                  </section>

                  {/* Section 6 */}
                  <section id="third-party-links" className="py-8 sm:py-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      6. Third-Party Links
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      Our website may contain links to external websites. We are not responsible for
                      the privacy practices of those websites.
                    </p>
                  </section>

                  {/* Section 7 */}
                  <section id="your-rights" className="py-8 sm:py-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      7. Your Rights
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      You have the right to:
                    </p>
                    <ul className="mt-3.5 space-y-2.5 text-[15px] text-[#444640] leading-[1.75] list-disc pl-5 marker:text-[#8F4B32]">
                      <li>Request access to your data</li>
                      <li>Request correction or deletion of your data</li>
                      <li>Withdraw consent for marketing communications</li>
                    </ul>
                    <p className="mt-4 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      To exercise these rights, contact us using the details below.
                    </p>
                  </section>

                  {/* Section 8 */}
                  <section id="changes-to-this-policy" className="py-8 sm:py-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      8. Changes to This Policy
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      We may update this Privacy Policy from time to time. Updates will be posted on
                      this page with a revised effective date.
                    </p>
                  </section>

                  {/* Section 9 */}
                  <section id="contact-us" className="pt-8 sm:pt-9 scroll-mt-32">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-snug">
                      9. Contact Us
                    </h2>
                    <p className="mt-3 text-[15px] font-normal text-[#444640] leading-[1.8]">
                      If you have any questions about this Privacy Policy, you can contact us:
                    </p>

                    <div className="mt-5 bg-[#FAF8F4] border border-[#D8C8B3] p-6 space-y-4">
                      <p className="font-serif text-xl font-medium text-[#292B27]">AVR Homes</p>

                      <div className="space-y-3 text-[14.5px] text-[#444640] leading-relaxed">
                        <div className="flex items-start gap-3">
                          <MapPin
                            className="h-4 w-4 text-[#8F4B32] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-medium text-[#292B27]">AVR HOMES</p>
                            <p>
                              HIG, First Floor, No. 192, 7th Cross Street, Nolambur Phase II,
                              Mogappair Eri Scheme, Mogappair, Chennai, Tamil Nadu – 600037
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Mail className="h-4 w-4 text-[#8F4B32] shrink-0" aria-hidden="true" />
                          <a
                            href="mailto:sales@avrhomes.in"
                            className="text-[#292B27] hover:text-[#8F4B32] underline decoration-[#D8C8B3] underline-offset-4 transition-colors"
                          >
                            sales@avrhomes.in
                          </a>
                        </div>

                        <div className="flex items-center gap-3 tabular-nums">
                          <Phone className="h-4 w-4 text-[#8F4B32] shrink-0" aria-hidden="true" />
                          <a
                            href="tel:+917397287999"
                            className="font-medium text-[#292B27] hover:text-[#8F4B32] transition-colors"
                          >
                            7397287999
                          </a>
                        </div>
                      </div>
                    </div>
                  </section>
              </article>
            </div>
          </section>
        </main>
      </PageTransition>

      <SiteFooter />
      <WhatsAppButton variant="floating" />
    </div>
  );
}
