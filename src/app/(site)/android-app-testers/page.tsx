import Page from '@/components/pages/android-app-testers';
import { CustomerProof } from '@/components/reviews/customer-proof';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata('/android-app-testers');

export default function RoutePage() {
  return (
    <PageSeoShell path="/android-app-testers">
      <Page proof={<CustomerProof />} />
    </PageSeoShell>
  );
}
