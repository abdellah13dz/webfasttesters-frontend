'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n/context';

export function ClosingBand({ onStart }: { onStart: () => void }) {
  const { t } = useLanguage();
  return (
    <section className="bg-blue-700 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t('mk.close.title')}</h2>
          <p className="mt-4 text-lg leading-relaxed text-blue-50">{t('mk.close.text')}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button size="lg" onClick={onStart} className="h-14 bg-white px-8 text-base font-bold text-blue-800 hover:bg-blue-50">
            {t('mk.price.cta')}
          </Button>
          <Link
            href="/contact-us"
            className="py-2 text-center font-medium text-white underline underline-offset-4 hover:no-underline"
          >
            {t('mk.close.ask')}
          </Link>
        </div>
      </div>
    </section>
  );
}
