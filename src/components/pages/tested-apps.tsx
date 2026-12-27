'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AppIcon } from '@/components/marketing/app-icon';
import { ClosingBand } from '@/components/marketing/closing-band';
import { Input } from '@/components/ui/input';
import { useAnalytics } from '@/lib/analytics';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';
import { APP_GROUPS, appGroup, playStoreUrl, type AppGroup, type TestedApp } from '@/lib/tested-apps';
import { cn } from '@/lib/utils';

export default function TestedApps({ apps }: { apps: TestedApp[] }) {
  const { t } = useLanguage();
  const { navigate, currentPath } = useRouter();
  const { trackCta } = useAnalytics();
  const [group, setGroup] = useState<AppGroup | 'all'>('all');
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const counts = new Map<AppGroup, number>();
    for (const app of apps) counts.set(appGroup(app), (counts.get(appGroup(app)) ?? 0) + 1);
    return APP_GROUPS.filter((name) => counts.has(name)).map((name) => ({ name, count: counts.get(name)! }));
  }, [apps]);

  const q = query.trim().toLowerCase();
  const shown = apps.filter(
    (app) =>
      (group === 'all' || appGroup(app) === group) &&
      (!q || app.name.toLowerCase().includes(q) || app.summary.toLowerCase().includes(q)),
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="bg-[#0a1c42] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {t('mk.apps.title').replace('{count}', String(apps.length))}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-[#d5e0f7]">{t('mk.apps.lead')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('mk.apps.filter')}>
            {[{ name: 'all' as const, count: apps.length }, ...groups].map(({ name, count }) => (
              <button
                key={name}
                type="button"
                aria-pressed={group === name}
                onClick={() => setGroup(name)}
                className={cn(
                  'min-h-11 rounded-full border px-4 text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2',
                  group === name ? 'border-blue-600 bg-blue-600 text-white' : 'border-border bg-card hover:bg-muted',
                )}
              >
                {t(`mk.apps.${name}Group`)} <span className="tabular-nums opacity-75">{count}</span>
              </button>
            ))}
          </div>
          <div className="relative lg:w-72">
            <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('mk.apps.search')}
              aria-label={t('mk.apps.search')}
              className="h-11 ps-9 text-base"
            />
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {shown.length}
        </p>
        {shown.length === 0 ? <p className="py-16 text-center text-lg text-muted-foreground">{t('mk.apps.none')}</p> : null}
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((app) => (
            <li key={app.packageName} className="border-b border-border">
              <a
                href={playStoreUrl(app.packageName)}
                target="_blank"
                rel="noopener nofollow"
                className="group flex h-full items-start gap-4 rounded-lg py-5 outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <AppIcon icon={app.icon} size={64} className="size-16 shadow-sm" />
                <span className="min-w-0 flex-1">
                  <span dir="auto" className="block font-semibold leading-snug underline-offset-4 group-hover:underline">
                    {app.name}
                  </span>
                  <span dir="auto" className="mt-1 line-clamp-2 block text-[15px] leading-snug text-muted-foreground">
                    {app.summary}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-3xl space-y-3 leading-relaxed text-muted-foreground">
          <p>{t('mk.apps.note')}</p>
          <p>
            {t('mk.apps.remove')}{' '}
            <Link href="/contact-us" className="font-medium text-blue-700 underline underline-offset-4 dark:text-blue-300">
              {t('mk.apps.contact')}
            </Link>
          </p>
        </div>
      </section>

      <ClosingBand
        onStart={() => {
          trackCta('tested_apps_cta');
          goToGetStartedPricing(currentPath, navigate, 'tested_apps');
        }}
      />
    </div>
  );
}
