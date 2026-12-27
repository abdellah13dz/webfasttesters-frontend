export type GuideChapter = {
  nav: string;
  title: string;
  lead: string;
  /** Table rows, steps or list columns, depending on the chapter's layout in the home section. */
  rows: string[][];
  note: string;
  link: string;
};

export type GuideText = {
  ui: Record<
    'title' | 'subtitle' | 'navAriaLabel' | 'next' | 'ctaStart' | 'ctaCommunity' | 'shotConsole' | 'shotDemo' | 'source',
    string
  >;
  chapters: GuideChapter[];
};

/** Flattens one language into dictionary keys: rows are split by line breaks, cells by tabs. */
export function buildGuide({ ui, chapters }: GuideText): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(ui)) out[`closedTestingGuide.${key}`] = value;
  chapters.forEach(({ rows, ...text }, i) => {
    for (const [key, value] of Object.entries(text)) out[`closedTestingGuide.c${i + 1}.${key}`] = value;
    out[`closedTestingGuide.c${i + 1}.rows`] = rows.map((row) => row.join('\t')).join('\n');
  });
  return out;
}
