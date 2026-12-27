'use client';

import { useRouter } from '@/lib/router';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useLanguage } from '@/lib/i18n/context';
import { useAnalytics } from '@/lib/analytics';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  CreditCard,
  Users,
  CheckCircle2,
  ArrowRight,
  Shield,
  Clock,
  Star,
} from 'lucide-react';
import { TrustpilotWidget } from '@/components/trustpilot/trustpilot-widget';
import { FullDemoCta } from '@/components/full-demo-cta';
import { AppSetupGuideCta } from '@/components/app-setup-guide-cta';
import { FastTestersTutorial } from '@/components/video-tutorial/fast-testers-tutorial';
import { PageFaqSection } from '@/components/page-faq-section';
import { AiEntityDefinition } from '@/components/ai-citation-summary';
import { FramedScreenshot } from '@/components/article/framed-screenshot';
import type { ScreenshotKey } from '@/components/article/screenshot-figure';
import { AnimatedSection } from '@/components/animated-section';


const steps = [
  {
    number: 1,
    titleKey: 'howItWorks.step1Title',
    descriptionKey: 'howItWorks.step1Desc',
    screen: null as ScreenshotKey | null,
  },
  {
    number: 2,
    titleKey: 'howItWorks.step2Title',
    descriptionKey: 'howItWorks.step2Desc',
    screen: 'optInLink' as ScreenshotKey | null,
  },
  {
    number: 3,
    titleKey: 'howItWorks.step3Title',
    descriptionKey: 'howItWorks.step3Desc',
    screen: 'timeline' as ScreenshotKey | null,
  },
  {
    number: 4,
    titleKey: 'howItWorks.step4Title',
    descriptionKey: 'howItWorks.step4Desc',
    screen: 'productionRequirements' as ScreenshotKey | null,
  },
];

const stats = [
  { labelKey: 'howItWorks.statSuccessRate', value: '$15', icon: Shield },
  { labelKey: 'howItWorks.statTesterAssignment', valueKey: 'pricing.compTimeFT', icon: Clock },
  { labelKey: 'howItWorks.statTestingPeriod', value: '16 Days', icon: Star },
  { labelKey: 'howItWorks.statProfessionalTesters', value: '15', icon: Users },
];

export default function HowItWorks({ proof }: { proof?: React.ReactNode }) {
  const { navigate, currentPath } = useRouter();
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-cyan-500/10" />
        <div className="absolute inset-0 hero-grid-pattern opacity-30" />
        {/* Floating decorative dots */}
        <div className="absolute top-20 left-[10%] w-3 h-3 rounded-full bg-blue-400/20 animate-float" />
        <div className="absolute top-32 right-[15%] w-2 h-2 rounded-full bg-cyan-400/20 animate-float-slow" />
        <div className="absolute bottom-24 left-[20%] w-4 h-4 rounded-full bg-blue-400/15 animate-float-delay" />
        <div className="absolute top-40 left-[60%] w-2 h-2 rounded-full bg-cyan-400/25 animate-float" />
        <div className="absolute bottom-16 right-[25%] w-3 h-3 rounded-full bg-blue-400/15 animate-float-slow" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <Badge
                variant="outline"
                className="mb-6 border-blue-400/30 text-blue-400 bg-blue-400/10 px-4 py-1.5 text-sm"
              >
                {t('howItWorks.badge')}
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {t('howItWorks.title')}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-xl">
                {t('howItWorks.subtitle')}
              </p>
              <div className="mt-6 max-w-xl mx-auto lg:mx-0">
                <AiEntityDefinition />
              </div>
            </div>
            {/* Hero video tutorial */}
            <div className="flex-1 max-w-md lg:max-w-lg w-full">
              <FastTestersTutorial variant="embed" analyticsLocation="how_it_works_hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Steps: text on one side, the real screen on the other */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <ol className="space-y-16 sm:space-y-24">
          {steps.map((step, index) => (
            <li key={step.number} className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div className={index % 2 ? 'lg:order-2' : undefined}>
                <span className="flex size-10 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                  {step.number}
                </span>
                <h2 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">{t(step.titleKey)}</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t(step.descriptionKey)}</p>
              </div>
              {step.screen ? (
                <FramedScreenshot name={step.screen} />
              ) : (
                <div className="rounded-xl border border-border bg-card p-8 shadow-xl shadow-blue-950/10">
                  <p className="text-5xl font-bold text-foreground">
                    $15<span className="text-lg font-medium text-muted-foreground"> {t('pricing.perOneTime')}</span>
                  </p>
                  <ul className="mt-6 space-y-3">
                    {['pricing.featureProfessionals', 'pricing.featurePeriod', 'pricing.featureReports', 'pricing.featureGuarantee'].map((key) => (
                      <li key={key} className="flex items-center gap-3 text-foreground">
                        <CheckCircle2 className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                        {t(key)}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm text-muted-foreground">{t('seoLanding.factStripe')}</p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-4">
        <AnimatedSection delay={100}>
          <FastTestersTutorial variant="cta" analyticsLocation="how_it_works_tutorial_cta" />
        </AnimatedSection>
      </section>

      <AppSetupGuideCta trackingId="how_it_works_setup_guide" />

      <FullDemoCta trackingId="how_it_works_full_demo" />

      {/* Stats Bar */}
      <AnimatedSection>
        <section className="relative border-y border-border bg-card/30 gradient-bg-section">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.labelKey} className="text-center hover-scale">
                    <div className="flex justify-center mb-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-400/10">
                        <Icon className="h-5 w-5 text-blue-400" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-foreground sm:text-3xl">
                      {'valueKey' in stat ? t(stat.valueKey!) : stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{t(stat.labelKey)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {proof}

      {/* CTA Section */}
      <PageFaqSection
        keyPrefix="howItWorks.faq"
        count={6}
        titleKey="howItWorks.faqTitle"
        subtitleKey="howItWorks.faqSubtitle"
        badgeKey="howItWorks.faqBadge"
        trackingPrefix="how-it-works-faq"
      />

      <AnimatedSection>
        <section className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-24">
          <div className="mb-8 flex justify-center">
            <TrustpilotWidget className="w-full max-w-md" align="center" />
          </div>
          <Card className="border-blue-400/20 bg-gradient-to-br from-blue-500/5 to-blue-500/10 backdrop-blur-sm">
            <CardContent className="p-8 sm:p-12 text-center">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl mb-4">
                {t('howItWorks.readyToStart')}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                {t('howItWorks.ctaDescription')}
              </p>
              <Button
                onClick={() => {
                  trackCta('how_it_works_cta');
                  goToGetStartedPricing(currentPath, navigate);
                }}
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-6 text-base rounded-xl cursor-pointer"
              >
                {t('howItWorks.startJourney')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </section>
      </AnimatedSection>
    </div>
  );
}
