'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, X } from 'lucide-react';
import { SCREENSHOTS, type ScreenshotKey } from '@/components/article/screenshot-figure';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/lib/analytics';
import { COMMUNITY_URL } from '@/lib/app-urls';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

type Layout = 'table' | 'compare' | 'steps' | 'timeline' | 'lists' | 'none';
type Chapter = { id: string; layout: Layout; href: string; shot?: ScreenshotKey };

/** Order matches the `closedTestingGuide.cN` texts. */
const CHAPTERS: Chapter[] = [
  { id: 'applies', layout: 'table', href: '/google-play-personal-developer-account' },
  { id: 'rule', layout: 'none', href: '/google-play-12-testers', shot: 'productionRequirements' },
  { id: 'setup', layout: 'steps', href: '/google-play-setup-guide', shot: 'optInLink' },
  { id: 'days', layout: 'timeline', href: '/how-it-works' },
  { id: 'breaks', layout: 'table', href: '/google-play-14-day-testing' },
  { id: 'testers', layout: 'lists', href: '/android-app-testers' },
  { id: 'your-part', layout: 'steps', href: '/resources/google-play-checklist', shot: 'dashboard' },
  { id: 'options', layout: 'compare', href: '/compare' },
  { id: 'price', layout: 'table', href: '/refund-policy' },
  { id: 'form', layout: 'timeline', href: '/google-play-production-access-questions', shot: 'reports' },
  { id: 'refused', layout: 'timeline', href: '/blog/app-rejected-google-play' },
  { id: 'live', layout: 'steps', href: '/google-play-production-access-12-testers', shot: 'tracks' },
];

/** Phones get a closer crop of the part that matters, so the screen stays readable. */
const SHOT_CROP: Partial<Record<ScreenshotKey, string>> = {
  productionRequirements: 'aspect-[3/2] object-[18%_0] sm:aspect-[1262/417]',
  optInLink: 'aspect-[4/3] object-[38%_100%] sm:aspect-[3/1]',
  dashboard: 'aspect-[4/3] object-left-top sm:aspect-[3/1]',
  reports: 'aspect-[4/3] object-top sm:aspect-[3/1]',
  tracks: 'aspect-[4/3] object-[70%_100%] sm:aspect-[3/1]',
};

const GOOGLE_RULE_URL = 'https://support.google.com/googleplay/android-developer/answer/14151465';

