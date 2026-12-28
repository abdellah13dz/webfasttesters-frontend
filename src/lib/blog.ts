import { CLEANUP_DATE, isCleanedArticle } from '@/lib/article-cleanup';
import { hasMergedSection, MERGED_DATE } from '@/lib/article-merged';
import { apiUrl } from '@/lib/api';
import { BLOG_CANONICAL_REDIRECT_SLUGS } from '@/lib/blog-canonical-redirects';
import { mergeKeywords } from '@/lib/seo-keywords';

/** ISR / server fetch cache for public CMS reads (seconds). */
export const BLOG_REVALIDATE_SECONDS = 3600;

export function blogArticlePath(slug: string): string {
  return `/blog/${slug}`;
}

const CATEGORY_KEYWORDS: Record<string, string> = {
  'GOOGLE PLAY':
    'google play 12 testers policy, google play closed testing, play store testing requirements',
  'APP TESTING': 'android app testing, app testing service, google play app testing',
  'BETA TESTING': 'beta testers android, find beta testers, android beta testing',
  'CLOSED TESTING': 'google play closed testing, closed test android app, play store closed testing',
  'APP REJECTION': 'app rejected google play, fix app rejection, google play rejection',
  INTERNATIONAL: 'multi-language app testing, localization testing, international app testers',
  PUBLISHING: 'publish app google play, google play production access, play store publishing',
};

export function blogArticleKeywords(article: ApiArticle): string {
  const category = article.category?.trim() || 'APP TESTING';
  return mergeKeywords(
    CATEGORY_KEYWORDS[category] || category,
    article.title?.trim() || '',
    article.seoTitle?.trim() || ''
  );
}

/** Titles and covers that state something the owner has corrected. The CMS keeps the stored ones. */
const CORRECTIONS: Record<string, { title: string; coverImage: string }> = {
  // Production was requested on day 16; Google approved it within 48 hours after that.
  'case-study-first-app-published-in-16-days-with-fast-testers': {
    title: 'Case Study: From Closed Test to Production Request in 16 Days',
    coverImage: '/images/blog/case-study-production-request-16-days.svg',
  },
};

/** Articles whose text is replaced by article-rewrites.ts, with a description that fits it. */
const REWRITTEN: Record<string, string> = {
  'google-play-policy-changes-developers-should-watch':
    'Google Play policy deadlines for 2027, who each one affects, and a quick check for your own app. Dates checked against Google’s official page.',
  'productivity-apps-meeting-google-play-testing-rules':
    'How to test a notes, task or calendar app: unsaved text, late reminders, exports, keyboards, and a two-week task plan for your closed testers.',
  'testing-utility-apps-play-store-compliance-tips':
    'Which permissions a file manager, scanner, cleaner or flashlight app really needs, which claims to avoid, and what to test before Google’s review.',
  'education-apps-and-google-play-compliance-testing':
    'Choose the right age group, check lessons and student data, prepare for classrooms, and run a closed test for an education app on Google Play.',
};
const REWRITTEN_DATE = '2026-12-28T18:00:00.000Z';

function correctArticle(article: ApiArticle): ApiArticle {
  const description = REWRITTEN[article.slug];
  if (description) return { ...article, description, seoDescription: description };
  const fix = CORRECTIONS[article.slug];
  return fix ? { ...article, ...fix, seoTitle: fix.title } : article;
}

/** Published articles that still have their own page. Merged ones redirect, so lists leave them out. */
export function listedArticles<T extends Pick<ApiArticle, 'slug' | 'status'>>(articles: T[]): T[] {
  return articles.filter((a) => a.status === 'published' && !BLOG_CANONICAL_REDIRECT_SLUGS.has(a.slug));
}

export async function fetchPublishedArticles(): Promise<ApiArticle[]> {
  return fetchPublishedArticleSummaries();
}

