import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/layout/site-shell';
import { LOCALE_PAGES, isLanguage } from '@/lib/i18n/languages';
import { loadPageMessages } from '@/lib/i18n/load-dictionary';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_PAGES.map(({ code }) => ({ locale: code }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLanguage(locale) || locale === 'en') notFound();
  return (
    <SiteShell initialLanguage={locale} initialMessages={await loadPageMessages(locale)}>
      {children}
    </SiteShell>
  );
}
