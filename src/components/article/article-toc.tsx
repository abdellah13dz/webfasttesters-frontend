'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ArticleTocItem } from '@/lib/article-enhance';
import { cn } from '@/lib/utils';

function useActiveHeading(items: ArticleTocItem[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;

    const update = () => {
      const passed = headings.filter((el) => el.getBoundingClientRect().top <= 120);
      setActive((passed[passed.length - 1] ?? headings[0]).id);
    };
    // Headings only change state when one crosses the top of the page.
    const observer = new IntersectionObserver(update, { rootMargin: '-120px 0px 0px 0px', threshold: [0, 1] });
    headings.forEach((el) => observer.observe(el));
    update();
    return () => observer.disconnect();
  }, [items]);

  return active;
}

function TocLinks({ items, active }: { items: ArticleTocItem[]; active: string | null }) {
  return (
    <ol className="space-y-0.5 border-s border-border">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? 'location' : undefined}
            className={cn(
              '-ms-px block border-s-2 py-1.5 ps-3 text-sm leading-snug transition-colors',
              active === item.id
                ? 'border-blue-600 font-medium text-blue-700 dark:border-blue-400 dark:text-blue-300'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function ArticleTocSidebar({ items }: { items: ArticleTocItem[] }) {
  const active = useActiveHeading(items);
  if (items.length < 3) return null;
  return (
    <nav aria-label="On this page">
      <p className="mb-3 text-sm font-semibold text-foreground">On this page</p>
      <TocLinks items={items} active={active} />
    </nav>
  );
}

export function ArticleTocMobile({ items }: { items: ArticleTocItem[] }) {
  if (items.length < 3) return null;
  return (
    <details className="group mb-8 rounded-lg border border-border bg-card lg:hidden">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
        On this page
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <nav aria-label="On this page" className="px-4 pb-4">
        <TocLinks items={items} active={null} />
      </nav>
    </details>
  );
}
