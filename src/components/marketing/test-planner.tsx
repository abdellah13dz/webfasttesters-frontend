'use client';

import { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/lib/analytics';
import { useLanguage } from '@/lib/i18n/context';
import { cn } from '@/lib/utils';

const ACCOUNTS = ['new', 'old', 'org'] as const;
/** Days after the last of the 12 testers opted in: 14 full days, our own test length, plus Google's usual week. */
const MILESTONES = [0, 14, 16, 21] as const;

const isoDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** Two questions: does Google's rule apply, and when could the developer apply for production? */
export function TestPlanner({ onStart }: { onStart: () => void }) {
  const { t, language } = useLanguage();
  const { trackCta } = useAnalytics();
  const id = useId();
  const [account, setAccount] = useState<(typeof ACCOUNTS)[number]>('new');
  const [start, setStart] = useState('');

  // The visitor's own date is only known in the browser.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStart(isoDay(new Date()));
  }, []);

  const dayAfter = (days: number) => {
    const [year, month, day] = start.split('-').map(Number);
    if (!year || !month || !day) return '';
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-u-nu-latn' : language, {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
    }).format(new Date(year, month - 1, day + days));
  };

  return (
    <section className="border-t border-border/40 bg-muted/40 py-16 sm:py-24" aria-labelledby={`${id}-title`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <h2 id={`${id}-title`} className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            {t('mk.plan.title')}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t('mk.plan.lead')}</p>
          <fieldset className="mt-8">
            <legend className="font-semibold">{t('mk.plan.account')}</legend>
            <div className="mt-3 space-y-2">
              {ACCOUNTS.map((value) => (
                <label
                  key={value}
                  className={cn(
                    'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border bg-card px-4 py-3 leading-snug has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    account === value ? 'border-blue-600 dark:border-blue-400' : 'border-border hover:border-muted-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-account`}
                    value={value}
                    checked={account === value}
                    onChange={() => {
                      setAccount(value);
                      trackCta('home_test_planner', { cta_location: value });
                    }}
                    className="size-5 shrink-0 accent-blue-600"
                  />
                  {t(`mk.plan.${value}`)}
                </label>
              ))}
            </div>
          </fieldset>
          {account === 'new' ? (
            <div className="mt-6">
              <label htmlFor={`${id}-start`} className="font-semibold">
                {t('mk.plan.start')}
              </label>
              <input
                id={`${id}-start`}
                type="date"
                value={start}
                onChange={(event) => setStart(event.target.value)}
                className="mt-3 block h-12 w-full max-w-xs rounded-xl border border-border bg-card px-4 text-base dark:[color-scheme:dark]"
              />
            </div>
          ) : null}
        </div>

        <div className="self-center rounded-3xl bg-[#0a1c42] p-6 text-white sm:p-8" aria-live="polite">
          {account === 'new' ? (
            <>
              <p className="text-balance text-2xl font-bold leading-snug">{t('mk.plan.yes')}</p>
              <dl className="mt-6 border-t border-white/15">
                {MILESTONES.map((days, i) => (
                  <div key={days} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/15 py-3.5">
                    <dt className={cn('text-[#d5e0f7]', i === 1 && 'font-semibold text-white')}>{t(`mk.plan.m${i + 1}`)}</dt>
                    <dd className={cn('min-h-6 font-semibold', i === 1 && 'text-xl text-teal-300')}>{dayAfter(days)}</dd>
                  </div>
                ))}
              </dl>
              <Button onClick={onStart} className="mt-7 h-12 w-full bg-white text-base font-bold text-[#0a1c42] hover:bg-blue-50">
                {t('mk.plan.cta')}
              </Button>
              <p className="mt-4 text-sm leading-relaxed text-[#d5e0f7]">{t('mk.plan.note')}</p>
            </>
          ) : (
            <>
              <p className="text-balance text-2xl font-bold leading-snug">{t('mk.plan.no')}</p>
              <p className="mt-4 leading-relaxed text-[#d5e0f7]">{t('mk.plan.noText')}</p>
              <Link href="/google-play-personal-developer-account" className="mt-6 inline-block font-medium underline underline-offset-4 hover:no-underline">
                {t('mk.plan.noLink')}
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
