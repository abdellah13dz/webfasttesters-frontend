'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/context';
import { GUIDES_MENU } from '@/lib/site-menu';

/** Links from the home page to the guides, so readers and search engines reach them in one step. */
export function GuideIndex() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border/40 bg-muted/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('mk.guides.title')}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t('mk.guides.lead')}</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-16">
          {GUIDES_MENU.map(({ key, links }) => (
            <div key={key}>
              <h3 className="text-lg font-bold">{t(`nav.${key}`)}</h3>
              <ul className="mt-3 border-t border-border">
                {links.map((link) => (
                  <li key={link.path} className="border-b border-border">
                    <Link
                      href={link.path}
                      className="flex min-h-12 items-center py-2.5 leading-snug text-blue-700 underline-offset-4 hover:underline dark:text-blue-300"
                    >
                      {t(`nav.${link.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8">
          <Link href="/blog" className="font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300">
            {t('mk.guides.all')}
          </Link>
        </p>
      </div>
    </section>
  );
}
