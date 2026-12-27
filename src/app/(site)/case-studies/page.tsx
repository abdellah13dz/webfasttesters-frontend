import Page from '@/components/pages/case-studies';
import { getPublicReviews } from '@/lib/reviews-server';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata('/case-studies');

export default async function RoutePage() {
  const reviews = await getPublicReviews();
  return (
    <PageSeoShell path="/case-studies">
      <Page initialReviews={reviews.filter((review) => review.caseStudy)} />
    </PageSeoShell>
  );
}
