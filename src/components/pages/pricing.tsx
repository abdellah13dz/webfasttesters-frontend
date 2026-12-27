'use client';

import { useRouter } from '@/lib/router';
import { APP_SIGNUP_URL } from '@/lib/app-urls';
import { PRICING_FAQ } from '@/lib/faq-i18n-items';
import { useLanguage } from '@/lib/i18n/context';
import { useAnalytics } from '@/lib/analytics';
import { useSectionViewTracking } from '@/hooks/use-section-view-tracking';
import { ClosingBand } from '@/components/marketing/closing-band';
import { FaqColumns } from '@/components/marketing/faq-columns';
import { OptionTable } from '@/components/marketing/option-table';
import { PriceBoard } from '@/components/marketing/price-board';
import { TestJourney } from '@/components/marketing/test-journey';
import { usePricingSectionScroll } from '@/lib/pricing-navigation';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const enterpriseFeatureKeys = [
  'pricing.entVolumeDiscount',
  'pricing.entDedicatedManager',
  'pricing.entPriorityAssignment',
  'pricing.entCustomPlans',
];

export default function Pricing({ proof }: { proof?: React.ReactNode }) {
  const { navigate } = useRouter();
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();
  const plansRef = useSectionViewTracking('view_pricing', '/pricing');
  usePricingSectionScroll('pricing');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section ref={plansRef} className="bg-muted/40 py-12 sm:py-16 lg:py-20">
        <PriceBoard
          headingLevel="h1"
          title={t('pricing.title')}
          subtitle={t('mk.price.subtitle')}
          onStart={() => {
            trackCta('pricing_get_started');
            navigate(APP_SIGNUP_URL);
          }}
        />
      </section>

      <section className="border-t border-border/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('closedTestingGuide.c8.title')}</h2>
          <p className="mb-8 mt-3 max-w-2xl text-lg text-muted-foreground">{t('closedTestingGuide.c8.lead')}</p>
          <OptionTable />
        </div>
      </section>

      <TestJourney />

      {proof}

      <section className="border-t border-border/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('pricing.faqTitle')}</h2>
          <FaqColumns
            className="mt-8"
            items={PRICING_FAQ.map(([question, answer]) => ({ id: question, question: t(question), answer: t(answer) }))}
          />
        </div>
      </section>

      <section className="border-t border-border/40 bg-muted/40 py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight">{t('pricing.multipleApps')}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t('pricing.enterpriseDesc')}</p>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                trackCta('pricing_enterprise_contact');
                navigate('/contact-us');
              }}
              className="mt-6 h-12 px-6 text-base font-semibold"
            >
              {t('pricing.contactSales')}
            </Button>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {enterpriseFeatureKeys.map((key) => (
              <li key={key} className="flex gap-2.5 font-medium leading-snug">
                <Check className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden />
                {t(key)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand
        onStart={() => {
          trackCta('pricing_bottom_cta');
          navigate(APP_SIGNUP_URL);
        }}
      />
    </div>
  );
}
