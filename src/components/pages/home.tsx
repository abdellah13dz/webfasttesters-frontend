'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CroHero } from '@/components/home/cro-hero';
import { HeroDecorBackground } from '@/components/home/hero-video-embed';
import { HomeClosedTestingExplained } from '@/components/home/home-closed-testing-explained';
import { HomeFaqSection } from '@/components/home/home-faq-section';
import { HomeTrustBar } from '@/components/home/home-trust-bar';
import { LiveDemoDashboard } from '@/components/live-demo-dashboard';
import { ClosingBand } from '@/components/marketing/closing-band';
import { PriceBoard } from '@/components/marketing/price-board';
import { ReviewWall, pickWallReviews } from '@/components/marketing/review-wall';
import { ShareAndSafety } from '@/components/marketing/share-and-safety';
import { TestedAppsStrip } from '@/components/marketing/tested-apps-strip';
import { GuideIndex } from '@/components/marketing/guide-index';
import { OptionTable } from '@/components/marketing/option-table';
import { SampleReports } from '@/components/marketing/sample-reports';
import { TestPlanner } from '@/components/marketing/test-planner';
import { TestJourney } from '@/components/marketing/test-journey';
import { Button } from '@/components/ui/button';
import { FastTestersTutorial } from '@/components/video-tutorial/fast-testers-tutorial';
import { useSectionViewTracking } from '@/hooks/use-section-view-tracking';
import { useAnalytics } from '@/lib/analytics';
import { APP_DEMO_URL } from '@/lib/app-urls';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing, usePricingSectionScroll } from '@/lib/pricing-navigation';
import { fetchPublicReviews } from '@/lib/reviews-api';
import { useRouter } from '@/lib/router';
import type { TestedApp } from '@/lib/tested-apps';
import type { Review } from '@/lib/types/review';

const OTHER_WAYS = [
  { title: 'mk.agency.title', text: 'mk.agency.text', label: 'mk.agency.cta', path: '/guides/enterprise-onboarding', cta: 'home_agency' },
  { title: 'home.communityTitle', text: 'home.communityDescription', label: 'home.communityCta', path: '/free-testers', cta: 'community_join' },
];

export default function HomePage({
  initialReviews = [],
  apps = [],
  appCount = 0,
}: {
  initialReviews?: Review[];
  apps?: TestedApp[];
  appCount?: number;
}) {
  const { navigate, currentPath } = useRouter();
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();
  const [reviews, setReviews] = useState<Review[]>(() => pickWallReviews(initialReviews));
  const pricingSectionRef = useSectionViewTracking('view_pricing', '/');
  const reviewsSectionRef = useSectionViewTracking('reviews_view', '/');
  usePricingSectionScroll('home');

  useEffect(() => {
    if (initialReviews.length > 0) return;
    fetchPublicReviews({ limit: 30 })
      .then((all) => setReviews(pickWallReviews(all)))
      .catch(() => {
        // The section stays hidden when reviews cannot be loaded.
      });
  }, [initialReviews.length]);

  return (
    <div className="min-h-screen bg-background text-foreground">
     
      {/* ═══════════════════════════════════════════════════════════════════
          CRO HERO — Primary conversion section (above the fold)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-x-clip border-b border-border/40 hero-y">
        <HeroDecorBackground />
        <CroHero />
      </section>

      <HomeTrustBar />

      <TestedAppsStrip apps={apps} total={appCount} />

      <TestJourney />

      <TestPlanner
        onStart={() => {
          trackCta('home_planner_cta', { cta_location: 'home_planner', destination_type: 'signup' });
          goToGetStartedPricing(currentPath, navigate, 'home_planner');
        }}
      />

      <section
        ref={pricingSectionRef as React.RefObject<HTMLElement>}
        className="border-t border-border/40 py-16 sm:py-24"
      >
        <PriceBoard
          title={t('mk.price.title')}
          subtitle={t('mk.price.subtitle')}
          onStart={() => {
            trackCta('pricing_cta', { cta_location: 'home_pricing', destination_type: 'signup' });
            goToGetStartedPricing(currentPath, navigate, 'home_pricing');
          }}
        />
      </section>

      <section className="border-t border-border/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t('mk.demo.title')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t('mk.demo.lead')}</p>
          </div>
          <div className="mt-10" dir="ltr">
            <LiveDemoDashboard />
          </div>
          <p className="mt-6">
            <a
              href={APP_DEMO_URL}
              target="_blank"
              rel="noopener"
              onClick={() => trackCta('home_full_demo')}
              className="font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300"
            >
              {t('mk.demo.open')}
            </a>
          </p>
        </div>
      </section>

      <SampleReports />

      <ShareAndSafety />

      <section className="border-t border-border/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('closedTestingGuide.c8.title')}</h2>
          <p className="mb-8 mt-3 max-w-2xl text-lg text-muted-foreground">{t('closedTestingGuide.c8.lead')}</p>
          <OptionTable />
        </div>
      </section>

      {reviews.length > 0 ? (
        <section
          ref={reviewsSectionRef as React.RefObject<HTMLElement>}
          className="border-t border-border/40 bg-muted/40 py-16 sm:py-24"
        >
          <ReviewWall reviews={reviews} />
        </section>
      ) : null}

      <section className="border-t border-border/40 py-14 sm:py-16">
        <FastTestersTutorial variant="section" analyticsLocation="home_tutorial_section" className="py-2" />
      </section>

      <HomeClosedTestingExplained />

      <HomeFaqSection />

      <GuideIndex />

      <section className="border-t border-border/40 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-2 md:gap-16 lg:px-8">
          {OTHER_WAYS.map(({ title, text, label, path, cta }) => (
            <div key={path} className="flex flex-col items-start">
              <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">{t(title)}</h2>
              <p className="mb-6 mt-3 leading-relaxed text-muted-foreground">{t(text)}</p>
              <Button size="lg" variant="outline" asChild className="mt-auto h-12 px-6 text-base font-semibold">
                <Link href={path} onClick={() => trackCta(cta)}>
                  {t(label)}
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      <ClosingBand
        onStart={() => {
          trackCta('bottom_cta');
          goToGetStartedPricing(currentPath, navigate, 'home_bottom');
        }}
      />
    </div>
  );
}
