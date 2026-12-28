'use client';

import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FramedScreenshot } from '@/components/article/framed-screenshot';
import { ClosedTestScene } from '@/components/home/closed-test-scene';
import { SampleReports } from '@/components/marketing/sample-reports';
import { TestPlanner } from '@/components/marketing/test-planner';
import { useAnalytics } from '@/lib/analytics';
import { useLanguage } from '@/lib/i18n/context';
import type { LocaleLanding } from '@/lib/locale-landing';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';
import { TRUSTPILOT_REVIEW_URL, TRUSTPILOT_SNAPSHOT } from '@/lib/trustpilot';

const COMPARE_ROWS = ['compCost', 'compTime', 'compTesters', 'compReports'];

export function LocaleLandingPage({ content, proof }: { content: LocaleLanding; proof: React.ReactNode }) {
  const { t } = useLanguage();
  const { trackCta, trackFaq } = useAnalytics();
  const { currentPath, navigate } = useRouter();

  const cta = (location: string) => (
    <Button
      size="lg"
      className="h-12 bg-blue-600 px-7 font-semibold text-white hover:bg-blue-700"
      onClick={() => {
        trackCta('hero_cta', { cta_location: location, destination_type: 'signup' }, 'signup_click');
        goToGetStartedPricing(currentPath, navigate, location);
      }}
    >
      {t('seoLanding.ctaButton')} — $15
      <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
    </Button>
  );

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-blue-50/60 dark:bg-blue-950/20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14 lg:px-8">
          <div>
            <h1 className="text-balance text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{content.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{content.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {cta('locale_hero')}
              <Button asChild size="lg" variant="outline" className="h-12 px-7 font-semibold">
                <Link href="/pricing">{t('seoLanding.pricingLink')}</Link>
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <li>{t('seoLanding.factPrice')}</li>
              <li>{t('seoLanding.factStripe')}</li>
              <li>
                <Link href="/refund-policy" className="underline underline-offset-2 hover:text-foreground">
                  {t('seoLanding.factRefund')}
                </Link>
              </li>
              <li>
                <a href={TRUSTPILOT_REVIEW_URL} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-foreground">
                  {t('seoLanding.factTrustpilot')
                    .replace('{rating}', TRUSTPILOT_SNAPSHOT.rating)
                    .replace('{count}', String(TRUSTPILOT_SNAPSHOT.count))}
                </a>
              </li>
            </ul>
          </div>
          <ClosedTestScene />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-14 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{content.ruleTitle}</h2>
          {content.rule.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="grid content-start gap-4">
          {[
            { label: content.googleLabel, testers: 12, days: 14, own: false },
            { label: content.serviceLabel, testers: 15, days: 16, own: true },
          ].map((row) => (
            <div
              key={row.label}
              className={`rounded-xl p-6 ${row.own ? 'bg-blue-600 text-white' : 'border border-border bg-card text-foreground'}`}
            >
              <dt className="font-semibold">{row.label}</dt>
              <dd className="mt-3 flex flex-wrap gap-x-10 gap-y-2">
                <span>
                  <span className="text-4xl font-bold">{row.testers}</span> {content.testers}
                </span>
                <span>
                  <span className="text-4xl font-bold">{row.days}</span> {content.days}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <TestPlanner
        onStart={() => {
          trackCta('hero_cta', { cta_location: 'locale_planner', destination_type: 'signup' }, 'signup_click');
          goToGetStartedPricing(currentPath, navigate, 'locale_planner');
        }}
      />

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">{t('howItWorks.title')}</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((step) => (
              <li key={step}>
                <span className="flex size-10 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                  {step}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{t(`howItWorks.step${step}Title`)}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t(`howItWorks.step${step}Desc`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{content.setupTitle}</h2>
          <ol className="mt-6 list-decimal space-y-3 ps-6 leading-relaxed text-muted-foreground marker:font-semibold marker:text-foreground">
            {content.setup.map((item) => (
              <li key={item} className="ps-1">{item}</li>
            ))}
          </ol>
        </div>
        <div>
          <FramedScreenshot name="closedRelease" />
          <h2 className="mt-10 text-xl font-bold">{content.mistakesTitle}</h2>
          <ul className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
            {content.mistakes.map((item) => (
              <li key={item} className="flex gap-3">
                <X className="mt-1 size-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SampleReports />

      <section>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">{content.compareTitle}</h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full border-collapse text-start">
              <thead>
                <tr className="bg-muted/60">
                  <td className="px-4 py-3" />
                  <th scope="col" className="px-4 py-3 text-start font-semibold">Fast Testers</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{t('pricing.diyCol')}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 text-start font-medium">{t(`pricing.${row}`)}</th>
                    <td className="px-4 py-3 font-medium text-blue-700 dark:text-blue-300">{t(`pricing.${row}FT`)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{t(`pricing.${row}Diy`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8">{cta('locale_compare')}</div>
        </div>
      </section>

      {proof}

      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">{content.faqTitle}</h2>
          <Accordion type="single" collapsible className="mt-6 border-t border-border">
            {content.faq.map((item, index) => (
              <AccordionItem key={item.question} value={`faq-${index}`}>
                <AccordionTrigger
                  className="min-h-12 py-4 text-start text-base font-semibold hover:no-underline"
                  onClick={() => trackFaq(`locale-${currentPath}-${index}`)}
                >
                  {item.question}
                </AccordionTrigger>
                <AccordionContent forceMount className="pb-4 text-base leading-relaxed text-muted-foreground data-[state=closed]:hidden">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-10">{cta('locale_end')}</div>
        </div>
      </section>
    </div>
  );
}
