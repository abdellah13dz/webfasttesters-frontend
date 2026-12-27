import Page from '@/components/pages/pricing';
import { CustomerProof } from '@/components/reviews/customer-proof';
import { PageSeoShell } from '@/components/page-seo-shell';
import { getPricingFaqSchemaEntries } from '@/lib/faq-schema-entries';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata('/pricing');

export default function RoutePage() {
  return (
    <PageSeoShell path="/pricing" faq={getPricingFaqSchemaEntries()}>
      <Page proof={<CustomerProof />} />
    </PageSeoShell>
  );
}
