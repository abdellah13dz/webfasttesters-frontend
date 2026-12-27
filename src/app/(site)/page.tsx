import HomePage from '@/components/pages/home';
import { getPublicReviews } from '@/lib/reviews-server';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata('/');

export default async function RoutePage() {
  const reviews = await getPublicReviews();
  return (
    <PageSeoShell path="/">
      <HomePage initialReviews={reviews} />
    </PageSeoShell>
  );
}
