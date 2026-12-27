'use client';

import Link from 'next/link';
import { StepArt, type StepArtName } from '@/components/marketing/step-art';
import { useLanguage } from '@/lib/i18n/context';

const STEPS: StepArtName[] = ['link', 'testers', 'apply'];

/** The whole order in three steps. */
export function TestJourney() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {t('mk.journey.title')}
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-12 lg:gap-8">
          {STEPS.map((art, i) => (
            <li key={art}>
              <StepArt name={art} />
              <p className="mt-5 text-sm font-semibold text-blue-700 dark:text-blue-300">{t(`mk.journey.when${i + 1}`)}</p>
              <h3 className="mt-1 text-xl font-bold text-foreground">{t(`mk.journey.s${i + 1}`)}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{t(`mk.journey.s${i + 1}d`)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10">
          <Link
            href="/how-it-works"
            className="font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300"
          >
            {t('mk.journey.link')}
          </Link>
        </p>
      </div>
    </section>
  );
}
