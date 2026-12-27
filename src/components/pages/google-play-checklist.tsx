'use client';

import { useState, useSyncExternalStore } from 'react';
import { Download, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from '@/lib/router';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useAnalytics } from '@/lib/analytics';
import { trackGa4Event } from '@/lib/ga4-events';
import { useLanguage } from '@/lib/i18n/context';
import { downloadChecklistPdf } from '@/lib/checklist-pdf';

const CHECKLIST_ITEM_KEYS = [
  'checklist.item1',
  'checklist.item2',
  'checklist.item3',
  'checklist.item4',
  'checklist.item5',
  'checklist.item6',
  'checklist.item7',
  'checklist.item8',
  'checklist.item9',
  'checklist.item10',
  'checklist.item11',
  'checklist.item12',
  'checklist.item13',
  'checklist.item14',
] as const;

const STORAGE_KEY = 'ft-checklist';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

function readDone() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export default function GooglePlayChecklistPage() {
  const { navigate, currentPath } = useRouter();
  const { trackCta } = useAnalytics();
  const { t, isRtl } = useLanguage();
  const [downloading, setDownloading] = useState(false);
  const saved = useSyncExternalStore(subscribe, readDone, () => '');
  const done = new Set(saved.split(',').filter(Boolean).map(Number));

  const toggle = (index: number) => {
    const next = new Set(done);
    if (!next.delete(index)) next.add(index);
    try {
      localStorage.setItem(STORAGE_KEY, [...next].join(','));
    } catch {
      return;
    }
    window.dispatchEvent(new Event('storage'));
  };

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    trackGa4Event('checklist_download', currentPath);

    try {
      await downloadChecklistPdf({
        title: t('checklist.title'),
        description: t('checklist.description'),
        items: CHECKLIST_ITEM_KEYS.map((key) => t(key)),
        sectionSetup: t('checklist.pdfSectionSetup'),
        sectionTesting: t('checklist.pdfSectionTesting'),
        sectionLaunch: t('checklist.pdfSectionLaunch'),
        ctaTitle: t('checklist.pdfCtaTitle'),
        ctaBody: t('checklist.pdfCtaBody'),
        footerTagline: t('checklist.pdfFooterTagline'),
        filename: t('checklist.pdfFilename'),
        isRtl,
      });
    } catch {
      /* silent — avoid breaking UX */
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">{t('checklist.title')}</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">{t('checklist.description')}</p>
        </div>

        <Card className="border-blue-500/20 mb-8">
          <CardContent className="p-6 sm:p-8">
            <div className="mb-6">
              <p className="mb-2 font-semibold text-foreground" aria-live="polite">
                {t('checklist.progress').replace('{done}', String(done.size)).replace('{total}', String(CHECKLIST_ITEM_KEYS.length))}
              </p>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-blue-600 transition-[width] motion-reduce:transition-none"
                  style={{ width: `${(done.size / CHECKLIST_ITEM_KEYS.length) * 100}%` }}
                />
              </div>
            </div>
            <ol className="space-y-1">
              {CHECKLIST_ITEM_KEYS.map((key, idx) => (
                <li key={key}>
                  <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-2 py-2.5 hover:bg-muted/60">
                    <Checkbox checked={done.has(idx)} onCheckedChange={() => toggle(idx)} className="mt-0.5 size-5" />
                    <span className={done.has(idx) ? 'text-muted-foreground line-through' : 'text-foreground'}>
                      {idx + 1}. {t(key)}
                    </span>
                  </label>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={handleDownload}
            variant="outline"
            disabled={downloading}
            className="flex-1 h-11"
          >
            {downloading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            {downloading ? t('checklist.downloading') : t('checklist.download')}
          </Button>
          <Button
            onClick={() => { trackCta('hero_cta', undefined, 'signup_click'); goToGetStartedPricing(currentPath, navigate); }}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white h-11"
          >
            {t('croHero.cta')}
            <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>

        <div className="mt-8 rounded-xl border border-border/60 bg-muted/30 p-6">
          <h2 className="font-semibold mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            {t('checklist.skipTitle')}
          </h2>
          <p className="text-sm text-muted-foreground mb-4">{t('checklist.skipDescription')}</p>
          <Button variant="link" className="p-0 h-auto text-blue-400" onClick={() => navigate('/google-play-12-testers')}>
            {t('checklist.guideLink')}
          </Button>
        </div>
      </div>
    </div>
  );
}
