import Page from '@/components/pages/tested-apps';
import { PageSeoShell } from '@/components/page-seo-shell';
import { createPageMetadata } from '@/lib/page-metadata';
import { getTestedApps } from '@/lib/tested-apps-server';

export const metadata = createPageMetadata('/tested-apps');

export default async function RoutePage() {
  return (
    <PageSeoShell path="/tested-apps">
      <Page apps={await getTestedApps()} />
    </PageSeoShell>
  );
}
