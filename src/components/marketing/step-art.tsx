'use client';

import { Check, Link2, Smartphone } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import { cn } from '@/lib/utils';

export type StepArtName = 'order' | 'link' | 'testers' | 'apply' | 'tracks' | 'account' | 'swap';

const CARD = 'w-full rounded-xl bg-white p-4 text-[#0a1c42] shadow-lg shadow-black/25';

function Tick({ className }: { className?: string }) {
  return (
    <span className={cn('flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white', className)}>
      <Check className="size-3.5" strokeWidth={3} />
    </span>
  );
}

function Order() {
  const { t } = useLanguage();
  return (
    <div className={CARD}>
      <p className="font-bold">{t('mk.art.order')}</p>
      <ul className="mt-3 space-y-2.5 border-y border-slate-200 py-3 text-[15px]">
        {['mk.art.testers', 'mk.art.days', 'mk.art.reports'].map((key) => (
          <li key={key} className="flex items-center gap-2.5">
            <Tick />
            {t(key)}
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-baseline justify-between font-bold">
        {t('mk.art.total')}
        <span className="text-3xl tracking-tight">$15</span>
      </p>
    </div>
  );
}

function SendLink() {
  const { t } = useLanguage();
  return (
    <div className="w-full space-y-3">
      <div className={CARD}>
        <p className="font-bold">{t('mk.art.link')}</p>
        <p
          dir="ltr"
          className="mt-2.5 flex items-center gap-2 rounded-lg border-2 border-blue-600 px-3 py-2.5 text-[15px] font-medium text-slate-700"
        >
          <Link2 className="size-4 shrink-0 text-blue-600" />
          <span className="truncate">play.google.com/…</span>
        </p>
        <p className="mt-2.5 rounded-lg bg-blue-600 py-2.5 text-center text-[15px] font-bold text-white">{t('mk.art.send')}</p>
      </div>
      <p className="flex items-center gap-2.5 rounded-xl bg-white/12 px-4 py-3 text-[15px] font-medium text-white">
        <Tick className="bg-teal-300 text-[#0a1c42]" />
        {t('mk.art.joining')}
      </p>
    </div>
  );
}

function Testers() {
  const { t } = useLanguage();
  return (
    <div className="w-full text-white">
      <ul className="grid grid-cols-5 gap-2">
        {Array.from({ length: 15 }, (_, i) => (
          <li key={i} className="relative flex aspect-square items-center justify-center rounded-lg bg-blue-500">
            <Smartphone className="size-6" strokeWidth={1.75} />
            <span className="absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full bg-teal-300 text-[#0a1c42]">
              <Check className="size-3" strokeWidth={3.5} />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-[3px]">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className={cn('h-2.5 flex-1 rounded-[3px]', i < 9 ? 'bg-teal-300' : 'bg-white/20')} />
        ))}
      </div>
      <p className="mt-2.5 text-[15px] font-medium">{t('mk.art.day')}</p>
    </div>
  );
}

function Apply() {
  const { t } = useLanguage();
  return (
    <div className="w-full space-y-3">
      <div className={CARD}>
        <ul className="space-y-2.5 text-[15px] font-medium">
          {['mk.art.r1', 'mk.art.r2', 'mk.art.r3'].map((key) => (
            <li key={key} className="flex items-center gap-2.5">
              <Tick />
              {t(key)}
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-lg bg-blue-600 py-2.5 text-center text-[15px] font-bold text-white">{t('mk.art.apply')}</p>
      </div>
      <p className="text-center text-[15px] font-medium text-[#d5e0f7]">{t('mk.art.google')}</p>
    </div>
  );
}

/** Three choices, with the one the page is about picked out. */
function Choices({ rows, picked, note }: { rows: string[]; picked: number; note: string }) {
  const { t } = useLanguage();
  return (
    <ul className="w-full space-y-3 text-[15px]">
      {rows.map((key, i) => (
        <li
          key={key}
          className={cn('rounded-xl p-4', i === picked ? 'bg-white text-[#0a1c42] shadow-lg shadow-black/25' : 'bg-white/12 text-[#d5e0f7]')}
        >
          <p className="font-bold">{t(key)}</p>
          {i === picked ? (
            <p className="mt-2 flex items-center gap-2.5 font-medium">
              <Tick />
              {t(note)}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

const Tracks = () => <Choices rows={['mk.art.internal', 'mk.art.closed', 'mk.art.open']} picked={1} note="mk.art.counts" />;
const Account = () => <Choices rows={['mk.art.newer', 'mk.art.older', 'mk.art.org']} picked={0} note="mk.art.needed" />;

function Swap() {
  const { t } = useLanguage();
  return (
    <div className="w-full space-y-3 text-[15px] font-bold">
      {['mk.art.youTest', 'mk.art.theyTest'].map((key, i) => (
        <div key={key} className={cn('flex items-center gap-3 rounded-xl p-4', i ? 'bg-teal-300 text-[#0a1c42]' : 'bg-white text-[#0a1c42]')}>
          <Smartphone className="size-9 shrink-0" strokeWidth={1.75} />
          {t(key)}
        </div>
      ))}
      <p className="pt-1 text-center font-medium text-[#d5e0f7]">{t('mk.art.swapNote')}</p>
    </div>
  );
}

const ART = { order: Order, link: SendLink, testers: Testers, apply: Apply, tracks: Tracks, account: Account, swap: Swap };

/** Our own drawing of a step, translated and readable at any width. The step text beside it says the same. */
export function StepArt({ name, large = false, className }: { name: StepArtName; large?: boolean; className?: string }) {
  const { dir } = useLanguage();
  const Art = ART[name];
  return (
    <div
      aria-hidden
      dir={dir}
      className={cn('flex min-h-[17.5rem] items-center justify-center rounded-2xl bg-[#0a1c42] p-6', large && 'sm:min-h-[25rem]', className)}
    >
      <div className={cn('flex w-full max-w-[17rem]', large && 'sm:[zoom:1.3]')}>
        <Art />
      </div>
    </div>
  );
}
