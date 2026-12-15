import type { ProjectSlug } from '../types/project';

export interface OfficialSocialProfile {
  platform: 'YouTube' | 'Instagram' | 'Facebook';
  handle: string;
  url: string;
  accessNote: string;
}

export interface OfficialYouTubeVideoItem {
  videoId: string;
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  displayTitle: string;
  originalYoutubeTitle: string;
  format: 'video' | 'short';
  publishedDate: string;
  /** Matched to one of the 8 landing-page slugs ONLY when verified against the video/brochure */
  assignedProjectSlug: ProjectSlug | null;
  projectTag: string;
  locality: string;
  summary: string;
}

/**
 * Verified official AVR HOMES social media channels.
 * Full research & verification records are maintained in docs/SOCIAL_MEDIA_RESEARCH_RECORDS.md.
 */
export const OFFICIAL_SOCIAL_PROFILES: OfficialSocialProfile[] = [
  {
    platform: 'YouTube',
    handle: '@avrhomeschennai',
    url: 'https://www.youtube.com/@avrhomeschennai',
    accessNote: 'Official walkthroughs, Shorts, and project updates.',
  },
  {
    platform: 'Instagram',
    handle: '@avr__homes',
    url: 'https://www.instagram.com/avr__homes/',
    accessNote: 'Follow on Instagram for visual reels and site updates.',
  },
  {
    platform: 'Facebook',
    handle: 'avrpropertieschennai',
    url: 'https://www.facebook.com/avrpropertieschennai',
    accessNote: 'Follow on Facebook for community announcements and enquiries.',
  },
];

/**
 * Verified public uploads from https://www.youtube.com/@avrhomeschennai (Channel ID: UCl-Y_kenD9z5n9FrU5ndD-A).
 * Every video is mapped strictly to its verified project without mixing content across projects.
 */
export const OFFICIAL_YOUTUBE_VIDEOS: OfficialYouTubeVideoItem[] = [
  {
    videoId: 'bjjIK46qbv0',
    watchUrl: 'https://www.youtube.com/watch?v=bjjIK46qbv0',
    embedUrl: 'https://www.youtube-nocookie.com/embed/bjjIK46qbv0?rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/bjjIK46qbv0/maxresdefault.jpg',
    displayTitle: 'AVR Aura — 3BHK Single-Residence-Per-Floor Showcase',
    originalYoutubeTitle: 'Youtube videos',
    format: 'video',
    publishedDate: '2026-08-06',
    assignedProjectSlug: 'avr-aura',
    projectTag: 'AVR Aura',
    locality: 'Mogappair, Chennai',
    summary:
      'Official AVR HOMES YouTube presentation highlighting spacious 3 BHK single-flat-per-floor living, modern architecture, and connectivity in Mogappair.',
  },
  {
    videoId: 'wjvaz8R6L7I',
    watchUrl: 'https://www.youtube.com/shorts/wjvaz8R6L7I',
    embedUrl: 'https://www.youtube-nocookie.com/embed/wjvaz8R6L7I?rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/wjvaz8R6L7I/hqdefault.jpg',
    displayTitle: 'AVR Grand — Ready-to-Move 1300 Sq.Ft 3BHK Short',
    originalYoutubeTitle: 'Find Your Dream Home in Mogappair | 2 & 3 BHK Flats | AVR Homes',
    format: 'short',
    publishedDate: '2026-04-28',
    assignedProjectSlug: 'avr-grand',
    projectTag: 'AVR Grand',
    locality: 'Jaswanth Nagar, Mogappair',
    summary:
      'Official AVR HOMES YouTube Short showcasing AVR Grand — ready-to-move 1300 Sq.Ft spacious 3 BHK apartments at Jaswanth Nagar, Mogappair.',
  },
  {
    videoId: 'YW3slEX9JOQ',
    watchUrl: 'https://www.youtube.com/watch?v=YW3slEX9JOQ',
    embedUrl: 'https://www.youtube-nocookie.com/embed/YW3slEX9JOQ?rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/YW3slEX9JOQ/hqdefault.jpg',
    displayTitle: 'AVR Crown — 3BHK Flats in Mogappair (Additional AVR Project)',
    originalYoutubeTitle: 'Namma Mogappair -la Ungal Perfect Home | AVR CROWN | #dreamhome ❤️',
    format: 'video',
    publishedDate: '2026-04-30',
    assignedProjectSlug: null,
    projectTag: 'Other AVR Project · AVR Crown',
    locality: 'Mogappair, Chennai',
    summary:
      'Published on @avrhomeschennai showcasing AVR Crown, an additional 3BHK residential project by AVR HOMES in Mogappair.',
  },
  {
    videoId: 'jXlFIKSQvtc',
    watchUrl: 'https://www.youtube.com/watch?v=jXlFIKSQvtc',
    embedUrl: 'https://www.youtube-nocookie.com/embed/jXlFIKSQvtc?rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/jXlFIKSQvtc/hqdefault.jpg',
    displayTitle: 'AVR Omega — 2 & 3 BHK Flats in Chennai (Additional AVR Project)',
    originalYoutubeTitle: 'Dream Home | AVR OMEGA | 2 & 3 BHK Flats in Chennai | #chennai',
    format: 'video',
    publishedDate: '2026-04-29',
    assignedProjectSlug: null,
    projectTag: 'Other AVR Project · AVR Omega',
    locality: 'Chennai',
    summary:
      'Published on @avrhomeschennai introducing AVR Omega, an additional 2 & 3 BHK Vaastu-friendly residential project by AVR HOMES in Chennai.',
  },
];
