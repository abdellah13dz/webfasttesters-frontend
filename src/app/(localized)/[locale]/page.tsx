import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocaleLandingPage } from '@/components/pages/locale-landing';
import { CustomerProof } from '@/components/reviews/customer-proof';
import { LANGUAGES, isLanguage, languageAlternates } from '@/lib/i18n/languages';
import { LOCALE_LANDINGS } from '@/lib/locale-landing';
import { pageSeoToMetadata } from '@/lib/page-metadata';
import { defaultSeo, SITE_URL } from '@/lib/seo';

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

function getContent(locale: string) {
  if (!isLanguage(locale) || locale === 'en') notFound();
  return { locale, content: LOCALE_LANDINGS[locale] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, content } = getContent((await params).locale);
  const base = pageSeoToMetadata(`/${locale}`, {
    ...defaultSeo,
    title: content.title,
    description: content.description,
    type: 'website',
  });
  return {
    ...base,
    keywords: undefined,
    alternates: { canonical: `${SITE_URL}/${locale}`, languages: languageAlternates(SITE_URL) },
    openGraph: { ...base.openGraph, locale: LANGUAGES.find(({ code }) => code === locale)!.ogLocale },
  };
}

export default async function LocalePage({ params }: Props) {
  const { locale, content } = getContent((await params).locale);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/${locale}#faq`,
    url: `${SITE_URL}/${locale}`,
    inLanguage: locale,
    name: content.h1,
    mainEntity: content.faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <LocaleLandingPage content={content} proof={<CustomerProof />} />
    </>
  );
}
