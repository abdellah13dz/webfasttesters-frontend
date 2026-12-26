export interface SiteVideo {
  id: string;
  title: string;
  /** Shown under the player. */
  summary: string;
  /** From YouTube; used in VideoObject structured data. */
  uploadDate: string;
  duration: string;
  durationLabel: string;
}

export const SITE_VIDEOS = {
  promo: {
    id: '585wKYGtXAk',
    title: 'Fast Testers in 42 seconds',
    summary: 'A short overview of the closed testing service.',
    uploadDate: '2026-07-05T14:52:40-07:00',
    duration: 'PT42S',
    durationLabel: '0:42',
  },
  walkthrough: {
    id: 'K7OPUx1Z1WI',
    title: 'Full Fast Testers walkthrough',
    summary: 'Create an account, add your app, follow the test and download your reports.',
    uploadDate: '2026-07-17T09:33:34-07:00',
    duration: 'PT6M54S',
    durationLabel: '6:54',
  },
  setup: {
    id: '18dmQEOWwks',
    title: 'Set up closed testing in Play Console',
    summary: 'Choose countries, add your testers and send the release for review.',
    uploadDate: '2026-07-11T16:57:24-07:00',
    duration: 'PT2M13S',
    durationLabel: '2:13',
  },
} as const satisfies Record<string, SiteVideo>;

export type SiteVideoKey = keyof typeof SITE_VIDEOS;

export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;
export const youtubeWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const FAST_TESTERS_TUTORIAL_VIDEO_ID = SITE_VIDEOS.walkthrough.id;
export const FAST_TESTERS_TUTORIAL_UPLOAD_DATE = SITE_VIDEOS.walkthrough.uploadDate;
export const FAST_TESTERS_TUTORIAL_DURATION = SITE_VIDEOS.walkthrough.duration;
export const FAST_TESTERS_TUTORIAL_URL = youtubeWatch(FAST_TESTERS_TUTORIAL_VIDEO_ID);
export const FAST_TESTERS_TUTORIAL_THUMB = youtubeThumb(FAST_TESTERS_TUTORIAL_VIDEO_ID);
export const FAST_TESTERS_TUTORIAL_EMBED = youtubeEmbed(FAST_TESTERS_TUTORIAL_VIDEO_ID);
