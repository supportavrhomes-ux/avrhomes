import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { SiteHeader } from '../../components/Header/SiteHeader';
import { SiteFooter } from '../../components/Footer/SiteFooter';
import { SeoHead } from '../../components/SEO/SeoHead';
import { PageTransition } from '../../components/common/MotionPrimitives';
import { AvrButton } from '../../components/common/AvrButton';
import { WhatsAppButton } from '../../components/WhatsAppEnquiry/WhatsAppButton';
import { useEnquiry } from '../../components/EnquiryForm/EnquiryContext';
import { CORPORATE_INSIGHTS } from '../../data/corporate';
import { getProjectHref } from '../../config/siteConfig';
import { buildInsightStructuredData } from '../../seo/structuredData';
import { getProjectOgImage } from '../../seo/socialMeta';
import { NotFoundPage } from '../NotFoundPage';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openEnquiry } = useEnquiry();
  const article = CORPORATE_INSIGHTS.find((item) => item.id === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const ogImageSpec = getProjectOgImage(article.relatedProjectSlug);
  const otherInsights = CORPORATE_INSIGHTS.filter((item) => item.id !== article.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B27]">
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalPath={`/insights/${article.id}`}
        ogType="article"
        ogImage={ogImageSpec.path}
        ogImageWidth={ogImageSpec.width}
        ogImageHeight={ogImageSpec.height}
        ogImageType={ogImageSpec.type}
        ogImageAlt={`${article.title} — AVR HOMES Chennai`}
        structuredData={buildInsightStructuredData(article)}
      />

      <SiteHeader />

      <PageTransition className="flex-1 flex flex-col">
        <main className="flex-1">
          <div className="bg-[#222420] border-b border-[#D8C8B3]/20 text-[#F2E5CE]">
            <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10 py-3">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em]">
                  <li>
                    <Link to="/" className="text-[#F2E5CE]/80 hover:text-[#FFFFFF] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-[#D8C8B3]/45">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </li>
                  <li>
                    <Link
                      to="/#insights"
                      className="text-[#F2E5CE]/80 hover:text-[#FFFFFF] transition-colors"
                    >
                      Guides
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-[#D8C8B3]/45">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </li>
                  <li aria-current="page" className="text-[#FFFFFF] font-semibold">
                    {article.category}
                  </li>
                </ol>
              </nav>
            </div>
          </div>

          <section className="bg-[#292B27] text-[#F5F1E9] border-b border-[#D8C8B3]/30">
            <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10 pt-10 pb-12 sm:pt-14 sm:pb-16">
              <Link
                to="/#insights"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2E5CE] hover:text-[#FFFFFF] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#E5B869]" aria-hidden="true" />
                All Homebuyer Guides
              </Link>

              <div className="mt-7 max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#E5B869] shrink-0" aria-hidden="true" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2E5CE]">
                    {article.category} · {article.readTime}
                  </p>
                </div>

                <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#FFFFFF] leading-[1.12] tracking-[0.01em]">
                  {article.title}
                </h1>

                <p className="mt-5 text-[15px] sm:text-base font-light text-[#F5F1E9]/90 leading-[1.75] max-w-2xl">
                  {article.excerpt}
                </p>
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10">
              <article className="bg-[#FFFFFF] border border-[#D8C8B3] px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-14 space-y-6">
                {article.body.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] sm:text-base font-normal text-[#444640] leading-[1.85]"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="pt-8 mt-8 border-t border-[#D8C8B3] flex flex-wrap items-center justify-between gap-4">
                  <AvrButton
                    as="link"
                    to={getProjectHref(article.relatedProjectSlug)}
                    variant="gold"
                  >
                    Explore {article.relatedProjectName}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </AvrButton>

                  <AvrButton
                    variant="secondary"
                    onClick={() =>
                      openEnquiry({
                        projectSlug: article.relatedProjectSlug,
                        projectName: article.relatedProjectName,
                        actionSource: 'enquiry',
                        originatingPage: `/insights/${article.id}`,
                      })
                    }
                  >
                    Schedule a Site Visit
                  </AvrButton>
                </div>
              </article>

              <div className="mt-12">
                <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#292B27]">
                  More Chennai Homebuyer Guides
                </h2>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {otherInsights.map((other) => (
                    <Link
                      key={other.id}
                      to={`/insights/${other.id}`}
                      className="block bg-[#FFFFFF] border border-[#D8C8B3] p-6 hover:border-[#8F4B32] transition-colors"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32]">
                        {other.category} · {other.readTime}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-normal text-[#292B27] leading-snug">
                        {other.title}
                      </h3>
                      <p className="mt-2 text-xs font-normal text-[#444640] leading-relaxed">
                        {other.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </PageTransition>

      <SiteFooter />
      <WhatsAppButton variant="floating" />
    </div>
  );
}
