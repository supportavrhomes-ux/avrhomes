import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryImage, MediaAuthenticity, ProjectData } from '../../types/project';
import { EditorialRule } from '../common/OrnamentalSvg';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';
import { ProjectOfficialVideoBlock } from '../Media/OfficialVideoShowcase';

function formatAuthenticityLabel(type: MediaAuthenticity): string {
  switch (type) {
    case 'actual_photograph':
      return 'Actual Project Photograph';
    case 'brochure_elevation':
      return 'Official Brochure Elevation';
    case 'brochure_interior_render':
      return 'Brochure Interior Visual';
    default:
      return 'Illustrative Architectural Concept';
  }
}

export function ProjectGallery({ project }: { project: ProjectData }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items: GalleryImage[] = project.gallery;

  useEffect(() => {
    setActiveIndex(null);
  }, [project.slug]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length]);

  if (!items.length) return null;

  const hasActualPhotos = items.some((i) => i.authenticity === 'actual_photograph');

  return (
    <section
      id="gallery"
      className="bg-[#F5F1E9] py-16 md:py-24 border-t border-[#D8C8B3] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D8C8B3]">
          <div>
            <RevealText>
              <EditorialRule label="Architectural Gallery" />
            </RevealText>
            <RevealText delay={0.08} className="mt-3">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#292B27] leading-tight">
                {project.name} Visuals
              </h2>
            </RevealText>
            <FadeInSection delay={0.14}>
              <p className="mt-2.5 text-sm font-light text-[#5A5C56] max-w-xl leading-relaxed">
                {hasActualPhotos
                  ? `Includes actual finished apartment photographs from the official ${project.name} brochure alongside architectural visuals clearly labelled below.`
                  : `Official brochure elevations and architectural visuals for ${project.name}. Select any frame to view in detail.`}
              </p>
            </FadeInSection>
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A5C56] tabular-nums">
            {items.length} Curated Plates
          </p>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 sm:grid-cols-2 ${
            items.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          } gap-7`}
        >
          {items.map((img, idx) => (
            <FadeInSection key={`${img.src}-${idx}`} delay={Math.min(idx * 0.06, 0.3)}>
              <figure className="group h-full flex flex-col bg-[#FFFFFF] border border-[#D8C8B3] transition-colors duration-500 hover:border-[#A65F45]">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative block w-full aspect-[4/3] overflow-hidden bg-[#292B27] text-left cursor-pointer"
                  aria-label={`Enlarge ${img.title}`}
                >
                  <img
                    src={img.src}
                    alt={`${project.name} — ${img.title} (${formatAuthenticityLabel(img.authenticity)})`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="arch-img-zoom h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center bg-[#292B27]/80 text-[#F5F1E9] opacity-85 group-hover:bg-[#A65F45] group-hover:opacity-100 transition-colors duration-300"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="flex-1 px-4 py-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
                    {formatAuthenticityLabel(img.authenticity)}
                  </p>
                  <p className="mt-1 font-serif text-xl font-normal text-[#292B27] leading-snug">
                    {img.title}
                  </p>
                  {img.caption && (
                    <p className="mt-1.5 text-xs font-light text-[#5A5C56] leading-relaxed line-clamp-2">
                      {img.caption}
                    </p>
                  )}
                </figcaption>
              </figure>
            </FadeInSection>
          ))}
        </div>

        {project.officialVideo && (
          <ProjectOfficialVideoBlock projectName={project.name} video={project.officialVideo} />
        )}
      </div>

      {/* Architectural Lightbox Modal */}
      {activeIndex !== null && items[activeIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E201D]/92 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} gallery lightbox`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center border border-[#D8C8B3]/30 bg-[#292B27] text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 inline-flex h-11 w-11 items-center justify-center border border-[#D8C8B3]/30 bg-[#292B27] text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 inline-flex h-11 w-11 items-center justify-center border border-[#D8C8B3]/30 bg-[#292B27] text-[#F5F1E9] hover:border-[#A65F45] hover:bg-[#A65F45] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full overflow-hidden bg-[#292B27] border border-[#D8C8B3]/35 shadow-2xl">
            <div className="max-h-[75vh] flex items-center justify-center bg-[#1E201D]">
              <img
                src={items[activeIndex].src}
                alt={`${project.name} — ${items[activeIndex].title}`}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#F5F1E9] border-t border-[#D8C8B3]/20">
              <div>
                <p className="font-serif text-2xl font-light text-[#FFFFFF]">
                  {items[activeIndex].title}
                </p>
                {items[activeIndex].caption && (
                  <p className="text-xs font-light text-[#D8C8B3]/80 mt-0.5">
                    {items[activeIndex].caption}
                  </p>
                )}
              </div>
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D8C8B3] whitespace-nowrap tabular-nums">
                {formatAuthenticityLabel(items[activeIndex].authenticity)} · {activeIndex + 1} /{' '}
                {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