function Rows({ layout, rows }: { layout: Layout; rows: string[][] }) {
  if (layout === 'none') return null;

  if (layout === 'table') {
    const [head, ...body] = rows;
    return (
      <table className="w-full border-collapse text-start text-[15px] leading-snug">
        <thead>
          <tr className="border-b-2 border-border">
            {head.map((cell) => (
              <th key={cell} scope="col" className="w-1/2 py-2.5 pe-4 text-start text-sm font-medium text-muted-foreground">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map(([name, value]) => (
            <tr key={name} className="border-b border-border align-top">
              <th scope="row" className="py-3.5 pe-4 text-start font-normal text-foreground">
                {name}
              </th>
              <td className="py-3.5 font-semibold text-foreground">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (layout === 'compare') {
    // Our column comes first, so phones show it without scrolling sideways.
    const [head, ...body] = rows.map(([name, friends, community, service]) => [name, service, friends, community]);
    return (
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[34rem] border-collapse text-sm leading-snug">
          <thead>
            <tr className="border-b-2 border-border">
              <td className="p-3" />
              {head.slice(1).map((cell, i) => (
                <th
                  key={cell}
                  scope="col"
                  className={cn('p-3 text-start font-semibold', i === 0 && 'rounded-t-lg bg-blue-600 text-white')}
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map(([name, ...cells]) => (
              <tr key={name} className="border-b border-border align-top">
                <th scope="row" className="p-3 ps-0 text-start font-medium text-muted-foreground">
                  {name}
                </th>
                {cells.map((cell, i) => (
                  <td key={i} className={cn('p-3', i === 0 && 'bg-blue-50 font-semibold dark:bg-blue-500/15')}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (layout === 'lists') {
    return (
      <div className="grid gap-6 rounded-xl bg-muted/60 p-5 sm:grid-cols-2 sm:p-6">
        {rows.map(([heading, ...items], column) => {
          const Icon = column === 0 ? Check : X;
          return (
            <div key={heading}>
              <h4 className="font-semibold text-foreground">{heading}</h4>
              <ul className="mt-3 space-y-3 text-[15px] leading-snug text-foreground">
                {items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Icon
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        column === 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                      )}
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    );
  }

  if (layout === 'timeline') {
    return (
      <dl className="divide-y divide-border border-y border-border text-[15px] leading-snug">
        {rows.map(([label, text]) => (
          <div key={label} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-5">
            <dt className="font-semibold text-foreground">{label}</dt>
            <dd className="text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <ol className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {rows.map(([label, text], i) => (
        <li key={label} className="flex gap-3 text-[15px] leading-snug">
          <span className="w-5 shrink-0 font-bold tabular-nums text-blue-700 dark:text-blue-300" aria-hidden>
            {i + 1}
          </span>
          <span>
            <strong className="block font-semibold text-foreground">{label}</strong>
            <span className="text-muted-foreground">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Twelve questions about closed testing. Every answer is in the HTML, so search engines and
 * find-in-page tools see all of them. Phones get an accordion, larger screens a list beside the answer.
 */
export function HomeClosedTestingExplained() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const { t } = useLanguage();
  const { navigate, currentPath } = useRouter();
  const { trackCta } = useAnalytics();

  const open = (index: number, moveFocus = false) => {
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    setActive(!wide && index === active ? -1 : index);
    requestAnimationFrame(() => {
      const button = buttons.current[index];
      if (!button) return;
      if (moveFocus) button.focus({ preventScroll: true });
      // Closing a long answer above moves the page on phones; bring the new one back into view.
      const target = wide ? button.closest('[data-guide]') : button;
      const top = target?.getBoundingClientRect().top ?? 0;
      if (top < 72 || top > window.innerHeight - 80) window.scrollBy({ top: top - 88 });
    });
  };

  return (
    <section
      className="border-t border-border/40 bg-[#eef2f7] py-16 dark:bg-slate-950/50 sm:py-20"
      aria-labelledby="closed-testing-explained-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl sm:mb-10">
          <h2
            id="closed-testing-explained-title"
            className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {t('closedTestingGuide.title')}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('closedTestingGuide.subtitle')}
          </p>
        </div>

        <div
          data-guide
          role="group"
          aria-label={t('closedTestingGuide.navAriaLabel')}
          className="relative overflow-hidden rounded-2xl border border-border bg-card lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:grid-rows-[0.75rem_repeat(12,auto)_minmax(0.75rem,1fr)]"
        >
          <div
            className="hidden border-e border-border bg-muted/50 lg:col-start-1 lg:row-start-1 lg:row-end-[-1] lg:block"
            aria-hidden
          />
          {CHAPTERS.map(({ id, layout, href, shot }, i) => {
            const key = `closedTestingGuide.c${i + 1}`;
            const isActive = i === active;
            const rows = t(`${key}.rows`)
              .split('\n')
              .map((row) => row.split('\t'));
            const note = t(`${key}.note`);
            const hasNote = Boolean(note) && note !== `${key}.note`;
            const picture = shot ? SCREENSHOTS[shot] : null;
            const isLast = i === CHAPTERS.length - 1;

            return (
              <div key={id} className="border-b border-border last:border-b-0 lg:contents">
                <button
                  ref={(node) => {
                    buttons.current[i] = node;
                  }}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`closed-testing-${id}`}
                  onClick={() => open(i)}
                  style={{ gridRowStart: i + 2 }}
                  className={cn(
                    'relative flex w-full items-center gap-3 px-4 py-4 text-start text-[15px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 sm:px-6',
                    'lg:col-start-1 lg:mx-3 lg:w-auto lg:rounded-lg lg:px-3 lg:py-3 lg:text-sm',
                    isActive
                      ? 'text-blue-800 dark:text-blue-200 lg:bg-blue-600 lg:text-white lg:dark:text-white'
                      : 'text-foreground hover:bg-muted'
                  )}
                >
                  <span className="w-5 shrink-0 tabular-nums opacity-70" aria-hidden>
                    {i + 1}
                  </span>
                  <span className="flex-1">{t(`${key}.nav`)}</span>
                  <ChevronDown
                    className={cn('size-4 shrink-0 transition-transform lg:hidden', isActive && 'rotate-180')}
                    aria-hidden
                  />
                </button>

                <div
                  id={`closed-testing-${id}`}
                  className={cn(
                    'flex-col gap-6 px-4 pb-6 pt-1 sm:px-6 lg:col-start-2 lg:row-start-1 lg:row-end-[-1] lg:p-10',
                    isActive ? 'flex' : 'hidden'
                  )}
                >
                  <div>
                    <h3 className="text-balance text-2xl font-bold leading-tight text-foreground lg:text-3xl">
                      {t(`${key}.title`)}
                    </h3>
                    <p className="mt-3 max-w-[65ch] text-pretty leading-relaxed text-muted-foreground">
                      {t(`${key}.lead`)}
                    </p>
                  </div>

                  <Rows layout={layout} rows={rows} />

                  {picture ? (
                    <figure>
                      <Image
                        src={picture.src}
                        width={picture.width}
                        height={picture.height}
                        alt={picture.alt}
                        sizes="(max-width: 1024px) 100vw, 860px"
                        className={cn('w-full rounded-lg border border-border object-cover', shot && SHOT_CROP[shot])}
                      />
                      <figcaption className="mt-2 text-sm text-muted-foreground">
                        {t(picture.demo ? 'closedTestingGuide.shotDemo' : 'closedTestingGuide.shotConsole')}
                      </figcaption>
                    </figure>
                  ) : null}

                  {hasNote ? (
                    <p className="rounded-lg bg-blue-50 p-4 text-[15px] leading-relaxed text-foreground dark:bg-blue-500/15">
                      {note}
                    </p>
                  ) : null}

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-border pt-5">
                    <Link
                      href={href}
                      className="font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300"
                    >
                      {t(`${key}.link`)}
                    </Link>
                    {isLast ? (
                      <div className="flex flex-wrap gap-3">
                        <Button
                          className="bg-blue-600 font-semibold text-white hover:bg-blue-700"
                          onClick={() => {
                            trackCta('closed_testing_guide_start');
                            goToGetStartedPricing(currentPath, navigate);
                          }}
                        >
                          {t('closedTestingGuide.ctaStart')}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            trackCta('closed_testing_guide_community');
                            navigate(COMMUNITY_URL);
                          }}
                        >
                          {t('closedTestingGuide.ctaCommunity')}
                        </Button>
                      </div>
                    ) : (
                      <Button variant="outline" onClick={() => open(i + 1, true)}>
                        <span>
                          {t('closedTestingGuide.next')}: {t(`closedTestingGuide.c${i + 2}.nav`)}
                        </span>
                        <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          <a
            href={GOOGLE_RULE_URL}
            target="_blank"
            rel="noopener"
            className="underline underline-offset-4 hover:no-underline"
          >
            {t('closedTestingGuide.source')}
          </a>
        </p>
      </div>
    </section>
  );
}
