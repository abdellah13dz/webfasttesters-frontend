'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APP_DEMO_URL } from '@/lib/app-urls';
import { usePricingPlans } from '@/lib/hooks/use-pricing-plans';
import { useLanguage } from '@/lib/i18n/context';
import { formatPlanPrice } from '@/lib/pricing';
import { PRICING_SECTION_ID } from '@/lib/pricing-navigation';

/** Checkout takes 10% off orders of more than 5 apps. This only previews it. */
const DISCOUNT_FROM = 6;
const DISCOUNT = 0.1;
const MAX_APPS = 50;
const INCLUDED = [1, 2, 3, 4, 5, 6];

export function PriceBoard({
  title,
  subtitle,
  headingLevel: Heading = 'h2',
  onStart,
}: {
  title: string;
  subtitle: string;
  headingLevel?: 'h1' | 'h2';
  onStart: () => void;
}) {
  const { t } = useLanguage();
  const { primaryPlan } = usePricingPlans();
  const [apps, setApps] = useState(1);

  const plan = primaryPlan ?? { price: 15, currency: 'USD' };
  const discounted = apps >= DISCOUNT_FROM;
  const perApp = plan.price * (discounted ? 1 - DISCOUNT : 1);
  const label = (price: number) => formatPlanPrice({ ...plan, price: Math.round(price * 100) / 100 });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <Heading className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{title}</Heading>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{subtitle}</p>
      </div>

      <div
        id={PRICING_SECTION_ID}
        className="mt-8 grid overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-blue-950/10 sm:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div className="flex flex-col bg-[#0a1c42] p-6 text-white sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <p id="price-board-apps" className="font-medium">
              {t('mk.price.apps')}
            </p>
            <div className="flex items-center gap-1 rounded-full bg-white/10 p-1" role="group" aria-labelledby="price-board-apps">
              <button
                type="button"
                onClick={() => setApps((n) => Math.max(1, n - 1))}
                disabled={apps === 1}
                aria-label={t('mk.price.fewer')}
                className="flex size-10 items-center justify-center rounded-full outline-none hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40"
              >
                <Minus className="size-4" aria-hidden />
              </button>
              <output className="w-8 text-center text-lg font-bold tabular-nums" aria-live="polite">
                {apps}
              </output>
              <button
                type="button"
                onClick={() => setApps((n) => Math.min(MAX_APPS, n + 1))}
                disabled={apps === MAX_APPS}
                aria-label={t('mk.price.more')}
                className="flex size-10 items-center justify-center rounded-full outline-none hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40"
              >
                <Plus className="size-4" aria-hidden />
              </button>
            </div>
          </div>

          <p className="mt-8 text-7xl font-bold tracking-tight tabular-nums sm:text-8xl" dir="ltr">
            <span className="block rtl:text-right">{label(perApp * apps)}</span>
          </p>
          <p className="mt-3 text-lg text-[#c6d4f1]">{t('mk.price.once')}</p>
          <p className="mt-4 min-h-12 leading-snug text-[#8ff0de]">
            {discounted ? t('mk.price.discountOn').replace('{price}', label(perApp)) : t('mk.price.discountHint')}
          </p>

          <Button
            size="lg"
            onClick={onStart}
            className="mt-8 h-14 w-full bg-white text-base font-bold text-[#0a1c42] hover:bg-blue-50 lg:mt-auto"
          >
            {t('mk.price.cta')}
          </Button>
          <p className="mt-4 text-sm text-[#c6d4f1]">{t('mk.price.stripe')}</p>
        </div>

        <div className="p-6 sm:p-10">
          <h3 className="text-xl font-bold text-foreground">{t('mk.price.includedTitle')}</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {INCLUDED.map((n) => (
              <li key={n} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden />
                <div>
                  <p className="font-semibold leading-snug text-foreground">{t(`mk.price.i${n}`)}</p>
                  <p className="mt-1 text-[15px] leading-snug text-muted-foreground">{t(`mk.price.i${n}d`)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t border-border pt-6">
            <p className="leading-relaxed text-foreground">{t('mk.price.honest')}</p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium text-blue-700 dark:text-blue-300">
              <Link href="/refund-policy" className="underline underline-offset-4 hover:no-underline">
                {t('mk.price.refund')}
              </Link>
              <a href={APP_DEMO_URL} target="_blank" rel="noopener" className="underline underline-offset-4 hover:no-underline">
                {t('mk.demo.open')}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
