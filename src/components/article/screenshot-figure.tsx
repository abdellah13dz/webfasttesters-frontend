import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { APP_DEMO_URL } from '@/lib/app-urls';

export const SCREENSHOTS = {
  dashboard: {
    src: '/images/dashboard/test-overview.webp',
    width: 1400,
    height: 677,
    alt: 'Fast Testers dashboard with the test status, days completed and testers assigned',
    caption: 'Your dashboard during a test. This is our public demo, filled with sample data.',
    demo: true,
  },
  productionRequirements: {
    src: '/images/play-console/production-requirements.webp',
    width: 1262,
    height: 417,
    alt: 'Play Console Dashboard listing the three steps to apply for production, with 12 testers opted in for 12 days',
    caption: 'Play Console counts the days for you. “Apply for production” stays grey until all three steps are done.',
    demo: false,
  },
  closedRelease: {
    src: '/images/play-console/closed-testing-release.webp',
    width: 1600,
    height: 640,
    alt: 'Closed testing track in Play Console with the Releases tab and the Create new release button',
    caption: 'A closed test starts here: create a release, then fill in the countries and testers tabs.',
    demo: false,
  },
  timeline: {
    src: '/images/dashboard/test-timeline.webp',
    width: 1285,
    height: 1060,
    alt: 'Testing timeline in the Fast Testers dashboard: 16 days, 10 completed, 15 active testers',
    caption: 'Every day of the test is marked in your dashboard. This is our public demo, filled with sample data.',
    demo: true,
  },
  reports: {
    src: '/images/dashboard/test-reports.webp',
    width: 1285,
    height: 1150,
    alt: 'Reports tab with tester feedback reports and a production access report to download',
    caption: 'Reports you can download and use in your production access application. Sample data from our public demo.',
    demo: true,
  },
  tracks: {
    src: '/images/play-console/testing-tracks.webp',
    width: 1600,
    height: 674,
    alt: 'Test and release page in Play Console with open, closed and internal testing',
    caption: 'All testing tracks are on the Test and release page in Play Console.',
    demo: false,
  },
  emailLists: {
    src: '/images/play-console/email-lists.webp',
    width: 1600,
    height: 674,
    alt: 'Testers tab of a closed test in Play Console with email lists selected',
    caption: 'Add testers by email list or Google Group on the Testers tab.',
    demo: false,
  },
  optInLink: {
    src: '/images/play-console/opt-in-link.webp',
    width: 1600,
    height: 623,
    alt: 'Play Console Testers tab with the Copy link buttons for testers',
    caption: 'Copy the opt-in link from the Testers tab.',
    demo: false,
  },
  accessGranted: {
    src: '/images/play-console/production-access-granted.webp',
    width: 1556,
    height: 562,
    alt: 'Play Console message saying production access has been granted',
    caption: 'Play Console shows this message when Google grants production access.',
    demo: false,
  },
} as const;

export type ScreenshotKey = keyof typeof SCREENSHOTS;

export function ScreenshotFigure({ name, className }: { name: ScreenshotKey; className?: string }) {
  const { src, width, height, alt, caption, demo } = SCREENSHOTS[name];
  return (
    <figure className={className}>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes="(max-width: 896px) 100vw, 896px"
        className="h-auto w-full rounded-lg border border-border"
      />
      <figcaption className="mt-2 text-sm text-muted-foreground">
        {caption}{' '}
        {demo ? (
          <a
            href={APP_DEMO_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 font-medium text-blue-700 underline underline-offset-2 dark:text-blue-300"
          >
            Open the sample dashboard
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
