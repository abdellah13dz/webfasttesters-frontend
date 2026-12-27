'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FramedScreenshot } from '@/components/article/framed-screenshot';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';

/** Same rule as checkout: $15 per app, 10% off when the order has more than 5 apps. */
const PRICE_ROWS = [1, 3, 5, 6, 10].map((apps) => {
  const perApp = apps > 5 ? 13.5 : 15;
  return { apps, perApp, total: apps * perApp };
});

const money = (value: number) => `$${Number.isInteger(value) ? value : value.toFixed(2)}`;

export default function GuideEnterprisePage({ proof }: { proof?: ReactNode }) {
  const { navigate, currentPath } = useRouter();
  const { t } = useLanguage();
  const start = () => goToGetStartedPricing(currentPath, navigate);

  return (
    <div className="bg-background text-foreground">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t('agency.title')}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{t('agency.intro')}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="min-h-12 bg-blue-600 text-white hover:bg-blue-700" onClick={start}>
              {t('agency.start')}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-12">
              <Link href="/contact-us">{t('agency.quote')}</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{t('agency.facts')}</p>
        </div>
        <FramedScreenshot name="dashboard" priority />
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <FramedScreenshot name="reports" className="order-last lg:order-first" />
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{t('agency.stepsTitle')}</h2>
            <ol className="mt-6 space-y-6">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">{n}</span>
                  <div>
                    <h3 className="font-semibold">{t(`agency.s${n}T`)}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{t(`agency.s${n}B`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{t('agency.priceTitle')}</h2>
          <table className="mt-6 w-full text-start tabular-nums">
            <thead>
              <tr className="border-b border-border text-sm text-muted-foreground">
                <th scope="col" className="py-2 text-start font-medium">{t('agency.priceApps')}</th>
                <th scope="col" className="py-2 text-start font-medium">{t('agency.pricePer')}</th>
                <th scope="col" className="py-2 text-end font-medium">{t('agency.priceTotal')}</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.map((row) => (
                <tr key={row.apps} className="border-b border-border/60">
                  <th scope="row" className="py-3 text-start font-semibold">{row.apps}</th>
                  <td className="py-3">
                    {money(row.perApp)}
                    {row.perApp < 15 ? (
                      <span className="ms-2 rounded bg-emerald-600/10 px-1.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">−10%</span>
                    ) : null}
                  </td>
                  <td className="py-3 text-end font-semibold">{money(row.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-muted-foreground">{t('agency.priceNote')}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t('agency.priceMore')}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{t('agency.fitTitle')}</h2>
          <ul className="mt-6 space-y-4">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="flex gap-3 leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden />
                <span>{t(`agency.fit${n}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {proof}

      <section className="border-t border-border bg-blue-600/5 dark:bg-blue-400/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">{t('agency.endTitle')}</h2>
            <p className="mt-2 text-muted-foreground">{t('agency.endBody')}</p>
          </div>
          <Button size="lg" className="min-h-12 shrink-0 bg-blue-600 text-white hover:bg-blue-700" onClick={start}>
            {t('agency.start')}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Button>
        </div>
      </section>
    </div>
  );
}