export async function fetchPublishedArticleSummaries(): Promise<ApiArticle[]> {
  try {
    const res = await fetch(apiUrl('/api/articles'), {
      next: { revalidate: BLOG_REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const articles = (await res.json()) as ApiArticle[];
    return listedArticles(articles).map(correctArticle);
  } catch {
    return [];
  }
}

/**
 * Returns null only when the API confirms there is no such published article.
 * API failures throw: pages are cached, so returning null would store a 404 for a
 * live article. When a refresh throws, Next.js keeps serving the last good page.
 */
export async function fetchArticleBySlug(slug: string): Promise<ApiArticle | null> {
  const res = await fetch(apiUrl(`/api/articles?slug=${encodeURIComponent(slug)}`), {
    next: { revalidate: BLOG_REVALIDATE_SECONDS },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Articles API returned ${res.status} for "${slug}"`);
  const articles = (await res.json()) as ApiArticle[];
  const article = articles.find((a) => a.slug === slug && a.status === 'published');
  return article ? correctArticle(article) : null;
}

export interface ApiArticle {
  id: string;
  slug: string;
  title: string;
  description: string;
  content?: string;
  coverImage: string | null;
  category: string;
  status: string;
  readTime: string;
  featured: boolean;
  createdAt: string;
  updatedAt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

/**
 * A bulk save on this date changed `updatedAt` on 194 articles without changing
 * their text. Showing that as an update date would mislead readers and Google.
 */
const BULK_SAVE_END = Date.parse('2026-12-27T00:00:00Z');

/** When the article was really edited after publication, or null. */
export function articleEditedAt(article: Pick<ApiArticle, 'slug' | 'createdAt' | 'updatedAt' | 'content'>): string | null {
  const updated = article.updatedAt ? Date.parse(article.updatedAt) : NaN;
  if (article.slug in REWRITTEN) return REWRITTEN_DATE;
  if (hasMergedSection(article.slug) && !(updated > Date.parse(MERGED_DATE))) return MERGED_DATE;
  if (!Number.isFinite(updated) || updated < BULK_SAVE_END) {
    return article.content && isCleanedArticle(article.content) ? CLEANUP_DATE : null;
  }
  return updated - Date.parse(article.createdAt) > 86_400_000 ? article.updatedAt! : null;
}

export function mapApiArticle(stored: ApiArticle) {
  const article = correctArticle(stored);
  return {
    slug: article.slug,
    title: article.title?.trim() || 'Untitled',
    description: article.description?.trim() || '',
    date: new Date(article.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      // Same date on server and in the browser, whatever the visitor's time zone.
      timeZone: 'UTC',
    }),
    readTime: article.readTime?.trim() || '',
    categories: [article.category?.trim() || 'APP TESTING'],
    image: article.coverImage || '/images/blog/default.png',
    content: article.content ?? '',
    featured: Boolean(article.featured),
  };
}

/** Score topical similarity for related-article recommendations. */
export function scoreArticleRelatedness(
  current: Pick<ApiArticle, 'slug' | 'category' | 'title' | 'featured'>,
  candidate: Pick<ApiArticle, 'slug' | 'category' | 'title' | 'featured'>
): number {
  if (current.slug === candidate.slug) return -1;
  const tokens = new Set(
    `${current.slug} ${current.title || ''}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length > 3)
  );
  const cand = `${candidate.slug} ${candidate.title || ''}`
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 3);
  let score = 0;
  for (const t of cand) if (tokens.has(t)) score += 2;
  if (current.category && current.category === candidate.category) score += 6;
  if (candidate.featured) score += 1;
  return score;
}

/** Pick the best related articles for sidebar / end-of-post modules. */
export function pickRelatedArticles(
  current: ApiArticle,
  pool: ApiArticle[],
  limit = 6
): ApiArticle[] {
  return pool
    .filter((a) => a.slug !== current.slug && a.status === 'published')
    .map((a) => ({ a, score: scoreArticleRelatedness(current, a) }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || x.a.slug.localeCompare(y.a.slug))
    .slice(0, limit)
    .map((x) => x.a);
}
