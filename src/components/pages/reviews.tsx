'use client';

import { useEffect, useState } from 'react';
import { ClosingBand } from '@/components/marketing/closing-band';
import { ReviewWall } from '@/components/marketing/review-wall';
import { useAnalytics } from '@/lib/analytics';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { fetchPublicReviews } from '@/lib/reviews-api';
import { useRouter } from '@/lib/router';
import type { Review } from '@/lib/types/review';

export default function Reviews({ initialReviews = [] }: { initialReviews?: Review[] }) {
  const { navigate, currentPath } = useRouter();
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  useEffect(() => {
    if (initialReviews.length > 0) return;
    fetchPublicReviews()
      .then(setReviews)
      .catch(() => {
        // The page still links to every site that holds our reviews.
      });
  }, [initialReviews.length]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="py-14 sm:py-20">
        <ReviewWall reviews={reviews} headingLevel="h1" title={t('proof.reviewsTitle')} lead={t('proof.selected')} linkToAll={false} />
      </section>
      <ClosingBand
        onStart={() => {
          trackCta('reviews_cta');
          goToGetStartedPricing(currentPath, navigate, 'reviews_cta');
        }}
      />
    </div>
  );
}
