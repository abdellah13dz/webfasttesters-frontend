'use client';

import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

const NEED = [1, 2, 3];
const NEVER = [1, 2, 3];
const PROBLEMS = [1, 2, 3, 4, 5];

/** What an order needs from the developer, and what happens when a test does not go to plan. */
export function ShareAndSafety() {
  const { t } = useLanguage();
  return (
    <section className="border-t border-border/40 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('mk.safe.title')}</h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border">
            <div className="p-6">
              <h3 className="text-lg font-bold">{t('mk.safe.need')}</h3>
              <ul className="mt-4 space-y-3">
                {NEED.map((i) => (
                  <li key={i} className="flex gap-3 leading-relaxed">
                    <Check className="mt-1 size-5 shrink-0 text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} aria-hidden />
                    {t(`mk.safe.need${i}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0a1c42] p-6 text-white">
              <h3 className="text-lg font-bold">{t('mk.safe.never')}</h3>
              <ul className="mt-4 space-y-3">
                {NEVER.map((i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-[#d5e0f7]">
                    <X className="mt-1 size-5 shrink-0 text-teal-300" strokeWidth={2.5} aria-hidden />
                    {t(`mk.safe.never${i}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('mk.safe.wrong')}</h2>
          <dl className="mt-8 border-t border-border">
            {PROBLEMS.map((i) => (
              <div key={i} className="border-b border-border py-4">
                <dt className="font-semibold">{t(`mk.safe.p${i}`)}</dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">{t(`mk.safe.p${i}d`)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-medium text-blue-700 dark:text-blue-300">
            <Link href="/refund-policy" className="underline underline-offset-4 hover:no-underline">
              {t('mk.safe.refund')}
            </Link>
            <Link href="/google-play-setup-guide" className="underline underline-offset-4 hover:no-underline">
              {t('nav.setup')}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
