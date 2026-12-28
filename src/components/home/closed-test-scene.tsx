'use client';

import { Check } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

/**
 * Hero picture: the service as one short story. 15 people use the customer's app, the test runs
 * for 16 days, then Google can grant production access. Drawn in code, so it is sharp, translated,
 * mirrored for Arabic and needs no image download. It must not look like a real Google screen.
 */
type Person = { x: number; y: number; skin: string; hair: string; top: string; style: 0 | 1 | 2 | 3 };

const SKIN = ['#f3c9a5', '#8d5a3b', '#d9a079', '#5f3b28', '#eab68f'];
const HAIR = ['#1b1f2e', '#5b3420', '#2b1a14', '#a8642e'];
const TOPS = ['#5eead4', '#ffffff', '#ffb454', '#8fb8ff'];

/* Eight people left of the phone and seven right of it: 15 in total. Back rows are drawn first. */
const SPOTS: [number, number][] = [
  [62, 44], [122, 38], [338, 38], [398, 44],
  [30, 108], [90, 102], [148, 108], [312, 108], [370, 102], [430, 108],
  [34, 174], [92, 168], [148, 176], [326, 174], [392, 168],
];
const STYLES = [1, 0, 2, 1, 2, 3, 0, 1, 0, 2, 0, 1, 2, 0, 3];
const PEOPLE: Person[] = SPOTS.map(([x, y], i) => ({
  x,
  y,
  skin: SKIN[(i * 3) % SKIN.length],
  hair: HAIR[(i * 5 + 1) % HAIR.length],
  top: TOPS[(i * 3 + (i > 9 ? 1 : 0)) % TOPS.length],
  style: STYLES[i] as Person['style'],
}));

function Tester({ x, y, skin, hair, top, style }: Person) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.12)`}>
      {style === 1 ? <path d="M-15 0a15 16 0 0 1 30 0v17h-30z" fill={hair} /> : null}
      <path d="M-25 49v-8c0-13 9-20 25-20s25 7 25 20v8z" fill={top} stroke="#0f2a66" strokeWidth="2.5" />
      <rect x="-5" y="10" width="10" height="13" rx="5" fill={skin} />
      <circle r="13" fill={skin} />
      {style === 0 ? <path d="M-14 0c-2-20 30-20 28 0-4-6-8-8-14-8s-10 2-14 8z" fill={hair} /> : null}
      {style === 1 ? <path d="M-14 2c-2-23 30-23 28 0-3-7-10-9-17-9-5 0-9 3-11 9z" fill={hair} /> : null}
      {style === 2 ? <path d="M-14-1c-1-18 29-20 28 0-8-2-16-5-20-8-2 4-5 6-8 8z" fill={hair} /> : null}
      {style === 3 ? <path fillRule="evenodd" d="M0-17c-12 0-18 9-18 19 0 9 3 17 8 22h20c5-5 8-13 8-22 0-10-6-19-18-19zM0-10c6 0 10 5 10 11S6 12 0 12-10 7-10 1s4-11 10-11z" fill="#c7d8ff" /> : null}
      <rect x="-8" y="24" width="16" height="25" rx="3.5" fill="#0a1c42" />
      <rect x="-6" y="27" width="12" height="19" rx="1.5" fill="#fff" />
      <rect x="-3.5" y="31" width="7" height="7" rx="2" fill="#155dfc" />
    </g>
  );
}

function StepTitle({ number, children, light }: { number: number; children: string; light?: boolean }) {
  return (
    <p className="flex items-center gap-3 text-lg font-bold leading-snug sm:text-xl">
      <span
        className={`grid size-7 shrink-0 place-items-center rounded-full text-sm tabular-nums ${light ? 'bg-white text-[#0f2a66]' : 'bg-primary text-primary-foreground'}`}
        aria-hidden
      >
        {number}
      </span>
      {children}
    </p>
  );
}

export function ClosedTestScene() {
  const { t } = useLanguage();

  return (
    <figure className="mx-auto w-full max-w-lg text-start lg:max-w-none">
      <div className="overflow-hidden rounded-3xl bg-card text-card-foreground shadow-2xl shadow-blue-950/20 ring-1 ring-border">
        <div className="bg-[#0f2a66] px-5 pt-5 text-white sm:px-7 sm:pt-6">
          <StepTitle number={1} light>{t('heroScene.testers')}</StepTitle>
          <svg viewBox="0 0 460 226" className="mt-3 block h-auto w-full" aria-hidden>
            {PEOPLE.map((person) => (
              <Tester key={`${person.x}-${person.y}`} {...person} />
            ))}
            <rect x="177" y="8" width="106" height="230" rx="18" fill="#050d22" stroke="#8fb8ff" strokeWidth="2.5" />
            <rect x="184" y="16" width="92" height="222" rx="11" fill="#fff" />
            <rect x="207" y="42" width="46" height="46" rx="13" fill="#155dfc" />
            <path d="M223 54v22l18-11z" fill="#fff" />
            <text x="230" y="111" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0a1c42">{t('heroScene.app')}</text>
            <rect x="197" y="128" width="66" height="34" rx="7" fill="#dbe7ff" />
            <rect x="197" y="170" width="66" height="8" rx="4" fill="#dbe7ff" />
            <rect x="197" y="185" width="44" height="8" rx="4" fill="#dbe7ff" />
            <rect x="197" y="204" width="66" height="30" rx="8" fill="#155dfc" />
          </svg>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          <div>
            <StepTitle number={2}>{t('heroScene.days')}</StepTitle>
            <div className="mt-3 text-sm text-muted-foreground">
              <p className="w-[87.5%] text-end">{t('heroScene.minimum')}</p>
              <div className="relative mt-1.5 h-4 rounded-full bg-muted" aria-hidden>
                <div className="hero-scene-days h-full w-full rounded-full bg-primary" />
                <span className="absolute -top-1 h-6 w-1 rounded-full bg-foreground ring-2 ring-card" style={{ insetInlineStart: 'calc(87.5% - 2px)' }} />
              </div>
              <p className="mt-1.5 flex justify-between">
                <span>{t('heroScene.first')}</span>
                <span className="font-semibold text-foreground">{t('heroScene.last')}</span>
              </p>
            </div>
          </div>

          <div>
            <StepTitle number={3}>{t('heroScene.apply')}</StepTitle>
            <div className="mt-3 flex items-center gap-4 rounded-2xl bg-[#0b7a43] p-4 text-white">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0b7a43]" aria-hidden>
                <Check className="size-6" strokeWidth={3.5} />
              </span>
              <div>
                <p className="text-lg font-bold leading-snug">{t('heroScene.granted')}</p>
                <p className="mt-0.5 text-sm leading-snug">{t('heroScene.grantedNote')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">{t('heroScene.caption')}</figcaption>
    </figure>
  );
}
