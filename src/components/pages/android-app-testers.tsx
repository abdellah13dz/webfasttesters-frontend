'use client';

import Link from 'next/link';
import { ClosingBand } from '@/components/marketing/closing-band';
import { FaqColumns } from '@/components/marketing/faq-columns';
import { OptionTable } from '@/components/marketing/option-table';
import { PriceBoard } from '@/components/marketing/price-board';
import { ShareAndSafety } from '@/components/marketing/share-and-safety';
import { StepArt } from '@/components/marketing/step-art';
import { TestedAppsStrip } from '@/components/marketing/tested-apps-strip';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/lib/analytics';
import { APP_SIGNUP_URL } from '@/lib/app-urls';
import { HIRE_TESTERS_FAQ } from '@/lib/faq-i18n-items';
import { useLanguage } from '@/lib/i18n/context';
import { useRouter } from '@/lib/router';
import type { TestedApp } from '@/lib/tested-apps';

export default function AndroidAppTestersPage({
  proof,
  apps,
  appCount,
}: {
  proof?: React.ReactNode;
  apps: TestedApp[];
  appCount: number;
}) {
  const { navigate } = useRouter();
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();
  const start = (location: string) => {
    trackCta('hire_testers_cta', { cta_location: location, destination_type: 'signup' });
    navigate(APP_SIGNUP_URL);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border/40 bg-blue-600/5 dark:bg-blue-400/5">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
          <div>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">{t('androidAppTesters.heroTitle')}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{t('mk.hire.lead')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => start('hero')} className="h-13 bg-blue-600 px-7 text-base font-bold text-white hover:bg-blue-700">
                {t('androidAppTesters.ctaGetTesters')}
              </Button>
              <Button size="lg" variant="outline" asChild className="h-13 px-7 text-base font-semibold">
                <Link href="/how-it-works">{t('nav.how')}</Link>
              </Button>
            </div>
          </div>
          <StepArt name="testers" large />
        </div>
      </section>

      <TestedAppsStrip apps={apps} total={appCount} />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('mk.hire.who')}</h2>
          <dl className="mt-10 grid gap-x-12 border-t border-border lg:grid-cols-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="border-b border-border py-6">
                <dt className="text-xl font-bold">{t(`androidAppTesters.feature${i}Title`)}</dt>
                <dd className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">{t(`androidAppTesters.feature${i}Desc`)}</dd>
              </div>
            ))}
            <div className="border-b border-border py-6">
              <dt className="text-xl font-bold">{t('mk.hire.notTitle')}</dt>
              <dd className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">{t('mk.hire.not')}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-t border-border/40 bg-muted/40 py-16 sm:py-24">
        <PriceBoard title={t('mk.price.title')} subtitle={t('mk.price.subtitle')} onStart={() => start('price')} />
      </section>

      <section className="border-t border-border/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('closedTestingGuide.c8.title')}</h2>
          <p className="mb-8 mt-3 max-w-2xl text-lg text-muted-foreground">{t('closedTestingGuide.c8.lead')}</p>
          <OptionTable />
        </div>
      </section>

      <ShareAndSafety />

      {proof}

      <section className="border-t border-border/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('mk.hire.faq')}</h2>
          <FaqColumns
            className="mt-8"
            items={HIRE_TESTERS_FAQ.map((i) => ({
              id: `hire-${i}`,
              question: t(`homeFaq.fallback${i}Q`),
              answer: t(`homeFaq.fallback${i}A`),
            }))}
          />
        </div>
      </section>

      <ClosingBand onStart={() => start('bottom')} />
    </div>
  );
}
