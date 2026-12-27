'use client';

import Link from 'next/link';
import { useRouter } from '@/lib/router';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useAnalytics } from '@/lib/analytics';
import { useLanguage } from '@/lib/i18n/context';
import type { SeoLandingPageConfig } from '@/lib/seo-landing-pages';
import { getSeoLandingPage } from '@/lib/seo-landing-pages';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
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

interface SeoLandingPageProps {
  config: SeoLandingPageConfig;
  /** Server-rendered customer reviews. */
  proof?: React.ReactNode;
}

export function SeoLandingPage({ config, proof }: SeoLandingPageProps) {
  const { navigate, currentPath } = useRouter();
  const { trackCta, trackFaq } = useAnalytics();
  const { t } = useLanguage();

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
            config.heroScreenshot ? 'grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14' : 'max-w-4xl',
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
          {config.heroScreenshot ? <FramedScreenshot name={config.heroScreenshot} priority /> : null}
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {config.keyTakeaways?.length ? (
          <AiCitationSummary takeaways={config.keyTakeaways} lastReviewed={config.lastReviewed} className="mb-12" />
        ) : null}
        {config.screenshot ? <ScreenshotFigure name={config.screenshot} className="mb-12" /> : null}
        {config.diagram ? (
          <div className="mb-12">
            <Diagram name={config.diagram} />
          </div>
        ) : null}
        {config.video ? <VideoEmbed video={config.video} className="mb-12" /> : null}

        <div className="space-y-12">
          {config.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-4 text-2xl font-bold text-foreground">{section.heading}</h2>
              {renderMarkdown(section.body)}
            </section>
          ))}
        </div>

        <section className="mt-14" aria-labelledby="landing-faq">
          <h2 id="landing-faq" className="mb-4 text-2xl font-bold">
            {t('seoLanding.faqTitle')}
          </h2>
          <Accordion type="single" collapsible className="border-t border-border">
            {config.faq.map((item, idx) => (
              <AccordionItem key={item.question} value={`faq-${idx}`}>
                <AccordionTrigger
                  className="min-h-12 py-4 text-start text-base font-semibold hover:no-underline"
                  onClick={() => trackFaq(`seo-${config.slug}-${idx}`)}
                >
                  {item.question}
                </AccordionTrigger>
                {/* Kept in the HTML while closed: the FAQ structured data must match page content. */}
                <AccordionContent forceMount className="pb-4 text-base leading-relaxed text-muted-foreground data-[state=closed]:hidden">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </article>

      {proof}

      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold">{t('seoLanding.ctaTitle')}</h2>
            <p className="mt-2 text-muted-foreground">{t('seoLanding.ctaSubtitle')}</p>
          </div>
          <Button
            size="lg"
            onClick={() => startTesting('landing_end')}
            className="h-12 shrink-0 bg-blue-600 px-7 font-semibold text-white hover:bg-blue-700"
          >
            {t('seoLanding.ctaButton')}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </section>

      {config.relatedSlugs.length > 0 ? (
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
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
    </div>
  );
}

export default SeoLandingPage;
