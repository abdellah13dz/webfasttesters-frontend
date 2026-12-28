import { articleEditedAt, fetchPublishedArticles } from '@/lib/blog';
import { BLOG_CANONICAL_REDIRECT_SLUGS } from '@/lib/blog-canonical-redirects';
import { LOCALE_PAGES, languageAlternates } from '@/lib/i18n/languages';
import { SITE_URL } from '@/lib/site-url';

/**
 * Indexable pages and the day their own content last changed. Google only trusts these dates
 * while they are true, so change one when the page changes, not on every deployment.
 * Leave out addresses that redirect or are noindex.
 */
export const PAGE_UPDATED: Record<string, string> = {
  '/': '2026-12-28',
  '/pricing': '2026-12-27',
  '/how-it-works': '2026-12-27',
  '/free-testers': '2026-08-24',
  '/android-app-testers': '2026-12-27',
  '/reviews': '2026-12-28',
  '/compare': '2026-12-27',
  '/faq': '2026-12-27',
  '/blog': '2026-12-27',
  '/google-play-12-testers': '2026-12-27',
  '/google-play-14-day-testing': '2026-12-28',
  '/google-play-personal-developer-account': '2026-12-27',
  '/google-play-testing-service': '2026-12-28',
  '/android-closed-testing': '2026-12-27',
  '/resources/google-play-checklist': '2026-08-04',
  '/google-play-production-access-12-testers': '2026-12-27',
  '/google-play-production-access-questions': '2026-12-27',
  '/google-play-setup-guide': '2026-12-27',
  '/guides/enterprise-onboarding': '2026-12-27',
  '/about-us': '2026-12-27',
  '/tested-apps': '2026-12-27',
  '/case-studies': '2026-12-27',
  '/support': '2026-08-25',
  '/contact-us': '2026-08-25',
  '/app-testing-referral-program': '2026-08-04',
  '/partners': '2026-08-24',
  '/changelog': '2026-08-24',
  '/status': '2026-12-26',
  '/feedback': '2026-08-25',
  '/privacy-policy': '2026-08-04',
  '/terms-and-conditions': '2026-08-04',
  '/cookie-policy': '2026-08-04',
  '/refund-policy': '2026-08-04',
  '/cancellation-policy': '2026-08-04',
  '/account-deletion': '2026-08-04',
  '/referral-policy': '2026-08-04',
};

/** Articles rendered by their own page file: they exist even when the CMS does not list them. */
const PAGE_FILE_ARTICLES = [
  'how-to-find-beta-testers-for-android-apps',
  'google-play-closed-testing',
  'app-rejected-google-play',
  'multi-language-app-testing',
  'publish-app-google-play',
];

export type SitemapEntry = { url: string; lastmod?: string; image?: string; languages?: Record<string, string> };

export function pageEntries(): SitemapEntry[] {
  const languages = languageAlternates(SITE_URL);
  return [
    ...Object.entries(PAGE_UPDATED).map(([path, lastmod]) =>
      path === '/' ? { url: SITE_URL, lastmod, languages } : { url: `${SITE_URL}${path}`, lastmod },
    ),
    ...LOCALE_PAGES.map(({ code }) => ({ url: `${SITE_URL}/${code}`, lastmod: PAGE_UPDATED['/'], languages })),
  ];
}

export async function articleEntries(): Promise<SitemapEntry[]> {
  const articles = await fetchPublishedArticles();
  // An API outage returns an empty list. Failing here keeps the last good sitemap live
  // instead of publishing one with every article missing.
  if (articles.length === 0 && process.env.NEXT_PHASE !== 'phase-production-build') {
    throw new Error('Sitemap not refreshed: the articles API returned no articles');
  }
  const entries = new Map<string, SitemapEntry>(
    PAGE_FILE_ARTICLES.map((slug) => [slug, { url: `${SITE_URL}/blog/${slug}` }]),
  );
  for (const article of articles) {
    if (BLOG_CANONICAL_REDIRECT_SLUGS.has(article.slug)) continue;
    const date = articleEditedAt(article) ?? article.createdAt;
    entries.set(article.slug, {
      url: `${SITE_URL}/blog/${article.slug}`,
      lastmod: date ? new Date(date).toISOString() : undefined,
      image: article.coverImage ? new URL(article.coverImage, SITE_URL).href : undefined,
    });
  }
  return [...entries.values()];
}

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });

export function sitemapResponse(entries: SitemapEntry[]): Response {
  const urls = entries.map(({ url, lastmod, image, languages }) =>
    [
      '<url>',
      `<loc>${escapeXml(url)}</loc>`,
      ...Object.entries(languages ?? {}).map(
        ([code, href]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(href)}"/>`,
      ),
      image ? `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>` : '',
      lastmod ? `<lastmod>${lastmod}</lastmod>` : '',
      '</url>',
    ].join(''),
  );
  return xml(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>`,
  );
}

const newest = (entries: SitemapEntry[]) =>
  entries.reduce((latest, { lastmod = '' }) => (lastmod > latest ? lastmod : latest), '');

/** /sitemap.xml lists one file for pages and one for articles, so Search Console reports on each. */
export async function sitemapIndexResponse(): Promise<Response> {
  const files: [string, string][] = [
    ['sitemap-pages.xml', newest(pageEntries())],
    ['sitemap-articles.xml', newest(await articleEntries())],
  ];
  const items = files.map(
    ([file, lastmod]) => `<sitemap><loc>${SITE_URL}/${file}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</sitemap>`,
  );
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join('\n')}\n</sitemapindex>`);
}
