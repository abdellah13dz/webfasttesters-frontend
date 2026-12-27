'use client';

import { FramedScreenshot } from '@/components/article/framed-screenshot';
import type { ScreenshotKey } from '@/components/article/screenshot-figure';
import { ClosingBand } from '@/components/marketing/closing-band';
import { PageFaqSection } from '@/components/page-faq-section';
import { Button } from '@/components/ui/button';
import { FastTestersTutorial } from '@/components/video-tutorial/fast-testers-tutorial';
import { useAnalytics } from '@/lib/analytics';
import { APP_DEMO_URL, APP_SETUP_GUIDE_URL } from '@/lib/app-urls';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';
import { cn } from '@/lib/utils';

const LINK = 'font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300';

const STEPS: { screen: ScreenshotKey; link?: { href: string; key: string; id: string } }[] = [
  { screen: 'dashboard', link: { href: APP_DEMO_URL, key: 'mk.demo.open', id: 'how_it_works_full_demo' } },
  { screen: 'optInLink', link: { href: APP_SETUP_GUIDE_URL, key: 'appSetupGuide.cta', id: 'how_it_works_setup_guide' } },
  { screen: 'timeline' },
  { screen: 'reports' },
];

export default function HowItWorks({ proof }: { proof?: React.ReactNode }) {
  const { navigate, currentPath } = useRouter();
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();

  const start = (location: string) => {
    trackCta(location);
    goToGetStartedPricing(currentPath, navigate, location);
  };
  const formParts = t('closedTestingGuide.c10.rows')
    .split('\n')
    .map((row) => row.split('\t'));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="bg-[#0a1c42] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{t('howItWorks.title')}</h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-[#d5e0f7] sm:text-xl">{t('mk.how.lead')}</p>
            <Button
              size="lg"
              onClick={() => start('how_it_works_hero')}
              className="mt-8 h-14 w-full bg-white px-8 text-base font-bold text-[#0a1c42] hover:bg-blue-50 sm:w-auto"
            >
              {t('mk.price.cta')}
            </Button>
          </div>
          <FastTestersTutorial variant="embed" analyticsLocation="how_it_works_hero" />
        </div>
      </section>

      <ol className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {STEPS.map(({ screen, link }, i) => {
          const n = i + 1;
          return (
            <li
              key={n}
              className="grid gap-8 border-b border-border py-14 last:border-b-0 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-14"
            >
              <div className={cn(i % 2 === 1 && 'lg:order-2')}>
                <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                  <span className="text-blue-600 dark:text-blue-400">{n}.</span> {t(`mk.how.s${n}`)}
                </h2>
                <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="border-t-2 border-border pt-4">
                    <dt className="font-bold">{t('mk.how.you')}</dt>
                    <dd className="mt-2 leading-relaxed text-muted-foreground">{t(`mk.how.s${n}you`)}</dd>
                  </div>
                  <div className="border-t-2 border-blue-600 pt-4 dark:border-blue-400">
                    <dt className="font-bold text-blue-700 dark:text-blue-300">{t('mk.how.we')}</dt>
                    <dd className="mt-2 leading-relaxed text-muted-foreground">{t(`mk.how.s${n}we`)}</dd>
                  </div>
                </dl>
                {link ? (
                  <p className="mt-6">
                    <a href={link.href} target="_blank" rel="noopener" onClick={() => trackCta(link.id)} className={LINK}>
                      {t(link.key)}
                    </a>
                  </p>
                ) : null}
              </div>
              <FramedScreenshot name={screen} />
            </li>
          );
        })}
      </ol>

      <section className="border-t border-border/40 bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('closedTestingGuide.c10.title')}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t('closedTestingGuide.c10.lead')}</p>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {formParts.map(([name, text]) => (
              <div key={name} className="border-t-2 border-blue-600 pt-5 dark:border-blue-400">
                <dt className="text-xl font-bold">{name}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-3xl leading-relaxed">{t('closedTestingGuide.c10.note')}</p>
        </div>
      </section>

      {proof}

      <PageFaqSection
        keyPrefix="howItWorks.faq"
        count={6}
        titleKey="howItWorks.faqTitle"
        trackingPrefix="how-it-works-faq"
      />

      <ClosingBand onStart={() => start('how_it_works_cta')} />
    </div>
  );
}
