import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { EditorialRule } from '../common/OrnamentalSvg';
import { AvrAnimatedExternalCta } from '../common/AvrAnimatedExternalCta';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';
import {
  OFFICIAL_SOCIAL_PROFILES,
  OFFICIAL_YOUTUBE_VIDEOS,
  type OfficialYouTubeVideoItem,
} from '../../data/socialMedia';
import { getProjectHref } from '../../config/siteConfig';
import type { ProjectOfficialVideo } from '../../types/project';

/**
 * Architectural click-to-play YouTube embed facade using youtube-nocookie.com.
 * Defers loading third-party iframe until the visitor explicitly clicks Play.
 */
function YouTubePlayerFrame({
  embedUrl,
  thumbnailUrl,
  title,
  format,
}: {
  embedUrl: string;
  thumbnailUrl: string;
  title: string;
  format: 'video' | 'short';
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative w-full aspect-video bg-[#1E201D] overflow-hidden">
      {isPlaying ? (
        <iframe
          src={`${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${title}`}
          className="group relative block h-full w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A65F45]"
        >
          <img
            src={thumbnailUrl}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="arch-img-zoom h-full w-full object-cover opacity-90"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1E201D]/75 via-[#1E201D]/20 to-transparent"
            aria-hidden="true"
          />
          <span className="absolute top-3 left-3 border border-[#D8C8B3]/40 bg-[#292B27]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F1E9]">
            {format === 'short' ? 'YouTube Short' : 'YouTube Video'}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="flex h-14 w-14 items-center justify-center border border-[#FFFFFF]/80 bg-[#292B27]/85 text-[#FFFFFF] group-hover:bg-[#A65F45] group-hover:border-[#A65F45] transition-colors duration-300">
              <Play className="h-5 w-5 fill-current ml-0.5" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

/**
 * Project-specific Official YouTube Video block rendered inside ProjectGallery
 * ONLY for projects with a verified video from @avrhomeschennai.
 */
export function ProjectOfficialVideoBlock({
  projectName,
  video,
}: {
  projectName: string;
  video: ProjectOfficialVideo;
}) {
  return (
    <FadeInSection className="mt-14 pt-12 border-t border-[#D8C8B3]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#D8C8B3] bg-[#FFFFFF] p-6 sm:p-8">
        <div className="lg:col-span-7">
          <YouTubePlayerFrame
            embedUrl={video.embedUrl}
            thumbnailUrl={video.thumbnailUrl}
            title={video.title}
            format={video.format}
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <EditorialRule label={video.sourceLabel} />
          <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#292B27] leading-snug">
            {video.title}
          </h3>
          <p className="text-sm font-light text-[#5A5C56] leading-relaxed">
            {video.caption}
          </p>
          <p className="text-[11px] font-light text-[#5A5C56] tabular-nums">
            Published on YouTube: {video.publishedDate} · Verified for {projectName}
          </p>
          <div className="pt-2">
            <AvrAnimatedExternalCta
              variant="youtube"
              href={video.watchUrl}
              label="WATCH ON YOUTUBE"
              ariaLabel={`Watch ${video.title} on YouTube`}
            />
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

function CorporateVideoCard({ video }: { video: OfficialYouTubeVideoItem }) {
  return (
    <article className="h-full flex flex-col border border-[#D8C8B3] bg-[#FFFFFF] hover:border-[#A65F45] transition-colors duration-300">
      <YouTubePlayerFrame
        embedUrl={video.embedUrl}
        thumbnailUrl={video.thumbnailUrl}
        title={video.displayTitle}
        format={video.format}
      />

      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A65F45]">
            {video.projectTag} · {video.locality}
          </p>
          <h3 className="mt-2 font-serif text-xl font-normal text-[#292B27] leading-snug">
            {video.displayTitle}
          </h3>
          <p className="mt-2 text-xs font-light text-[#5A5C56] leading-relaxed">
            {video.summary}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#D8C8B3]/70 flex flex-col gap-3">
          <AvrAnimatedExternalCta
            variant="youtube"
            href={video.watchUrl}
            label="WATCH ON YOUTUBE"
            ariaLabel={`Watch ${video.displayTitle} on YouTube`}
            fullWidth
          />

          <div className="flex items-center justify-end">
            {video.assignedProjectSlug ? (
              <Link
                to={getProjectHref(video.assignedProjectSlug)}
                className="inline-flex items-center gap-1 text-[11px] font-light text-[#5A5C56] hover:text-[#A65F45] transition-colors"
              >
                <span>Project Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#5A5C56]">
                Channel Upload
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Corporate homepage section showcasing verified videos from @avrhomeschennai
 * and official AVR HOMES social media channels.
 */
export function CorporateMediaSection() {
  return (
    <section
      id="videos"
      className="bg-[#F5F1E9] py-20 md:py-24 border-t border-[#D8C8B3] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D8C8B3]">
          <div className="max-w-2xl">
            <RevealText>
              <EditorialRule label="Official Channels & Video Showcase" />
            </RevealText>
            <RevealText delay={0.08} className="mt-3">
              <h2 className="font-serif text-4xl sm:text-[46px] font-light text-[#292B27] leading-tight">
                AVR HOMES on YouTube &amp; Social Media
              </h2>
            </RevealText>
          </div>
          <FadeInSection delay={0.14} className="max-w-md">
            <p className="text-sm font-light text-[#5A5C56] leading-relaxed">
              Watch verified presentations from our official YouTube channel{' '}
              <span className="text-[#292B27] font-normal">@avrhomeschennai</span> and follow
              AVR HOMES on Instagram and Facebook for ongoing Chennai updates.
            </p>
          </FadeInSection>
        </div>

        {/* 4 Verified Official YouTube Uploads */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFICIAL_YOUTUBE_VIDEOS.map((video, idx) => (
            <FadeInSection key={video.videoId} delay={Math.min(idx * 0.06, 0.24)}>
              <CorporateVideoCard video={video} />
            </FadeInSection>
          ))}
        </div>

        {/* Official Social Profiles Strip */}
        <FadeInSection delay={0.14}>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#D8C8B3] bg-[#FFFFFF]">
            {OFFICIAL_SOCIAL_PROFILES.map((profile) => (
              <a
                key={profile.platform}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 border-r border-b border-[#D8C8B3] flex items-center justify-between gap-4 hover:bg-[#FAF8F4] transition-colors duration-200"
              >
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
                    Official {profile.platform}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-normal text-[#292B27] group-hover:text-[#A65F45] transition-colors">
                    {profile.handle}
                  </p>
                  <p className="mt-1 text-xs font-light text-[#5A5C56]">
                    {profile.accessNote}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A5C56] group-hover:text-[#A65F45] transition-colors" />
              </a>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
