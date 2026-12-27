'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getArticleCta, getArticleTopic } from '@/lib/article-guides';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useAnalytics } from '@/lib/analytics';
import { useRouter } from '@/lib/router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ArticleCtaProps {
  slug: string;
  location: 'article_top' | 'article_end' | 'article_sidebar';
  className?: string;
}

/** One offer per topic: help first on review articles, the service on testing articles. */
export function ArticleCta({ slug, location, className }: ArticleCtaProps) {
  const { currentPath, navigate } = useRouter();
  const { trackCta } = useAnalytics();
  const cta = getArticleCta(slug, location === 'article_end');
  const isSignup = cta.destination === 'signup';
  const compact = location === 'article_sidebar';

  const track = () =>
    trackCta(isSignup ? 'article_signup' : 'article_cta', {
      cta_location: location,
      cta_type: getArticleTopic(slug),
      destination_type: isSignup ? 'signup' : 'internal',
    });

  const buttonClass = 'min-h-11 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500';

  return (
    <aside
      aria-label={cta.title}
      className={cn(
        'rounded-lg border border-blue-600/25 bg-blue-600/5 p-5 dark:border-blue-400/30 dark:bg-blue-400/10',
        !compact && 'sm:flex sm:items-center sm:justify-between sm:gap-6',
        className
      )}
    >
      <div>
        <p className="font-semibold text-foreground">{cta.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{cta.body}</p>
      </div>
      {isSignup ? (
        <Button
          className={cn(buttonClass, 'mt-4 shrink-0', compact ? 'w-full' : 'w-full sm:mt-0 sm:w-auto')}
          onClick={() => {
            track();
            goToGetStartedPricing(currentPath, navigate, location);
          }}
        >
          {cta.label}
          <ArrowRight className="size-4" aria-hidden />
        </Button>
      ) : (
        <Button
          asChild
          className={cn(buttonClass, 'mt-4 shrink-0', compact ? 'w-full' : 'w-full sm:mt-0 sm:w-auto')}
        >
          <Link href={cta.destination} onClick={track}>
            {cta.label}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
      )}
    </aside>
  );
}
