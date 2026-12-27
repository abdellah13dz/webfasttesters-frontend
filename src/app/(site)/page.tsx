import HomePage from '@/components/pages/home';
import { getPublicReviews } from '@/lib/reviews-server';
import { getTestedApps } from '@/lib/tested-apps-server';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata('/');

export default async function RoutePage() {
  const [reviews, apps] = await Promise.all([getPublicReviews(), getTestedApps()]);
  return (
    <PageSeoShell path="/">
      <HomePage initialReviews={reviews} apps={apps.slice(0, 12)} appCount={apps.length} />
    </PageSeoShell>
  );
}
