'use client';

import { FaqColumns } from '@/components/marketing/faq-columns';
import { useLanguage } from '@/lib/i18n/context';

interface PageFaqSectionProps {
  /** i18n key prefix, e.g. "compare.faq" → compare.faq1Q / compare.faq1A */
  keyPrefix: string;
  count: number;
  titleKey: string;
  subtitleKey?: string;
  trackingPrefix: string;
  className?: string;
}

/** Visible FAQ that stays in sync with JSON-LD schema entries. */
export function PageFaqSection({
  keyPrefix,
  count,
  titleKey,
  subtitleKey,
  trackingPrefix,
  className = '',
}: PageFaqSectionProps) {
  const { t } = useLanguage();

  const items = Array.from({ length: count }, (_, index) => {
    const i = index + 1;
    return {
      id: `${trackingPrefix}-${i}`,
      question: t(`${keyPrefix}${i}Q`),
      answer: t(`${keyPrefix}${i}A`),
    };
  }).filter((item) => item.question && !item.question.startsWith(keyPrefix));

  if (!items.length) return null;

  return (
    <section className={`border-t border-border/40 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t(titleKey)}</h2>
        {subtitleKey ? <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{t(subtitleKey)}</p> : null}
        <FaqColumns items={items} className="mt-8" />
      </div>
    </section>
  );
}
