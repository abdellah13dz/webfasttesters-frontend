'use client';

import Link from 'next/link';
import { useRouter } from '@/lib/router';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useAnalytics } from '@/lib/analytics';
import { useLanguage } from '@/lib/i18n/context';
import type { SeoLandingPageConfig } from '@/lib/seo-landing-pages';
import { getSeoLandingPage } from '@/lib/seo-landing-pages';
import { Button } from '@/components/ui/button';
import { ClosingBand } from '@/components/marketing/closing-band';
import { FaqColumns } from '@/components/marketing/faq-columns';
import { ClosedTestScene } from '@/components/home/closed-test-scene';
import { StepArt } from '@/components/marketing/step-art';
import { PriceBoard } from '@/components/marketing/price-board';
import { SampleReports } from '@/components/marketing/sample-reports';
import { TestPlanner } from '@/components/marketing/test-planner';
import { ArrowRight } from 'lucide-react';
import { AiCitationSummary } from '@/components/ai-citation-summary';
import { Diagram } from '@/components/article/diagrams';
import { VideoEmbed } from '@/components/article/video-embed';
import { FramedScreenshot } from '@/components/article/framed-screenshot';
import { ScreenshotFigure } from '@/components/article/screenshot-figure';
import { TRUSTPILOT_REVIEW_URL, TRUSTPILOT_SNAPSHOT } from '@/lib/trustpilot';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function renderMarkdown(text: string) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => (
          <p className="mb-4 text-base leading-relaxed text-muted-foreground last:mb-0 sm:text-[17px]">
            {children}
          </p>
        ),
        h2: ({ children }) => (
          <h2 className="mb-3 mt-8 text-xl font-bold text-foreground first:mt-0">{children}</h2>
        ),
        ul: ({ children }) => (
          <ul className="mb-4 list-disc space-y-2 pl-6 text-muted-foreground">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-4 list-decimal space-y-2 pl-6 text-muted-foreground">{children}</ol>
        ),
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
        a: ({ href, children }) => (
          <a href={href} className="font-medium text-blue-700 underline underline-offset-2 dark:text-blue-300">
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote className="mb-4 rounded-xl border border-border bg-muted/50 p-5 sm:p-6">{children}</blockquote>
        ),
        table: ({ children }) => (
          <div className="article-table-scroll mb-6 overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full border-collapse text-sm">{children}</table>
          </div>
        ),
        th: ({ children }) => (
          <th className="border-b border-border/60 bg-muted/50 px-4 py-2.5 text-start font-semibold text-foreground">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border-b border-border/40 px-4 py-2.5 text-muted-foreground">{children}</td>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

const sectionId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

interface SeoLandingPageProps {
  config: SeoLandingPageConfig;
  /** Server-rendered customer reviews. */
  proof?: React.ReactNode;
}

export function SeoLandingPage({ config, proof }: SeoLandingPageProps) {
  const { navigate, currentPath } = useRouter();
  const { trackCta } = useAnalytics();
  const { t, language, dir } = useLanguage();

  const startTesting = (location: string) => {
    trackCta('hero_cta', { cta_location: location, destination_type: 'signup' }, 'signup_click');
    goToGetStartedPricing(currentPath, navigate, location);
  };

  const primary = config.heroCta;

  return (
    <div dir="ltr" lang="en" className="min-h-screen bg-background text-start">
      <section className="border-b border-border bg-blue-50/60 dark:bg-blue-950/20">
        <div
          className={cn(
            'mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8',
            config.heroScreenshot || config.heroArt ? 'grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14' : 'max-w-7xl',
          )}
        >
          <div>
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {config.h1}
          </h1>
          <div className="mt-5 max-w-3xl text-lg text-muted-foreground">{renderMarkdown(config.intro)}</div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {primary ? (
              <Button asChild size="lg" className="h-12 bg-blue-600 px-7 font-semibold text-white hover:bg-blue-700">
                <a
                  href={primary.href}
                  onClick={() =>
                    trackCta('hero_cta', { cta_location: 'landing_hero', destination_type: 'external' }, 'outbound_link_click')
                  }
                >
                  {primary.label}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={() => startTesting('landing_hero')}
                className="h-12 bg-blue-600 px-7 font-semibold text-white hover:bg-blue-700"
              >
                {t('seoLanding.ctaButton')}
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            )}
            {config.heroSecondaryCta ? (
              <Button size="lg" variant="outline" className="h-12 px-7 font-semibold" onClick={() => startTesting('landing_hero_secondary')}>
                {config.heroSecondaryCta.label}
              </Button>
            ) : (
              <Button asChild size="lg" variant="outline" className="h-12 px-7 font-semibold">
                <Link href="/pricing">{t('seoLanding.pricingLink')}</Link>
              </Button>
            )}
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li dir="auto">{t('seoLanding.factPrice')}</li>
            <li dir="auto">{t('seoLanding.factStripe')}</li>
            <li>
              <Link href="/refund-policy" className="underline underline-offset-2 hover:text-foreground">
                {t('seoLanding.factRefund')}
              </Link>
            </li>
            <li dir="auto">
              <a href={TRUSTPILOT_REVIEW_URL} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-foreground">
                {t('seoLanding.factTrustpilot')
                  .replace('{rating}', TRUSTPILOT_SNAPSHOT.rating)
                  .replace('{count}', String(TRUSTPILOT_SNAPSHOT.count))}
              </a>
            </li>
          </ul>
          </div>
          {config.heroArt === 'coverage' ? <ClosedTestScene /> : null}
          {config.heroArt && config.heroArt !== 'coverage' ? <StepArt name={config.heroArt} large /> : null}
          {config.heroScreenshot ? <FramedScreenshot name={config.heroScreenshot} priority /> : null}
        </div>
      </section>

      {config.priceBoard ? (
        <section className="border-b border-border bg-muted/40 py-14 sm:py-20" dir={dir} lang={language}>
          <PriceBoard title={t('mk.price.title')} subtitle={t('mk.price.subtitle')} onStart={() => startTesting('landing_price')} />
        </section>
      ) : null}
      {config.sampleReports ? (
        <div dir={dir} lang={language}>
          <SampleReports />
        </div>
      ) : null}

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 lg:px-8">
        <article className="min-w-0">
          {config.keyTakeaways?.length ? (
            <AiCitationSummary takeaways={config.keyTakeaways} lastReviewed={config.lastReviewed} className="mb-12" />
          ) : null}
          {config.screenshot ? <ScreenshotFigure name={config.screenshot} className="mb-12" /> : null}
          {config.diagram ? (
            <div className="mb-12">
              <Diagram name={config.diagram} />
            </div>
          ) : null}

          <div className="space-y-14">
            {config.sections.map((section) => (
              <section key={section.heading} id={sectionId(section.heading)} className="scroll-mt-24">
                <h2 className="mb-5 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{section.heading}</h2>
                <div className="max-w-[72ch]">{renderMarkdown(section.body)}</div>
              </section>
            ))}
          </div>

          {config.video ? <VideoEmbed video={config.video} className="mt-14" /> : null}
        </article>

        <aside className="hidden lg:block">
          <nav className="sticky top-24" aria-labelledby="landing-toc">
            <p id="landing-toc" className="font-bold">
              On this page
            </p>
            <ul className="mt-3 border-s border-border">
              {config.sections.map(({ heading }) => (
                <li key={heading}>
                  <a
                    href={`#${sectionId(heading)}`}
                    className="-ms-px block border-s-2 border-transparent py-1.5 ps-4 text-[15px] leading-snug text-muted-foreground hover:border-blue-600 hover:text-foreground"
                  >
                    {heading}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-[#0a1c42] p-6 text-white">
              <p className="text-3xl font-bold">$15</p>
              <p className="mt-1 leading-snug text-[#d5e0f7]">15 testers for 16 days. One payment per app.</p>
              <Button
                onClick={() => startTesting('landing_sidebar')}
                className="mt-5 h-11 w-full bg-white font-bold text-[#0a1c42] hover:bg-blue-50"
              >
                Start closed testing
              </Button>
            </div>
          </nav>
        </aside>
      </div>

      {config.planner ? (
        <div dir={dir} lang={language}>
          <TestPlanner onStart={() => startTesting('landing_planner')} />
        </div>
      ) : null}

      <section className="border-t border-border py-14 sm:py-20" aria-labelledby="landing-faq">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="landing-faq" className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t('seoLanding.faqTitle')}
          </h2>
          <FaqColumns
            className="mt-8"
            items={config.faq.map((item, idx) => ({
              id: `seo-${config.slug}-${idx}`,
              question: item.question,
              answer: renderMarkdown(item.answer),
            }))}
          />
        </div>
      </section>

      {proof}

      {config.relatedSlugs.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-xl font-bold">{t('seoLanding.relatedTitle')}</h2>
          <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {config.relatedSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/${slug}`}
                  className="flex min-h-11 items-center py-2 text-blue-700 underline-offset-4 hover:underline dark:text-blue-300"
                >
                  {getSeoLandingPage(slug)?.h1 ?? slug.replace(/-/g, ' ')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div dir={dir} lang={language}>
        <ClosingBand onStart={() => startTesting('landing_end')} />
      </div>
    </div>
  );
}

export default SeoLandingPage;
