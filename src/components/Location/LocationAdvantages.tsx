import { Suspense, lazy, useEffect, useState } from 'react';
import {
  Building2,
  Bus,
  GraduationCap,
  Hospital,
  Landmark,
  Route,
  ShoppingBag,
  ShoppingCart,
  TrainFront,
} from 'lucide-react';
import type {
  ConnectivityBadge,
  ConnectivitySplit,
  LocationCategory,
  ProjectData,
} from '../../types/project';
import { EditorialRule, SkylineLineArt } from '../common/OrnamentalSvg';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';

const ProjectLocationExplorer = lazy(() =>
  import('../ProjectLocationExplorer/ProjectLocationExplorer').then((m) => ({
    default: m.ProjectLocationExplorer,
  })),
);

function CategoryIcon({
  icon,
  className = 'h-5 w-5 stroke-[1.4]',
}: {
  icon: LocationCategory['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'school':
      return <GraduationCap className={className} />;
    case 'college':
      return <Landmark className={className} />;
    case 'hospital':
      return <Hospital className={className} />;
    case 'shopping':
      return <ShoppingBag className={className} />;
    case 'supermarket':
      return <ShoppingCart className={className} />;
    case 'itPark':
      return <Building2 className={className} />;
    case 'metro':
      return <TrainFront className={className} />;
    case 'bus':
      return <Bus className={className} />;
    default:
      return <Route className={className} />;
  }
}

function ConnectivityIcon({ icon }: { icon: ConnectivityBadge['icon'] }) {
  const cls = 'h-4 w-4 text-[#8F4B32] stroke-[1.5]';
  switch (icon) {
    case 'bus':
      return <Bus className={cls} />;
    case 'metro':
      return <TrainFront className={cls} />;
    case 'hospital':
      return <Hospital className={cls} />;
    case 'school':
      return <GraduationCap className={cls} />;
    case 'shopping':
      return <ShoppingCart className={cls} />;
    default:
      return <Building2 className={cls} />;
  }
}

/**
 * Easy Approach and Access — Two-column split displaying Metro Connectivity on one side
 * and Bus-Stand Connectivity on the other side, tailored to each project without invented distances.
 */
function MetroBusConnectivityPanel({
  split,
  projectName,
}: {
  split: ConnectivitySplit;
  projectName: string;
}) {
  return (
    <FadeInSection className="bg-[#FAF8F4] border-b border-[#D8C8B3] py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <EditorialRule label="Easy Approach and Access" centered />
          <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#292B27] leading-tight">
            Metro &amp; Bus-Stand Connectivity for {projectName}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#D8C8B3] bg-[#FFFFFF] divide-y md:divide-y-0 md:divide-x divide-[#D8C8B3]">
          {/* Left Side: Metro Connectivity */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 pb-4 border-b border-[#D8C8B3]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8C8B3] bg-[#F5F1E9] text-[#8F4B32]">
                <TrainFront className="h-5 w-5 stroke-[1.5]" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F4B32]">
                  Rapid Transit
                </p>
                <h4 className="font-serif text-2xl font-normal text-[#292B27]">
                  {split.metroTitle ?? 'Metro Connectivity'}
                </h4>
              </div>
            </div>
            <ul className="mt-5 space-y-3.5">
              {split.metro.map((item) => (
                <li key={item.name} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8F4B32]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[15px] font-medium text-[#292B27] leading-snug">
                      {item.name}
                    </p>
                    {item.distance && (
                      <p className="mt-0.5 text-xs font-normal text-[#444640]">
                        {item.distance}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Bus-Stand Connectivity */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 pb-4 border-b border-[#D8C8B3]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8C8B3] bg-[#F5F1E9] text-[#8F4B32]">
                <Bus className="h-5 w-5 stroke-[1.5]" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F4B32]">
                  Public Bus Routes
                </p>
                <h4 className="font-serif text-2xl font-normal text-[#292B27]">
                  {split.busTitle ?? 'Bus-Stand Connectivity'}
                </h4>
              </div>
            </div>
            <ul className="mt-5 space-y-3.5">
              {split.bus.map((item) => (
                <li key={item.name} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8F4B32]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[15px] font-medium text-[#292B27] leading-snug">
                      {item.name}
                    </p>
                    {item.distance && (
                      <p className="mt-0.5 text-xs font-normal text-[#444640]">
                        {item.distance}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

function ConnectivityStripBar({ items }: { items: ConnectivityBadge[] }) {
  return (
    <FadeInSection className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12">
      <div className="border border-[#D8C8B3] bg-[#FFFFFF] px-6 py-8">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F4B32] mb-1">
          Brochure-Verified Connectivity Highlights
        </p>
        <p className="text-center text-[11px] font-normal text-[#444640] mb-6">
          Static reference estimates from project brochure · Not live traffic
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-[#D8C8B3]/60">
          {items.map((badge) => (
            <div
              key={badge.place}
              className="flex flex-col items-center text-center px-3 pt-4 sm:pt-0 first:pt-0"
            >
              <span className="flex h-9 w-9 items-center justify-center border border-[#D8C8B3] bg-[#FAF8F4] mb-3">
                <ConnectivityIcon icon={badge.icon} />
              </span>
              <span className="font-serif text-xl font-normal text-[#292B27] tabular-nums">
                {badge.time}
              </span>
              <span className="mt-1 text-xs font-normal text-[#444640] leading-snug">
                {badge.place}
              </span>
            </div>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}

export function LocationAdvantages({ project }: { project: ProjectData }) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    project.locationCategories[0]?.id ?? '',
  );

  useEffect(() => {
    setActiveCategoryId(project.locationCategories[0]?.id ?? '');
  }, [project.slug, project.locationCategories]);

  const activeCategory =
    project.locationCategories.find((c) => c.id === activeCategoryId) ??
    project.locationCategories[0];

  const categoryCount = project.locationCategories.length;
  const tabGridCols =
    categoryCount === 4
      ? 'grid-cols-2 sm:grid-cols-4'
      : categoryCount === 5
        ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'
        : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-6';

  /* Unified Charcoal Band with Interactive Category Selector + Landmarks Panel across all 10 projects */
  return (
    <section id="location" className="scroll-mt-20">
      <div className="bg-[#292B27] text-[#F5F1E9] border-y border-[#D8C8B3]/25 py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:border-r lg:border-[#D8C8B3]/25 lg:pr-10">
              <RevealText>
                <EditorialRule label={project.locationKicker} dark />
              </RevealText>
              <RevealText delay={0.08} className="mt-3">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#FFFFFF] leading-tight">
                  {project.locationHeading}
                </h2>
              </RevealText>
              <FadeInSection delay={0.14}>
                <p className="mt-4 text-sm font-light text-[#EFE4D2] leading-relaxed">
                  {project.locationSubtext}
                </p>
              </FadeInSection>
            </div>

            {/* Interactive Category Selector Row */}
            {categoryCount > 0 && (
              <FadeInSection delay={0.14} className="lg:col-span-8">
                <div
                  className={`grid ${tabGridCols} border-t border-l border-[#D8C8B3]/25`}
                  role="tablist"
                  aria-label="Nearby location categories"
                >
                  {project.locationCategories.map((cat) => {
                    const selected = cat.id === activeCategory?.id;
                    const tabId = `loc-tab-${project.slug}-${cat.id}`;
                    const panelId = `loc-panel-${project.slug}-${cat.id}`;
                    return (
                      <button
                        key={cat.id}
                        id={tabId}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={panelId}
                        onClick={() => setActiveCategoryId(cat.id)}
                        className={`flex flex-col items-center justify-center px-3 py-5 text-center transition-colors duration-300 cursor-pointer border-r border-b border-[#D8C8B3]/25 ${
                          selected
                            ? 'bg-[#A65F45] text-[#FFFFFF]'
                            : 'bg-[#1E201D]/65 text-[#EFE4D2] hover:bg-[#1E201D] hover:text-[#FFFFFF]'
                        }`}
                      >
                        <CategoryIcon icon={cat.icon} className="h-5 w-5 stroke-[1.4]" />
                        <span className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] leading-tight">
                          {cat.title}
                        </span>
                        {cat.travelTime && (
                          <span
                            className={`mt-1 text-[10px] tabular-nums ${
                              selected ? 'text-[#FFFFFF]' : 'text-[#EFE4D2]/85'
                            }`}
                          >
                            {cat.travelTime}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Verified Landmarks Lists (WAI-ARIA tabpanels) */}
                {project.locationCategories.map((cat) => {
                  const selected = cat.id === activeCategory?.id;
                  const tabId = `loc-tab-${project.slug}-${cat.id}`;
                  const panelId = `loc-panel-${project.slug}-${cat.id}`;
                  return (
                    <div
                      key={cat.id}
                      id={panelId}
                      role="tabpanel"
                      aria-labelledby={tabId}
                      hidden={!selected}
                      className="mt-6 bg-[#1E201D] border border-[#D8C8B3]/30 px-6 py-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#D8C8B3]/25">
                        <h3 className="font-serif text-2xl font-normal text-[#FFFFFF]">
                          {cat.title} — {project.name}
                        </h3>
                        {cat.travelTime && (
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#F2E5CE] tabular-nums">
                            Reference estimate: {cat.travelTime}
                          </span>
                        )}
                      </div>
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm font-light text-[#F5F1E9]">
                        {cat.items.map((item) => (
                          <li key={item.name} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E6B87D]"
                              aria-hidden="true"
                            />
                            <span>
                              <span className="font-normal text-[#FFFFFF]">{item.name}</span>
                              {item.distance && (
                                <span className="ml-1.5 text-xs text-[#EFE4D2]/90">
                                  ({item.distance})
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </FadeInSection>
            )}
          </div>

          {project.locationOverviewRibbon && (
            <FadeInSection delay={0.16} className="mt-10 pt-8 border-t border-[#D8C8B3]/20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F2E5CE]">
                    Neighbourhood Overview
                  </p>
                </div>
                <div className="lg:col-span-9">
                  <p className="text-sm font-light text-[#F5F1E9]/90 leading-relaxed">
                    {project.locationOverviewRibbon}
                  </p>
                </div>
              </div>
            </FadeInSection>
          )}

          <div className="mt-12 opacity-45">
            <SkylineLineArt className="w-full h-11" stroke="#D8C8B3" />
          </div>
        </div>
      </div>

      {project.connectivitySplit && (
        <MetroBusConnectivityPanel split={project.connectivitySplit} projectName={project.name} />
      )}

      {project.connectivityStrip && <ConnectivityStripBar items={project.connectivityStrip} />}

      <Suspense
        fallback={
          <div className="bg-[#FAF8F4] border-b border-[#D8C8B3] py-14 text-center text-xs uppercase tracking-[0.18em] text-[#5A5C56]">
            Loading Interactive Map Explorer…
          </div>
        }
      >
        <ProjectLocationExplorer project={project} />
      </Suspense>
    </section>
  );
}
