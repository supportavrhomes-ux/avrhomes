import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Layers,
  Loader2,
  Lock,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ProjectData } from '../../types/project';
import { EditorialRule } from '../common/OrnamentalSvg';
import { AvrButton } from '../common/AvrButton';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { useEnquiry } from '../EnquiryForm/EnquiryContext';

interface LoadedFloorPlan {
  id: string;
  label: string;
  objectUrl: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.75;
const ZOOM_STEP = 0.5;

export function ProjectFloorPlans({ project }: { project: ProjectData }) {
  const { openEnquiry, unlockedFloorPlans } = useEnquiry();
  const meta = project.floorPlanMeta;
  const hasSuppliedPlans = Boolean(meta?.available && meta.planCount > 0);
  const accessGrant = unlockedFloorPlans[project.slug];

  const [loadedPlans, setLoadedPlans] = useState<LoadedFloorPlan[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    if (!hasSuppliedPlans || !accessGrant || accessGrant.projectSlug !== project.slug) {
      setLoadedPlans([]);
      setLoadingPlans(false);
      setLoadError(null);
      return;
    }

    let cancelled = false;
    const createdUrls: string[] = [];

    const fetchAuthorizedPlans = async () => {
      setLoadingPlans(true);
      setLoadError(null);
      try {
        const fetched = await Promise.all(
          accessGrant.plans.map(async (plan) => {
            const response = await fetch(
              plan.endpoint,
              plan.endpoint.startsWith('/api/')
                ? {
                    headers: {
                      Authorization: `Bearer ${accessGrant.token}`,
                    },
                  }
                : undefined,
            );
            if (!response.ok) {
              throw new Error(`HTTP_${response.status}`);
            }
            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);
            createdUrls.push(objectUrl);
            return {
              id: plan.id,
              label: plan.label,
              objectUrl,
            };
          }),
        );

        if (!cancelled) {
          setLoadedPlans(fetched);
        } else {
          createdUrls.forEach((url) => URL.revokeObjectURL(url));
        }
      } catch {
        createdUrls.forEach((url) => URL.revokeObjectURL(url));
        if (!cancelled) {
          setLoadError(
            'Your full-resolution floor plan session expired or could not be loaded. Please submit the enquiry form again to refresh access.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingPlans(false);
        }
      }
    };

    void fetchAuthorizedPlans();

    return () => {
      cancelled = true;
      createdUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [hasSuppliedPlans, accessGrant, project.slug]);

  useEffect(() => {
    setZoomLevel(1);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight' && loadedPlans.length > 1) {
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % loadedPlans.length));
      }
      if (e.key === 'ArrowLeft' && loadedPlans.length > 1) {
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + loadedPlans.length) % loadedPlans.length,
        );
      }
      if (e.key === '+' || e.key === '=') {
        setZoomLevel((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      }
      if (e.key === '-') {
        setZoomLevel((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
      }
      if (e.key === '0') {
        setZoomLevel(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, loadedPlans.length]);

  const handleOpenFloorPlanEnquiry = () => {
    openEnquiry({
      projectSlug: project.slug,
      projectName: project.name,
      actionSource: 'floor_plan_view',
      originatingPage: `/projects/${project.slug}`,
    });
  };

  const handleOpenGeneralEnquiry = () => {
    openEnquiry({
      projectSlug: project.slug,
      projectName: project.name,
      actionSource: 'enquiry',
      originatingPage: `/projects/${project.slug}`,
    });
  };

  const activePlan = activeIndex !== null ? loadedPlans[activeIndex] : null;
  const isUnlocked = Boolean(hasSuppliedPlans && accessGrant && loadedPlans.length > 0);
  const previewPlans = meta?.previews ?? [];

  return (
    <section
      id="floor-plans"
      className="bg-[#FFFFFF] py-16 md:py-24 border-t border-[#D8C8B3] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D8C8B3]">
          <div className="max-w-2xl">
            <RevealText>
              <EditorialRule label="Architectural Floor Plans" />
            </RevealText>
            <RevealText delay={0.08} className="mt-3">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#292B27] leading-tight">
                {project.name} Floor Plans
              </h2>
            </RevealText>
            <FadeInSection delay={0.14}>
              <p className="mt-2.5 text-sm font-light text-[#5A5C56] leading-relaxed">
                Explore the architectural floor plans of this project.
              </p>
            </FadeInSection>
          </div>

          {hasSuppliedPlans && !isUnlocked && (
            <AvrButton
              variant="primary"
              wrapperClassName="self-start md:self-auto"
              onClick={handleOpenFloorPlanEnquiry}
            >
              <Layers className="h-4 w-4 shrink-0" />
              View Floor Plans
            </AvrButton>
          )}

          {isUnlocked && (
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32] tabular-nums">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {loadedPlans.length === 1
                ? 'Full-Resolution Floor Plan Unlocked'
                : `${loadedPlans.length} Full-Resolution Floor Plans Unlocked`}
            </p>
          )}
        </div>

        {/* CASE 1: No Supplied Floor Plans — Original Full Transparent AVR HOMES Logo Fallback */}
        {!hasSuppliedPlans && (
          <FadeInSection delay={0.12} className="mt-10">
            <div className="mx-auto max-w-2xl border border-[#D8C8B3] bg-[#F5F1E9] px-6 py-12 sm:px-12 sm:py-16 text-center">
              <div className="mx-auto flex items-center justify-center">
                <img
                  src="/logo/avr-homes-header-logo.png"
                  alt="AVR HOMES — Creating Dreams"
                  width={487}
                  height={380}
                  loading="lazy"
                  className="h-28 sm:h-32 w-auto object-contain select-none"
                />
              </div>
              <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F4B32]">
                Floor Plan Not Available
              </p>
              <p className="mt-2.5 text-sm font-light text-[#444640] max-w-md mx-auto leading-relaxed">
                Architectural floor plans for {project.name} are not currently published online.
                Connect with our team for direct project assistance.
              </p>
              <div className="mt-7 flex justify-center">
                <AvrButton variant="secondary" size="compact" onClick={handleOpenGeneralEnquiry}>
                  Enquire About {project.name}
                </AvrButton>
              </div>
            </div>
          </FadeInSection>
        )}

        {/* CASE 2: Supplied Floor Plans — Actual Architectural Image Previews Visible Before Enquiry */}
        {hasSuppliedPlans && !accessGrant && (
          <div className="mt-10 space-y-8">
            {meta?.groupTitle && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F4B32]">
                  {project.name} · {meta.groupTitle} ({previewPlans.length} Floor Levels)
                </p>
                <p className="text-xs font-light text-[#5A5C56]">
                  Click any floor plan or select View Floor Plans for full-resolution zoom inspection
                </p>
              </div>
            )}

            <div
              className={
                previewPlans.length === 1
                  ? 'mx-auto max-w-5xl'
                  : previewPlans.length === 2
                    ? 'mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-7'
                    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
              }
            >
              {previewPlans.map((plan, idx) => (
                <FadeInSection key={plan.id} delay={idx * 0.08}>
                  <figure className="group h-full flex flex-col border border-[#D8C8B3] bg-[#FAF8F4] transition-colors duration-300 hover:border-[#A65F45]">
                    <button
                      type="button"
                      onClick={handleOpenFloorPlanEnquiry}
                      aria-label={`Unlock full-resolution ${plan.label}`}
                      className="relative block w-full bg-[#F5F1E9] p-3 sm:p-5 text-left cursor-pointer overflow-hidden"
                    >
                      <div
                        className={`flex items-center justify-center w-full overflow-hidden ${
                          previewPlans.length === 1
                            ? 'aspect-[16/10] min-h-[240px] sm:min-h-[360px] max-h-[600px]'
                            : 'aspect-[16/11]'
                        }`}
                      >
                        <ResponsiveImage
                          src={plan.previewSrc}
                          alt={`${project.name} — ${plan.label} architectural preview`}
                          loading="lazy"
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          className="max-h-full max-w-full w-auto h-auto object-contain blur-md scale-[1.03] select-none pointer-events-none transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#F5F1E9]/25 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center transition-colors duration-300 group-hover:bg-[#F5F1E9]/15"
                      >
                        <span className="inline-flex items-center gap-2 border border-[#D8C8B3] bg-[#292B27]/92 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F1E9] shadow-sm transition-colors duration-300 group-hover:border-[#A65F45] group-hover:bg-[#A65F45]">
                          <Lock className="h-3.5 w-3.5 shrink-0" />
                          View Floor Plans
                        </span>
                        <span className="mt-2.5 text-[11px] font-medium tracking-[0.04em] text-[#292B27] bg-[#FFFFFF]/88 px-3 py-1 border border-[#D8C8B3]/80">
                          Click to view full-resolution floor plan
                        </span>
                      </div>
                    </button>

                    <figcaption className="px-5 py-4 border-t border-[#D8C8B3]/80 bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
                          {previewPlans.length > 1
                            ? `Floor Plan 0${idx + 1} of 0${previewPlans.length}`
                            : 'Architectural Floor Plan Preview'}
                        </p>
                        <h3 className="mt-1 font-serif text-xl sm:text-2xl font-normal text-[#292B27] leading-snug">
                          {plan.label}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={handleOpenFloorPlanEnquiry}
                        className="shrink-0 inline-flex items-center gap-1.5 border border-[#D8C8B3] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#292B27] hover:border-[#A65F45] hover:text-[#A65F45] transition-colors cursor-pointer"
                      >
                        <Expand className="h-3.5 w-3.5" />
                        View Full Resolution
                      </button>
                    </figcaption>
                  </figure>
                </FadeInSection>
              ))}
            </div>

            {/* Clean Full-Resolution Enquiry Bar */}
            <FadeInSection delay={0.14}>
              <div className="border border-[#D8C8B3] bg-[#F5F1E9] px-6 py-6 sm:px-8 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="max-w-2xl">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A65F45]">
                    Full-Resolution Architectural Access
                  </p>
                  <p className="mt-1.5 text-sm font-light text-[#444640] leading-relaxed">
                    Submit a quick enquiry to unlock full-resolution architectural floor{' '}
                    {previewPlans.length > 1 ? 'plans' : 'plan'} for{' '}
                    <strong className="font-medium text-[#292B27]">{project.name}</strong> with
                    interactive zoom and full-screen viewing.
                  </p>
                </div>
                <AvrButton
                  variant="primary"
                  wrapperClassName="self-start md:self-auto shrink-0"
                  onClick={handleOpenFloorPlanEnquiry}
                >
                  <Layers className="h-4 w-4 shrink-0" />
                  View Floor Plans
                </AvrButton>
              </div>
            </FadeInSection>
          </div>
        )}

        {/* CASE 3: Loading Authorized Full-Resolution Plans After Submission */}
        {hasSuppliedPlans && accessGrant && loadingPlans && (
          <div className="mt-10 border border-[#D8C8B3] bg-[#F5F1E9] px-6 py-14 flex flex-col items-center justify-center text-center">
            <Loader2 className="h-7 w-7 text-[#A65F45] animate-spin" />
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#292B27]">
              Loading full-resolution floor {accessGrant.plans.length > 1 ? 'plans' : 'plan'}…
            </p>
          </div>
        )}

        {/* CASE 4: Expired / Error State */}
        {hasSuppliedPlans && accessGrant && !loadingPlans && loadError && (
          <div className="mt-10 border border-[#A65F45] bg-[#F5F1E9] px-6 py-10 text-center">
            <p className="text-sm font-normal text-[#292B27] max-w-lg mx-auto leading-relaxed">
              {loadError}
            </p>
            <div className="mt-5 flex justify-center">
              <AvrButton variant="primary" size="compact" onClick={handleOpenFloorPlanEnquiry}>
                <Layers className="h-4 w-4 shrink-0" />
                View Floor Plans
              </AvrButton>
            </div>
          </div>
        )}

        {/* CASE 5: Unlocked Full-Resolution Architectural Floor Plans */}
        {isUnlocked && (
          <div className="mt-10 space-y-6">
            <div className="border border-[#D8C8B3] bg-[#F5F1E9] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-xs font-normal text-[#292B27]">
                <CheckCircle2 className="h-4 w-4 text-[#A65F45] shrink-0" />
                <span>
                  Full-resolution access granted for{' '}
                  <strong className="font-medium">{project.name}</strong>
                  {meta?.groupTitle ? ` (${meta.groupTitle})` : ''}. Click any floor plan to inspect
                  full-screen with zoom controls.
                </span>
              </p>
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#5A5C56] tabular-nums">
                Ref: {accessGrant.leadId.slice(0, 8).toUpperCase()}
              </span>
            </div>

            <div
              className={
                loadedPlans.length === 1
                  ? 'mx-auto max-w-5xl'
                  : loadedPlans.length === 2
                    ? 'mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-7'
                    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
              }
            >
              {loadedPlans.map((plan, idx) => (
                <FadeInSection key={plan.id} delay={idx * 0.08}>
                  <figure className="group h-full flex flex-col border border-[#D8C8B3] bg-[#FAF8F4] transition-colors duration-300 hover:border-[#A65F45]">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Open ${plan.label} in full screen`}
                      className="relative block w-full bg-[#F5F1E9] p-3 sm:p-5 text-left cursor-zoom-in overflow-hidden"
                    >
                      <div
                        className={`flex items-center justify-center w-full ${
                          loadedPlans.length === 1
                            ? 'aspect-[16/10] min-h-[260px] sm:min-h-[380px] max-h-[640px]'
                            : 'aspect-[16/11]'
                        }`}
                      >
                        <img
                          src={plan.objectUrl}
                          alt={`${project.name} — ${plan.label} full-resolution floor plan`}
                          className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#292B27]/88 text-[#F5F1E9] text-[10px] font-medium uppercase tracking-[0.16em] group-hover:bg-[#A65F45] transition-colors duration-300"
                      >
                        <Expand className="h-3.5 w-3.5" />
                        Zoom
                      </span>
                    </button>

                    <figcaption className="px-5 py-4 border-t border-[#D8C8B3]/80 bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
                          {loadedPlans.length > 1
                            ? `Floor Plan 0${idx + 1} of 0${loadedPlans.length}`
                            : 'Full-Resolution Floor Plan'}
                        </p>
                        <h3 className="mt-1 font-serif text-xl sm:text-2xl font-normal text-[#292B27] leading-snug">
                          {plan.label}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="shrink-0 inline-flex items-center gap-1.5 border border-[#D8C8B3] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#292B27] hover:border-[#A65F45] hover:text-[#A65F45] transition-colors cursor-pointer"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                        Full Screen
                      </button>
                    </figcaption>
                  </figure>
                </FadeInSection>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Interactive Zoom Lightbox */}
      {activePlan && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#1E201D]/95 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} — ${activePlan.label} full-screen viewer`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          {/* Top Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#292B27] border-b border-[#D8C8B3]/25 text-[#F5F1E9]">
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#D8C8B3]">
                {project.name}
                {loadedPlans.length > 1 ? ` · ${activeIndex + 1} / ${loadedPlans.length}` : ''}
              </p>
              <p className="font-serif text-xl sm:text-2xl font-light text-[#FFFFFF] truncate">
                {activePlan.label}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setZoomLevel((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))
                }
                disabled={zoomLevel <= MIN_ZOOM}
                aria-label="Zoom out"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D8C8B3]/30 bg-[#1E201D] text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[52px] text-center text-xs font-medium tabular-nums text-[#D8C8B3]">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoomLevel((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))
                }
                disabled={zoomLevel >= MAX_ZOOM}
                aria-label="Zoom in"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D8C8B3]/30 bg-[#1E201D] text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel(1)}
                disabled={zoomLevel === 1}
                aria-label="Reset zoom"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D8C8B3]/30 bg-[#1E201D] text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close floor plan viewer"
                className="ml-1 inline-flex h-10 w-10 items-center justify-center border border-[#D8C8B3]/30 bg-[#1E201D] text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Scrollable / Pannable Image Viewport */}
          <div className="relative flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center">
            {loadedPlans.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + loadedPlans.length) % loadedPlans.length)
                  }
                  aria-label="Previous floor plan"
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D8C8B3]/35 bg-[#292B27]/90 text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % loadedPlans.length)}
                  aria-label="Next floor plan"
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D8C8B3]/35 bg-[#292B27]/90 text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              className="m-auto flex items-center justify-center transition-all duration-200"
              style={{
                width: zoomLevel === 1 ? '100%' : `${Math.round(zoomLevel * 100)}%`,
                maxWidth: zoomLevel === 1 ? '1120px' : 'none',
              }}
            >
              <img
                src={activePlan.objectUrl}
                alt={`${project.name} — ${activePlan.label}`}
                onClick={() => setZoomLevel((z) => (z === 1 ? 1.75 : 1))}
                className={`w-full h-auto object-contain bg-[#F5F1E9] border border-[#D8C8B3]/30 shadow-2xl ${
                  zoomLevel === 1 ? 'max-h-[78vh] cursor-zoom-in' : 'cursor-zoom-out'
                }`}
              />
            </div>
          </div>

          {/* Bottom Floor Switcher (Multi-Floor Projects like Villa 3A) */}
          {loadedPlans.length > 1 && (
            <div className="px-4 py-3 bg-[#292B27] border-t border-[#D8C8B3]/25 flex flex-wrap items-center justify-center gap-2">
              {loadedPlans.map((plan, idx) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'border-[#A65F45] bg-[#A65F45] text-[#FFFFFF]'
                      : 'border-[#D8C8B3]/30 bg-[#1E201D] text-[#D8C8B3] hover:border-[#A65F45] hover:text-[#FFFFFF]'
                  }`}
                >
                  0{idx + 1} · {plan.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
