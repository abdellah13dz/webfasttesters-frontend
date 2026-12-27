'use client';

import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import { getReviewSource } from '@/lib/review-source';
import type { Review } from '@/lib/types/review';

export function CustomerProofView({ reviews }: { reviews: Review[] }) {
  const { t } = useLanguage();
  return (
    <section className="border-t border-border" aria-labelledby="customer-proof">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="customer-proof" className="text-2xl font-bold text-foreground sm:text-3xl">
            {t('proof.title')}
          </h2>
          <Link
            href="/reviews"
            className="inline-flex min-h-11 items-center gap-1.5 font-medium text-blue-700 underline-offset-4 hover:underline dark:text-blue-300"
          >
            {t('proof.all')}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <blockquote className="flex-1 leading-relaxed text-foreground" dir="auto">
                “{review.text}”
              </blockquote>
              <p className="mt-5 font-semibold text-foreground">{review.author}</p>
              <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a
                  href={review.appLink!}
                  target="_blank"
                  rel="noopener nofollow"
                  className="inline-flex min-h-8 items-center gap-1 text-blue-700 underline-offset-4 hover:underline dark:text-blue-300"
                >
                  {review.appName}
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
                <a
                  href={review.link!}
                  target="_blank"
                  rel="noopener nofollow"
                  className="inline-flex min-h-8 items-center gap-1 text-muted-foreground underline-offset-4 hover:underline"
                >
                  {t('proof.source').replace('{source}', getReviewSource(review.link) ?? '')}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
