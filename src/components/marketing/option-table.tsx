'use client';

import { useLanguage } from '@/lib/i18n/context';
import { cn } from '@/lib/utils';

/** Friends, free community or our service. Same rows as the home page chapter. */
export function OptionTable() {
  const { t } = useLanguage();
  // Our column comes first, so phones show it without scrolling sideways.
  const [head, ...body] = t('closedTestingGuide.c8.rows')
    .split('\n')
    .map((row) => row.split('\t'))
    .map(([name, friends, community, service]) => [name, service, friends, community]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-start leading-snug sm:text-lg">
        <thead>
          <tr className="border-b-2 border-border">
            <td className="py-3" />
            {head.slice(1).map((cell, i) => (
              <th
                key={cell}
                scope="col"
                className={cn('px-3 py-4 text-start font-semibold sm:px-5', i === 0 && 'rounded-t-xl bg-blue-600 text-white')}
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-border align-top">
              <th scope="row" className="py-4 pe-3 text-start text-base font-medium text-muted-foreground sm:py-5">
                {name}
              </th>
              {cells.map((cell, i) => (
                <td key={i} className={cn('px-3 py-4 sm:px-5 sm:py-5', i === 0 && 'bg-blue-50 font-semibold dark:bg-blue-500/15')}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
