'use client';

import { useLanguage } from '@/lib/i18n/context';

/**
 * Home hero picture: 15 phones, 16 days each, with Google's minimum (12 testers for 14 days)
 * outlined inside. Drawn in code so it stays sharp, follows the page language and direction,
 * and adds no image download.
 */
const STEP = 26;
const PHONES = 36;
const DAYS = 16;
const TESTERS = 15;
const WIDTH = PHONES + DAYS * STEP;
const HEIGHT = TESTERS * STEP;
const MIN_WIDTH = 14 * STEP;
const MIN_HEIGHT = 12 * STEP;

const dayCenter = (day: number) => `${((PHONES + (day - 0.5) * STEP) / WIDTH) * 100}%`;

export function TestCoverageVisual() {
  const { t } = useLanguage();

  return (
    <figure className="mx-auto w-full max-w-lg lg:max-w-none">
      <div className="rounded-3xl bg-[#0a1c42] p-5 text-white shadow-2xl shadow-blue-950/25 ring-1 ring-white/10 sm:p-7">
        <p className="text-balance text-xl font-bold leading-snug sm:text-2xl">{t('croHero.testTitle')}</p>

        <div className="relative mt-5 h-5 text-xs font-medium text-[#b9c9ea]" aria-hidden>
          <span className="absolute start-0">{t('croHero.testDay')}</span>
          {[1, 14, 16].map((day) => (
            <span key={day} className="absolute w-6 -ms-3 text-center tabular-nums" style={{ insetInlineStart: dayCenter(day) }}>
              {day}
            </span>
          ))}
        </div>

        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mt-1 block h-auto w-full rtl:-scale-x-100" aria-hidden>
          <defs>
            <pattern id="tcv-phone" width={PHONES} height={STEP} patternUnits="userSpaceOnUse">
              <rect x="5" y="2" width="13" height="22" rx="3" fill="#dbe7ff" />
              <rect x="7" y="5" width="9" height="14" rx="1" fill="#0a1c42" />
              <rect x="9.5" y="20.5" width="4" height="1.5" rx=".75" fill="#0a1c42" />
            </pattern>
            <pattern id="tcv-min" x={PHONES} width={STEP} height={STEP} patternUnits="userSpaceOnUse">
              <rect x="3" y="3" width="20" height="20" rx="5" fill="#4f8dff" />
            </pattern>
            <pattern id="tcv-extra" x={PHONES} width={STEP} height={STEP} patternUnits="userSpaceOnUse">
              <rect x="3" y="3" width="20" height="20" rx="5" fill="#5eead4" />
            </pattern>
            <pattern id="tcv-empty" x={PHONES} width={STEP} height={STEP} patternUnits="userSpaceOnUse">
              <rect x="3" y="3" width="20" height="20" rx="5" fill="#ffffff" fillOpacity=".08" />
            </pattern>
          </defs>
          <rect width={PHONES} height={HEIGHT} fill="url(#tcv-phone)" />
          <rect x={PHONES} width={DAYS * STEP} height={HEIGHT} fill="url(#tcv-empty)" />
          <g className="test-coverage-fill">
            <rect x={PHONES} width={MIN_WIDTH} height={MIN_HEIGHT} fill="url(#tcv-min)" />
            <rect x={PHONES + MIN_WIDTH} width={2 * STEP} height={HEIGHT} fill="url(#tcv-extra)" />
            <rect x={PHONES} y={MIN_HEIGHT} width={MIN_WIDTH} height={3 * STEP} fill="url(#tcv-extra)" />
          </g>
          <rect x={PHONES + 0.5} y="1" width={MIN_WIDTH - 1} height={MIN_HEIGHT - 1} rx="8" fill="none" stroke="#ffffff" strokeWidth="2" />
        </svg>

        <ul className="mt-5 grid gap-2.5 text-sm leading-snug sm:grid-cols-2 sm:gap-4">
          <li className="flex gap-2.5">
            <span className="mt-0.5 size-4 shrink-0 rounded border-2 border-white bg-[#4f8dff]" aria-hidden />
            {t('croHero.testMinimum')}
          </li>
          <li className="flex gap-2.5">
            <span className="mt-0.5 size-4 shrink-0 rounded bg-[#5eead4]" aria-hidden />
            {t('croHero.testMargin')}
          </li>
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">{t('croHero.demoCaption')}</figcaption>
    </figure>
  );
}
