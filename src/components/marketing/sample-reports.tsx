'use client';

import { APP_DEMO_URL } from '@/lib/app-urls';
import { useAnalytics } from '@/lib/analytics';
import { useLanguage } from '@/lib/i18n/context';

const FINDINGS = [
  { kind: 'bug', tone: 'bg-red-100 text-red-800' },
  { kind: 'use', tone: 'bg-amber-100 text-amber-900' },
  { kind: 'idea', tone: 'bg-blue-100 text-blue-800' },
];

const SHEET = 'rounded-lg bg-white p-6 text-[#0a1c42] shadow-xl shadow-black/30 sm:p-8';

/** The two documents a customer downloads, shown as sheets of paper with invented example text. */
export function SampleReports() {
  const { t } = useLanguage();
  const { trackCta } = useAnalytics();

  return (
    <section className="bg-[#0a1c42] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t('mk.report.title')}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#d5e0f7]">{t('mk.report.lead')}</p>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className={SHEET}>
            <p className="text-sm text-slate-600">{t('mk.report.sample')}</p>
            <h3 className="mt-1 text-2xl font-bold">{t('mk.report.feedback')}</h3>
            <ul className="mt-5 border-t border-slate-200">
              {FINDINGS.map(({ kind, tone }) => (
                <li key={kind} className="border-b border-slate-200 py-4">
                  <span className={`inline-block rounded px-2 py-0.5 text-sm font-semibold ${tone}`}>{t(`mk.report.${kind}`)}</span>
                  <p className="mt-2 leading-relaxed">{t(`mk.report.${kind}Text`)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${SHEET} lg:mt-14`}>
            <p className="text-sm text-slate-600">{t('mk.report.sample')}</p>
            <h3 className="mt-1 text-2xl font-bold">{t('mk.report.access')}</h3>
            <dl className="mt-5 border-t border-slate-200">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-b border-slate-200 py-4">
                  <dt className="font-semibold">{t(`mk.report.q${i}`)}</dt>
                  <dd className="mt-1.5 leading-relaxed text-slate-700">{t(`mk.report.a${i}`)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{t('mk.report.edit')}</p>
          </div>
        </div>
        <p className="mt-10">
          <a
            href={APP_DEMO_URL}
            target="_blank"
            rel="noopener"
            onClick={() => trackCta('home_full_demo', { cta_location: 'sample_reports' })}
            className="font-medium underline underline-offset-4 hover:no-underline"
          >
            {t('mk.demo.open')}
          </a>
        </p>
      </div>
    </section>
  );
}
