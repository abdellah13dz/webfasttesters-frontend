'use client';

import Link from 'next/link';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { FramedScreenshot } from '@/components/article/framed-screenshot';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { fetchPublicFaq, type FaqItem } from '@/lib/cms';
import { getFullFaqI18nItems } from '@/lib/faq-i18n-items';
import { useLanguage } from '@/lib/i18n/context';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useRouter } from '@/lib/router';

const GROUPS = [
  { titleKey: 'faq.groupRule', ids: ['faq-policy', 'home-faq-2', 'home-faq-10', 'home-faq-12'] },
  { titleKey: 'faq.groupTesters', ids: ['faq-how-it-works', 'home-faq-1', 'home-faq-5', 'home-faq-13', 'home-faq-9', 'home-faq-4'] },
  { titleKey: 'faq.groupPrice', ids: ['home-faq-3', 'home-faq-16', 'faq-multiple-apps', 'home-faq-14', 'home-faq-6', 'home-faq-8', 'home-faq-11'] },
  { titleKey: 'faq.groupApp', ids: ['home-faq-15', 'home-faq-7', 'faq-data-security'] },
];

const ITEMS = new Map(getFullFaqI18nItems().map((item) => [item.id, item]));

/** Older CMS answers promise approval, full refunds or 14 testers. The page must not repeat those. */
const OUTDATED = /guarantee|refund|14 professional|6 hours|30\+/i;
const normalize = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export default function FAQ() {
  const { navigate, currentPath } = useRouter();
  const { t, language } = useLanguage();
  const [cmsItems, setCmsItems] = useState<FaqItem[]>([]);
  const [query, setQuery] = useState('');
  const needle = normalize(useDeferredValue(query));

  useEffect(() => {
    void fetchPublicFaq().then(setCmsItems);
  }, []);

  const groups = useMemo(() => {
    const base = GROUPS.map((group) => ({
      titleKey: group.titleKey,
      items: group.ids.flatMap((id) => {
        const item = ITEMS.get(id);
        return item ? [{ id, question: t(item.questionKey), answer: t(item.answerKey) }] : [];
      }),
    }));
    // Questions added later in the admin panel still appear, after the main ones.
    if (language === 'en') {
      const known = new Set(base.flatMap((group) => group.items.map((item) => normalize(item.question))));
      base[base.length - 1].items.push(
        ...cmsItems
          .filter((item) => !known.has(normalize(item.question)) && !OUTDATED.test(`${item.question} ${item.answer}`))
          .map(({ id, question, answer }) => ({ id, question, answer }))
      );
    }
    if (!needle) return base;
    return base
      .map((group) => ({ ...group, items: group.items.filter((item) => normalize(`${item.question} ${item.answer}`).includes(needle)) }))
      .filter((group) => group.items.length > 0);
  }, [cmsItems, language, needle, t]);

  return (
    <div className="bg-background text-foreground">
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{t('faq.title')}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t('faq.subtitle')}</p>
          <div className="relative mt-7 max-w-xl">
            <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label={t('faq.searchLabel')}
              placeholder={t('faq.searchPlaceholder')}
              className="h-12 bg-background ps-12 text-base"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-16">
        <div className="space-y-12" aria-live="polite">
          {groups.length === 0 ? <p className="text-muted-foreground">{t('faq.none')}</p> : null}
          {groups.map((group) => (
            <section key={group.titleKey} aria-labelledby={group.titleKey}>
              <h2 id={group.titleKey} className="text-xl font-bold sm:text-2xl">
                {t(group.titleKey)}
              </h2>
              <Accordion
                key={needle ? 'search' : 'all'}
                type="multiple"
                defaultValue={needle ? group.items.map((item) => item.id) : group.items.slice(0, 1).map((item) => item.id)}
                className="mt-3 border-t border-border"
              >
                {group.items.map((item) => (
                  <AccordionItem key={item.id} value={item.id} className="border-border">
                    <AccordionTrigger className="py-4 text-start text-base font-medium hover:text-blue-700 hover:no-underline dark:hover:text-blue-300">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="max-w-prose pb-5 text-base leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>

        <aside>
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-blue-600/25 bg-blue-600/5 p-5 dark:border-blue-400/30 dark:bg-blue-400/10">
              <FramedScreenshot name="timeline" className="mb-5 shadow-none" />
              <h2 className="text-lg font-semibold">{t('faq.startTitle')}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t('faq.startBody')}</p>
              <Button
                className="mt-4 min-h-11 w-full bg-blue-600 text-white hover:bg-blue-700"
                onClick={() => goToGetStartedPricing(currentPath, navigate)}
              >
                {t('pricing.getStartedNow')}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Button>
            </div>
            <div>
              <h2 className="font-semibold">{t('faq.stillHaveQuestions')}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t('faq.supportTeamHelp')}</p>
              <Link
                href="/contact-us"
                className="mt-1 inline-flex min-h-11 items-center text-blue-700 underline underline-offset-2 dark:text-blue-300"
              >
                {t('faq.contactSupportTeam')}
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
