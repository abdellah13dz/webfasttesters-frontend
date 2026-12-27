import Page from '@/components/pages/seo-landing-page';
import { CustomerProof } from '@/components/reviews/customer-proof';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';
import { getSeoLandingPage } from '@/lib/seo-landing-pages';
import { notFound } from 'next/navigation';

export const metadata = createPageMetadata('/google-play-production-access-questions');

export default function RoutePage() {
  const config = getSeoLandingPage('google-play-production-access-questions');
  if (!config) notFound();
  return (
    <PageSeoShell path="/google-play-production-access-questions" faq={config.faq}>
      <Page config={config} proof={<CustomerProof />} />
    </PageSeoShell>
  );
}
