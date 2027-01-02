import { useCallback, useEffect, useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { ProjectSummary } from '../../data/projects/summaries';
import {
  getProjectAvailabilityStatus,
  getProjectHref,
  isExternalProjectUrl,
} from '../../config/siteConfig';
import { AvrButton } from '../common/AvrButton';
import { ResponsiveImage } from '../common/ResponsiveImage';

interface ProjectCardProps {
  project: ProjectSummary;
}

// Refined architectural tilt ceilings (subtle, never exaggerated)
const MAX_TILT_X_DEG = 6;
const MAX_TILT_Y_DEG = 7;

export function ProjectCard({ project }: ProjectCardProps) {
  const href = getProjectHref(project.slug);
  const external = isExternalProjectUrl(project.slug);
  const availability = getProjectAvailabilityStatus(project.slug);
  const isReadyToMove = availability === 'READY TO MOVE';
  const isUpcoming = availability === 'UPCOMING';
  const hasCardImage = Boolean(project.cardImage && project.cardImage.trim().length > 0);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const canTiltRef = useRef<boolean>(false);

  const checkTiltCapability = useCallback(() => {
    if (typeof window === 'undefined') return false;
    const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return fineHover && !reducedMotion;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== 'mouse' || !checkTiltCapability()) {
        canTiltRef.current = false;
        return;
      }
      canTiltRef.current = true;
      const el = cardRef.current;
      if (!el) return;
      el.dataset.tilting = 'true';
    },
    [checkTiltCapability],
  );

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (!canTiltRef.current || event.pointerType !== 'mouse') return;
    const el = cardRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;

    const clientX = event.clientX;
    const clientY = event.clientY;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = window.requestAnimationFrame(() => {
      // Measure the untransformed stage so tilt never self-oscillates or drifts on scroll
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const normX = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
      const normY = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));

      const rotateX = (-normY * 2 * MAX_TILT_X_DEG).toFixed(2);
      const rotateY = (normX * 2 * MAX_TILT_Y_DEG).toFixed(2);
      const glareX = ((normX + 0.5) * 100).toFixed(1);
      const glareY = ((normY + 0.5) * 100).toFixed(1);

      el.style.setProperty('--rx', `${rotateX}deg`);
      el.style.setProperty('--ry', `${rotateY}deg`);
      el.style.setProperty('--glare-x', `${glareX}%`);
      el.style.setProperty('--glare-y', `${glareY}%`);
      rafRef.current = null;
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    canTiltRef.current = false;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = cardRef.current;
    if (!el) return;
    delete el.dataset.tilting;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glare-x', '50%');
    el.style.setProperty('--glare-y', '25%');
  }, []);

  const cardInner = (
    <div
      ref={stageRef}
      className="avr-card3d-stage h-full"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      <article
        ref={cardRef}
        className="avr-card3d group flex flex-col h-full bg-[#FFFFFF] border border-[#D8C8B3]"
      >
        {/* Subtle Pointer-Tracked Architectural Daylight Sheen */}
        <div
          className="avr-card3d-sheen pointer-events-none absolute inset-0 z-20"
          aria-hidden="true"
        />

        {/* Layered Inset Architectural Hairline Plane (3D Depth Frame) */}
        <div
          className="avr-card3d-frame pointer-events-none absolute inset-[10px] z-10 border border-[#D8C8B3]/35 group-hover:border-[#A65F45]/30"
          aria-hidden="true"
        />

        {/* Layer 1: Authentic Project Architectural Elevation Photograph */}
        <div className="avr-card3d-media relative aspect-[4/3] w-full overflow-hidden bg-[#292B27]">
          {hasCardImage ? (
            <>
              <ResponsiveImage
                src={project.cardImage}
                variant="card"
                alt={`${project.name} — ${project.propertyType} in ${project.shortLocation}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="avr-card3d-zoom h-full w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292B27]/40 via-transparent to-[#292B27]/15 opacity-75 transition-opacity duration-500 group-hover:opacity-45"
                aria-hidden="true"
              />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#292B27] via-[#222420] to-[#1A1C19] px-6 text-center">
              <ResponsiveImage
                src="/logo/avr-homes-emblem.png"
                alt="AVR HOMES emblem"
                loading="lazy"
                className="h-14 w-14 object-contain opacity-95"
              />
              <p className="mt-3 font-serif text-xl font-light text-[#FFFFFF] tracking-wide">
                {project.name}
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2E5CE]">
                Approved Visuals Forthcoming
              </p>
            </div>
          )}
        </div>

        {/* Layer 2 & 3: Editorial Information Plate + Elevated Action Footer */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6 [transform-style:preserve-3d]">
          <div className="avr-card3d-body">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F4B32]">
              {project.propertyType}
            </p>

            <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-normal text-[#292B27] leading-tight group-hover:text-[#8F4B32] transition-colors duration-300">
              {project.name}
            </h3>

            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#444640]">
              <MapPin className="h-3.5 w-3.5 text-[#8F4B32] shrink-0 stroke-[1.7]" />
              <span className="truncate">{project.shortLocation}</span>
            </p>

            <p className="mt-3 text-[13.5px] font-normal leading-relaxed text-[#444640] line-clamp-2">
              {project.cardSummary}
            </p>
          </div>

          <div className="avr-card3d-cta mt-5 pt-4 border-t border-[#D8C8B3]/75">
            <AvrButton
              as="span"
              variant="secondary"
              size="compact"
              fullWidth
              className="avr-button-card-cta"
            >
              View {project.name}
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AvrButton>
          </div>
        </div>
      </article>
    </div>
  );

  const ribbonToneClass = isReadyToMove
    ? 'avr-status-ribbon-ready'
    : isUpcoming
      ? 'avr-status-ribbon-upcoming'
      : 'avr-status-ribbon-ongoing';

  const statusLabel = (
    <div className="avr-status-ribbon-wrap mb-1.5 flex w-full items-center gap-2.5">
      <span
        className={`avr-status-ribbon inline-flex min-h-[34px] items-center rounded-[5px] px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] leading-none text-[#FFFFFF] whitespace-nowrap ${ribbonToneClass}`}
      >
        <span className="relative z-10">{availability}</span>
      </span>
      <span
        aria-hidden="true"
        className={`h-px flex-1 ${
          isReadyToMove
            ? 'bg-gradient-to-r from-[#243D30]/55 via-[#D8C8B3]/75 to-transparent'
            : isUpcoming
              ? 'bg-gradient-to-r from-[#1E3B75]/55 via-[#D8C8B3]/75 to-transparent'
              : 'bg-gradient-to-r from-[#432820]/55 via-[#D8C8B3]/75 to-transparent'
        }`}
      />
    </div>
  );

  const linkClassName =
    'block flex-1 focus-visible:outline-2 focus-visible:outline-[#A65F45] focus-visible:outline-offset-4';

  return (
    <div className="flex h-full flex-col">
      {statusLabel}
      {external ? (
        <a href={href} className={linkClassName}>
          {cardInner}
        </a>
      ) : (
        <Link to={href} className={linkClassName}>
          {cardInner}
        </Link>
      )}
    </div>
  );
}
