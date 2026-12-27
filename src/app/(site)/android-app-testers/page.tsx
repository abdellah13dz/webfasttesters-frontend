import Page from '@/components/pages/android-app-testers';
import { PageSeoShell } from '@/components/page-seo-shell';
import { CustomerProof } from '@/components/reviews/customer-proof';
import { getHireTestersFaqSchemaEntries } from '@/lib/faq-schema-entries';
import { createPageMetadata } from '@/lib/page-metadata';
import { getTestedApps } from '@/lib/tested-apps-server';

export const metadata = createPageMetadata('/android-app-testers');

export default async function RoutePage() {
  const apps = await getTestedApps();
  return (
    <PageSeoShell path="/android-app-testers" faq={getHireTestersFaqSchemaEntries()}>
      <Page proof={<CustomerProof />} apps={apps.slice(0, 12)} appCount={apps.length} />
    </PageSeoShell>
  );
}
