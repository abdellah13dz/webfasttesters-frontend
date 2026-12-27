'use client';

import { ChevronDown } from 'lucide-react';
import { useAnalytics } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export type FaqColumnItem = { id: string; question: string; answer: React.ReactNode };

/** Answers stay in the HTML while closed, so they match the FAQ structured data. */
export function FaqColumns({ items, columns = 2, className }: { items: FaqColumnItem[]; columns?: 1 | 2; className?: string }) {
  const { trackFaq } = useAnalytics();
  return (
    <div className={cn('border-t border-border', columns === 2 && 'gap-x-12 lg:columns-2', className)}>
      {items.map(({ id, question, answer }) => (
        <details
          key={id}
          className="group break-inside-avoid border-b border-border"
          onToggle={(event) => {
            if (event.currentTarget.open) trackFaq(id);
          }}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded py-5 text-lg font-semibold leading-snug outline-none focus-visible:ring-2 focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="max-w-[65ch] pb-6 leading-relaxed text-muted-foreground">{answer}</div>
        </details>
      ))}
    </div>
  );
}
