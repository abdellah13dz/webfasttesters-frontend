import Page from '@/components/pages/reviews';
import { getPublicReviews } from '@/lib/reviews-server';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata('/reviews');

export default async function RoutePage() {
  const reviews = await getPublicReviews();
  return (
    <PageSeoShell path="/reviews">
      <Page initialReviews={reviews} />
    </PageSeoShell>
  );
}
