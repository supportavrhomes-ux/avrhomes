import { ShieldCheck } from 'lucide-react';
import { AVR_QUALITY_POLICY } from '../../data/corporate';
import { EditorialRule } from '../common/OrnamentalSvg';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';

export function QualityPolicySection({ projectName }: { projectName: string }) {
  return (
    <section
      id="quality-policy"
      aria-labelledby="avr-quality-policy-heading"
      className="bg-[#FFFFFF] border-t border-[#D8C8B3] py-16 md:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D8C8B3]">
          <div className="max-w-2xl">
            <RevealText>
              <EditorialRule label={AVR_QUALITY_POLICY.kicker} />
            </RevealText>
            <RevealText delay={0.08} className="mt-3">
              <h2
                id="avr-quality-policy-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#292B27] leading-tight"
              >
                Quality &amp; Transparency at {projectName}
              </h2>
            </RevealText>
          </div>

          <FadeInSection delay={0.14} className="max-w-md">
            <p className="text-sm font-normal text-[#444640] leading-relaxed">
              Applied across <span className="font-medium text-[#292B27]">{projectName}</span> and
              every AVR HOMES development — {AVR_QUALITY_POLICY.statement.charAt(0).toLowerCase()}
              {AVR_QUALITY_POLICY.statement.slice(1)}
            </p>
          </FadeInSection>
        </div>

        <FadeInSection delay={0.16}>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D8C8B3] bg-[#F5F1E9]">
            {AVR_QUALITY_POLICY.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 sm:p-7 border-r border-b border-[#D8C8B3] flex flex-col justify-between hover:bg-[#FFFFFF] transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-2xl font-normal text-[#8F4B32] tabular-nums">
                      {pillar.number}
                    </span>
                    <ShieldCheck className="h-4 w-4 text-[#8F4B32] stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#292B27] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] font-normal text-[#444640] leading-[1.7]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
