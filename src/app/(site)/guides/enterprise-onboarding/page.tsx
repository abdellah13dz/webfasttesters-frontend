import Page from '@/components/pages/guide-enterprise';
import { CustomerProof } from '@/components/reviews/customer-proof';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata('/guides/enterprise-onboarding');

export default function RoutePage() {
  return (
    <PageSeoShell path="/guides/enterprise-onboarding">
      <Page proof={<CustomerProof />} />
    </PageSeoShell>
  );
}
