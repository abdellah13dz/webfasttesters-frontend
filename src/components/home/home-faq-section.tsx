'use client';

import Link from 'next/link';
import { FaqColumns } from '@/components/marketing/faq-columns';
import { HOME_FAQ_PREVIEW } from '@/lib/faq-i18n-items';
import { useLanguage } from '@/lib/i18n/context';

export function HomeFaqSection() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border/40 py-16 sm:py-24" id="faq">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('homeFaq.title')}</h2>
        <FaqColumns
          className="mt-8"
          items={HOME_FAQ_PREVIEW.map((i) => ({
            id: `home-faq-${i}`,
            question: t(`homeFaq.fallback${i}Q`),
            answer: t(`homeFaq.fallback${i}A`),
          }))}
        />
        <p className="mt-8">
          <Link
            href="/faq"
            className="font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300"
          >
            {t('homeFaq.viewAll')}
          </Link>
        </p>
      </div>
    </section>
  );
}
