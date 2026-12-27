'use client';

import Link from 'next/link';
import { AppIcon } from '@/components/marketing/app-icon';
import { useLanguage } from '@/lib/i18n/context';
import { playStoreUrl, type TestedApp } from '@/lib/tested-apps';

/** Icons of real apps that finished their test with us and are on Google Play. */
export function TestedAppsStrip({ apps, total }: { apps: TestedApp[]; total: number }) {
  const { t } = useLanguage();
  if (apps.length === 0) return null;
  return (
    <section className="border-b border-border/40 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="max-w-2xl text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            {t('mk.apps.strip').replace('{count}', String(total))}
          </h2>
          <Link
            href="/tested-apps"
            className="shrink-0 font-medium text-blue-700 underline underline-offset-4 hover:no-underline dark:text-blue-300"
          >
            {t('mk.apps.all')}
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-4 gap-x-3 gap-y-6 sm:grid-cols-6 lg:grid-cols-12">
          {apps.map((app) => (
            <li key={app.packageName}>
              <a
                href={playStoreUrl(app.packageName)}
                target="_blank"
                rel="noopener nofollow"
                className="group flex flex-col items-center gap-2 rounded-lg text-center outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <AppIcon icon={app.icon} size={64} className="size-16 shadow-md shadow-black/10" />
                <span dir="auto" className="line-clamp-2 text-xs leading-snug text-muted-foreground group-hover:text-foreground">
                  {app.name.split(/\s*[:|–-]\s/)[0]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
