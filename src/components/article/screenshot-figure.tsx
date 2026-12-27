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
