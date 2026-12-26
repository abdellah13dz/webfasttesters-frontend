import type { ArticleDiagram } from '@/lib/article-guides';

/** Diagrams drawn with theme colours, so they follow light and dark mode. */

const DAYS = 14;

function DayRow({ label, note, filled, ok }: { label: string; note: string; filled: (day: number) => boolean; ok: boolean }) {
  return (
    <div>
      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className={ok ? 'text-sm text-emerald-700 dark:text-emerald-400' : 'text-sm text-amber-700 dark:text-amber-400'}>
          {note}
        </span>
      </div>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${DAYS}, minmax(0, 1fr))` }} aria-hidden>
        {Array.from({ length: DAYS }, (_, i) => (
          <span
            key={i}
            className={
              filled(i + 1)
                ? 'h-7 rounded-sm bg-blue-600 dark:bg-blue-500'
                : 'h-7 rounded-sm border border-dashed border-muted-foreground/50'
            }
          />
        ))}
      </div>
    </div>
  );
}

function ConsecutiveDays() {
  return (
    <figure className="rounded-lg border border-border bg-card p-5">
      <div className="space-y-5">
        <DayRow label="Tester A stays opted in" note="Counts: 14 days in a row" filled={() => true} ok />
        <DayRow label="Tester B leaves on day 9" note="Does not count" filled={(d) => d < 9} ok={false} />
        <DayRow
          label="Tester C leaves, then returns on day 8"
          note="Not yet: 7 days in a row so far"
          filled={(d) => d < 6 || d > 7}
          ok={false}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs tabular-nums text-muted-foreground" aria-hidden>
        <span>Day 1</span>
        <span>Day 14</span>
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        Illustrative example. You need at least 12 testers like Tester A when you apply.
      </figcaption>
    </figure>
  );
}

function RuleVsService() {
  const rows = [
    { name: 'Google’s minimum', testers: 12, days: 14, bar: 'bg-slate-500 dark:bg-slate-400' },
    { name: 'Fast Testers', testers: 15, days: 16, bar: 'bg-blue-600 dark:bg-blue-500' },
  ];
  return (
    <figure className="rounded-lg border border-border bg-card p-5">
      <div className="grid gap-6 sm:grid-cols-2">
        {(['testers', 'days'] as const).map((metric) => (
          <div key={metric}>
            <p className="mb-3 text-sm font-semibold text-foreground">
              {metric === 'testers' ? 'Testers' : 'Days of testing'}
            </p>
            <div className="space-y-3">
              {rows.map((row) => (
                <div key={row.name}>
                  <div className="mb-1 flex justify-between text-sm text-muted-foreground">
                    <span>{row.name}</span>
                    <span className="font-semibold tabular-nums text-foreground">{row[metric]}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-muted">
                    <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${(row[metric] / 16) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        The first row is Google’s rule. The second is our service, with a margin in case a tester drops out.
      </figcaption>
    </figure>
  );
}

const APPLICATION = [
  { title: 'Finish app setup', body: 'Store listing, declarations and pricing.' },
  { title: 'Run a closed test', body: 'At least 12 testers opted in for 14 days in a row.' },
  { title: 'Apply from the Dashboard', body: 'Answer questions about your test, your app and your readiness.' },
  { title: 'Google reviews it', body: 'Usually seven days or less. The account owner gets an email.' },
];

function Application() {
  return (
    <figure className="rounded-lg border border-border bg-card p-5">
      <ol className="grid gap-5 sm:grid-cols-4 sm:gap-4">
        {APPLICATION.map((step, i) => (
          <li key={step.title} className="relative flex gap-3 sm:block">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white dark:bg-blue-500">
              {i + 1}
            </span>
            {i < APPLICATION.length - 1 ? (
              <span className="absolute left-10 right-0 top-4 hidden h-px bg-border sm:block" aria-hidden />
            ) : null}
            <span className="block sm:mt-3">
              <span className="block text-sm font-semibold text-foreground">{step.title}</span>
              <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{step.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-muted-foreground">
        The path from a new personal account to production. If Google asks for more testing, you keep the closed test running and apply again.
      </figcaption>
    </figure>
  );
}

export function Diagram({ name }: { name: ArticleDiagram }) {
  if (name === 'consecutive-days') return <ConsecutiveDays />;
  if (name === 'application') return <Application />;
  return <RuleVsService />;
}
