import { HOME_FAQS } from '../../data/seoFaqs';
import { EditorialRule } from '../common/OrnamentalSvg';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';

export function HomeFaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#FAF8F4] py-20 md:py-28 border-t border-[#D8C8B3] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <RevealText>
            <EditorialRule label="Homebuyer Questions" />
          </RevealText>
          <RevealText delay={0.08} className="mt-3">
            <h2
              id="faq-heading"
              className="font-serif text-4xl sm:text-[46px] font-light text-[#292B27] leading-tight"
            >
              Frequently Asked Questions
            </h2>
          </RevealText>
          <FadeInSection delay={0.14}>
            <p className="mt-3 text-sm sm:text-[15px] font-normal text-[#444640] leading-relaxed">
              Clear answers on AVR HOMES apartments, independent duplex villas, Chennai locations,
              utilities, and site visits.
            </p>
          </FadeInSection>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {HOME_FAQS.map((faq, idx) => (
            <FadeInSection key={faq.id} delay={Math.min(idx * 0.05, 0.25)}>
              <article className="h-full bg-[#FFFFFF] border border-[#D8C8B3] p-6 sm:p-7">
                <h3 className="font-serif text-xl sm:text-[23px] font-normal text-[#292B27] leading-snug">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm sm:text-[14.5px] font-normal text-[#444640] leading-[1.75]">
                  {faq.answer}
                </p>
              </article>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
