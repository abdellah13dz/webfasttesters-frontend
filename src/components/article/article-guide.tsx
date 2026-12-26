import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import type { ArticleGuide } from '@/lib/article-guides';
import { Diagram } from '@/components/article/diagrams';
import { VideoEmbed } from '@/components/article/video-embed';

/** Real Play Console screens from our setup guide, with private details masked. */
const CONSOLE_STEPS = [
  {
    src: '/images/play-console/closed-testing-countries.png',
    width: 1488,
    height: 691,
    title: 'Choose countries',
    body: 'Open Test and release > Testing > Closed testing, then Countries / regions. Testers can only install from countries you add.',
    alt: 'Play Console closed testing track with the Countries / regions tab open and countries marked as targeted',
  },
  {
    src: '/images/play-console/closed-testing-testers.png',
    width: 1488,
    height: 691,
    title: 'Add your testers',
    body: 'On the Testers tab, choose email lists or Google Groups, enter the addresses and save. The opt-in link appears here once the release is published.',
    alt: 'Play Console Testers tab with Google Groups selected and a masked group address',
  },
  {
    src: '/images/play-console/publishing-overview-send.png',
    width: 1897,
    height: 885,
    title: 'Send it for review',
    body: 'Open Publishing overview and select Send for review. Until you do, Google has not received your changes.',
    alt: 'Play Console Publishing overview with the Send for review button and changes listed as in review',
  },
];

function ConsoleSteps() {
  return (
    <ol className="space-y-8">
      {CONSOLE_STEPS.map((step, i) => (
        <li key={step.title}>
          <p className="font-semibold text-foreground">
            {i + 1}. {step.title}
          </p>
          <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{step.body}</p>
          <a href={step.src} target="_blank" rel="noopener" className="mt-3 block" aria-label={`Open full-size screenshot: ${step.title}`}>
            <Image
              src={step.src}
              alt={step.alt}
              width={step.width}
              height={step.height}
              sizes="(max-width: 768px) 100vw, 720px"
              className="h-auto w-full rounded-lg border border-border"
            />
          </a>
        </li>
      ))}
    </ol>
  );
}

export function ArticleGuideBlock({ guide }: { guide: ArticleGuide }) {
  return (
    <section aria-labelledby="at-a-glance" className="mb-10 space-y-7">
      <div className="border-s-4 border-blue-600 ps-5 dark:border-blue-400">
        <h2 id="at-a-glance" className="mb-1.5 text-sm font-semibold text-blue-700 dark:text-blue-300">
          Short answer
        </h2>
        <p className="text-lg leading-relaxed text-foreground">{guide.answer}</p>
      </div>

      {guide.diagram ? <Diagram name={guide.diagram} /> : null}
      {guide.video ? <VideoEmbed video={guide.video} /> : null}
      {guide.consoleSteps ? <ConsoleSteps /> : null}

      {guide.table ? (
        <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label={guide.table.caption}>
          <table className="w-full min-w-[34rem] text-start text-[15px]">
            <caption className="px-4 pb-2 pt-4 text-start font-semibold text-foreground">{guide.table.caption}</caption>
            <thead>
              <tr className="border-b border-border">
                {guide.table.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-2 text-start text-sm font-medium text-muted-foreground">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.table.rows.map((row) => (
                <tr key={row[0]} className="border-b border-border/60 align-top last:border-0">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={cell} scope="row" className="px-4 py-3 text-start font-medium text-foreground">
                        {cell}
                      </th>
                    ) : (
                      <td key={`${i}-${cell}`} className="px-4 py-3 text-muted-foreground">
                        {cell}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {guide.points?.length ? (
        <ul className="list-disc space-y-2 ps-5 text-foreground marker:text-blue-600 dark:marker:text-blue-400">
          {guide.points.map((point) => (
            <li key={point} className="leading-relaxed">
              {point}
            </li>
          ))}
        </ul>
      ) : null}

      <p className="text-sm text-muted-foreground">
        Checked against Google’s documentation on{' '}
        <time dateTime={guide.checked}>
          {new Date(guide.checked).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
        </time>
        :{' '}
        {guide.sources.map((source, i) => (
          <span key={source.url}>
            {i > 0 ? ', ' : ''}
            <a
              href={source.url}
              target="_blank"
              rel="noopener"
              className="text-blue-700 underline underline-offset-2 dark:text-blue-300"
            >
              {source.label}
              <ExternalLink className="ms-1 inline size-3" aria-hidden />
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}
