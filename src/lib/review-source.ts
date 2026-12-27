const SOURCES: [RegExp, string][] = [
  [/(^|\.)trustpilot\.com$/, 'Trustpilot'],
  [/(^|\.)fiverr\.com$/, 'Fiverr'],
  [/(^|\.)khamsat\.com$/, 'Khamsat'],
  [/(^|\.)upwork\.com$/, 'Upwork'],
];

/** Name of the site a review was left on, taken from its link. */
export function getReviewSource(link: string | null): string | null {
  if (!link) return null;
  try {
    const host = new URL(link).hostname;
    return SOURCES.find(([pattern]) => pattern.test(host))?.[1] ?? null;
  } catch {
    return null;
  }
}
