'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { TrustpilotStars } from '@/components/trustpilot/trustpilot-widget';
import { useLanguage } from '@/lib/i18n/context';
import { getReviewSource } from '@/lib/review-source';
import type { Review } from '@/lib/types/review';

const PLATFORMS = [
  { name: 'Trustpilot', icon: '/trusted/trustpilot.png', href: 'https://www.trustpilot.com/review/fasttesters.com' },
  { name: 'Fiverr', icon: '/trusted/fiverr.png', href: 'https://www.fiverr.com/s/wkRj1a8' },
  { name: 'Upwork', icon: '/trusted/upwork.png', href: 'https://www.upwork.com/freelancers/~0104b635429bb67397?viewMode=1' },
  {
    name: 'Khamsat',
    icon: '/trusted/khamsat.png',
    href: 'https://khamsat.com/programming/upload-app-to-store/3097656-%D8%B3%D8%A3%D9%82%D9%88%D9%85-%D8%A8%D8%AA%D9%88%D9%81%D9%8A%D8%B1-%D9%85%D8%AE%D8%AA%D8%A8%D8%B1%D8%A7%D8%AA-%D8%AD%D9%82%D9%8A%D9%82%D9%8A%D8%A9-%D9%84%D9%84%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%BA%D9%84%D9%82-%D8%A7%D9%84%D8%AE%D8%A7%D8%B5-%D8%A8%D9%84%D8%A7%D9%8A-%D8%B3%D8%AA%D9%88%D8%B1',
  },
];

/** Reviews a reader can check: every one links to the site it was left on. */
export function pickWallReviews(reviews: Review[], limit = 6): Review[] {
  return reviews
    .filter((review) => getReviewSource(review.link) && review.text.length < 320)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || Number(Boolean(b.appLink)) - Number(Boolean(a.appLink)))
    .slice(0, limit);
}

export function ReviewWall({
  reviews,
  title,
  lead,
  headingLevel: Heading = 'h2',
  linkToAll = true,
}: {
  reviews: Review[];
  title?: string;
  lead?: string;
  headingLevel?: 'h1' | 'h2';
  linkToAll?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:px-8">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Heading className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title ?? t('mk.reviews.title')}
        </Heading>
        <a
          href={PLATFORMS[0].href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center gap-4 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <span className="text-6xl font-bold tracking-tight tabular-nums text-foreground">4.3</span>
          <span>
            <TrustpilotStars />
            <span className="mt-1 block text-[15px] text-muted-foreground underline underline-offset-4">
              {t('mk.reviews.trustpilot')}
            </span>
          </span>
        </a>
        <p className="mt-6 leading-relaxed text-muted-foreground">{lead ?? t('mk.reviews.lead')}</p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {PLATFORMS.map(({ name, icon, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground hover:bg-muted"
              >
                <Image src={icon} alt="" width={48} height={48} loading="lazy" className="size-6 object-contain" />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="gap-5 sm:columns-2">
          {reviews.map((review) => (
            <figure key={review.id} className="mb-5 break-inside-avoid rounded-2xl border border-border bg-card p-6">
              <p className="mb-3 flex gap-0.5" role="img" aria-label={`${review.rating}/5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={n <= review.rating ? 'size-4 fill-amber-400 text-amber-400' : 'size-4 text-muted-foreground/40'}
                    aria-hidden
                  />
                ))}
              </p>
              <blockquote dir="auto" className="whitespace-pre-line break-words leading-relaxed text-foreground">
                {review.text}
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                <span>
                  <span className="font-semibold text-foreground">{review.author}</span>
                  {review.appLink && review.appName ? (
                    <a
                      href={review.appLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300"
                    >
                      {review.appName}
                    </a>
                  ) : null}
                </span>
                <a
                  href={review.link ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground underline underline-offset-4 hover:no-underline"
                >
                  {t('proof.source').replace('{source}', getReviewSource(review.link) ?? '')}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        {linkToAll ? (
        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium text-blue-700 dark:text-blue-300">
          <Link href="/reviews" className="underline underline-offset-4 hover:no-underline">
            {t('home.seeMoreReviews')}
          </Link>
          <Link href="/case-studies" className="underline underline-offset-4 hover:no-underline">
            {t('home.successStoriesViewAll')}
          </Link>
        </p>
        ) : null}
      </div>
    </div>
  );
}
