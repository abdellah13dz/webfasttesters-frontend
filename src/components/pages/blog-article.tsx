'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from '@/lib/router';
import { useLanguage } from '@/lib/i18n/context';
import { apiFetch } from '@/lib/api';
import { articleEditedAt,
  blogArticleKeywords,
  blogArticlePath,
  listedArticles, mapApiArticle,
  pickRelatedArticles,
  type ApiArticle,
} from '@/lib/blog';
import { applyClientSeo } from '@/lib/hooks/use-seo';
import {
  applyBlogSnippetOverride,
  isInternalTestingArticle,
  isVsGroupsCompareArticle,
} from '@/lib/blog-snippet-overrides';
import { isHtmlArticleContent } from '@/lib/article-content';
import { enhanceArticleHtml, type ArticleTocItem } from '@/lib/article-enhance';
import { readingMinutes } from '@/lib/article-cleanup';
import { getArticleGuide, getArticleNextLinks, getArticleVideo } from '@/lib/article-guides';
import { BLOG_CANONICAL_REDIRECTS } from '@/lib/blog-canonical-redirects';
import { BRAND_OG_IMAGE_PATH } from '@/lib/brand';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Button } from '@/components/ui/button';
import { NewsletterSection } from '@/components/newsletter-section';
import { ArticleCta } from '@/components/article/article-cta';
import { ArticleFeedback } from '@/components/article/article-feedback';
import { ArticleGuideBlock } from '@/components/article/article-guide';
import { ArticleTocMobile, ArticleTocSidebar } from '@/components/article/article-toc';
import { VideoEmbed } from '@/components/article/video-embed';
import { ArticleHtmlBody } from '@/components/article-html-body';
import { MarkdownContent } from '@/components/markdown-content';
import { BlogCoverImage } from '@/components/blog-cover-image';
import { AlertCircle, ArrowLeft, Loader2, Share2 } from 'lucide-react';

const categoryLabelMap: Record<string, string> = {
  ALL: 'blog.categoryAll',
  'GOOGLE PLAY': 'blog.categoryGooglePlay',
  'APP TESTING': 'blog.categoryAppTesting',
  'BETA TESTING': 'blog.categoryBetaTesting',
  'CLOSED TESTING': 'blog.categoryClosedTesting',
  'APP REJECTION': 'blog.categoryAppRejection',
  INTERNATIONAL: 'blog.categoryInternational',
  PUBLISHING: 'blog.categoryPublishing',
};

function toIsoDate(createdAt: string): string {
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? createdAt : date.toISOString();
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

const NO_TOC: ArticleTocItem[] = [];

interface BlogArticlePageProps {
  slug?: string;
  initialArticle?: ApiArticle | null;
  initialRelated?: ApiArticle[];
  /** Built on the server together with the cleaned article body. */
  initialToc?: ArticleTocItem[];
}

export default function BlogArticlePage({
  slug: slugProp,
  initialArticle = null,
  initialRelated = [],
  initialToc = NO_TOC,
}: BlogArticlePageProps) {
  const { currentPath, navigate } = useRouter();
  const { t, language } = useLanguage();

  const slug = slugProp ?? currentPath.replace('/blog/', '');

  const [article, setArticle] = useState<ReturnType<typeof mapApiArticle> | null>(() =>
    initialArticle ? mapApiArticle(initialArticle) : null
  );
  const [rawArticle, setRawArticle] = useState<ApiArticle | null>(initialArticle);
  const [relatedArticles, setRelatedArticles] = useState<ReturnType<typeof mapApiArticle>[]>(() =>
    initialRelated.map(mapApiArticle)
  );
  const [toc, setToc] = useState<ArticleTocItem[]>(initialToc);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(!initialArticle);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (initialArticle) return;

    async function fetchArticle() {
      setLoading(true);
      setError(false);

      try {
        const [articleRes, listRes] = await Promise.all([
          apiFetch(`/api/articles?slug=${encodeURIComponent(slug)}`),
          apiFetch('/api/articles'),
        ]);

        if (!articleRes.ok) {
          setError(true);
          return;
        }

        const articlePayload = (await articleRes.json()) as ApiArticle[];
        const current = articlePayload.find((a) => a.slug === slug);

        if (!current) {
          setError(true);
          return;
        }

        let related: ReturnType<typeof mapApiArticle>[] = [];
        if (listRes.ok) {
          const summaries = (await listRes.json()) as ApiArticle[];
          related = pickRelatedArticles(current, listedArticles(summaries), 6).map(mapApiArticle);
        }

        const enhanced = enhanceArticleHtml(current.content ?? '', {
          title: current.title,
          redirects: BLOG_CANONICAL_REDIRECTS,
          slug,
          hasShortAnswer: Boolean(getArticleGuide(slug)),
        });
        setRawArticle(current);
        setArticle(mapApiArticle({
            ...current,
            content: enhanced.html,
            readTime: `${readingMinutes(enhanced.html)} min read`,
          }));
        setToc(enhanced.toc);
        setRelatedArticles(related);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchArticle();
    }
  }, [slug, initialArticle]);

  useEffect(() => {
    if (!rawArticle) return;
    const snippet = applyBlogSnippetOverride(
      slug,
      rawArticle.seoTitle?.trim() || `${rawArticle.title} - Fast Testers Blog`,
      rawArticle.seoDescription?.trim() || rawArticle.description || ''
    );
    applyClientSeo(
      {
        title: snippet.title,
        description: snippet.description,
        keywords: blogArticleKeywords(rawArticle),
        ogImage: rawArticle.coverImage || BRAND_OG_IMAGE_PATH,
        type: 'article',
        publishedTime: rawArticle.createdAt,
        modifiedTime: articleEditedAt(rawArticle) ?? rawArticle.createdAt,
        section: rawArticle.category,
        tags: [rawArticle.category, 'Google Play', 'Android app testing'],
      },
      `/blog/${slug}`,
      language
    );
  }, [rawArticle, slug, language]);

  const breadcrumbItems = [
    { label: t('header.blog'), path: '/blog' },
    ...(article ? [{ label: article.title }] : []),
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-10 w-10 animate-spin text-blue-500" />
              <p className="text-sm text-muted-foreground">Loading article...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <AlertCircle className="h-16 w-16 text-muted-foreground mb-4" />
            <h1 className="text-2xl font-bold mb-2">{t('blogArticle.articleNotFound')}</h1>
            <p className="text-muted-foreground mb-6">{t('blogArticle.articleNotFoundDesc')}</p>
            <Button onClick={() => navigate('/blog')} variant="outline" className="gap-2">
              <ArrowLeft className="size-4" />
              {t('blogArticle.backToBlog')}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const guide = getArticleGuide(slug);
  const video = guide?.video ? undefined : getArticleVideo(slug);
  const updated = rawArticle ? articleEditedAt(rawArticle) : null;

  const share = async () => {
    const url = `${window.location.origin}${blogArticlePath(slug)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The visitor closed the share sheet, or the browser blocked the clipboard.
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Articles are in English, whatever language the menus use. */}
        <div dir="ltr" lang="en" className="text-start lg:grid lg:grid-cols-[minmax(0,45rem)_16rem] lg:justify-between lg:gap-12">
          <article className="min-w-0">
            <header className="mb-8">
              <p className="mb-3 text-sm font-medium text-blue-700 dark:text-blue-300">
                {article.categories
                  .map((cat) => (categoryLabelMap[cat] ? t(categoryLabelMap[cat]) : cat))
                  .join(', ')}
              </p>
              <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-[2.5rem]">
                {article.title}
              </h1>
              {article.description ? (
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.description}</p>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span>
                  {t('aiSeo.authorBy')}{' '}
                  <Link href="/about-us" className="font-medium text-foreground underline-offset-2 hover:underline">
                    {t('aiSeo.authorOrg')}
                  </Link>
                </span>
                {updated ? (
                  <span>
                    {t('blogArticle.lastUpdated')} <time dateTime={toIsoDate(updated)}>{formatDate(updated)}</time>
                  </span>
                ) : (
                  <time dateTime={rawArticle ? toIsoDate(rawArticle.createdAt) : undefined}>{article.date}</time>
                )}
                {article.readTime ? <span>{article.readTime}</span> : null}
                <button
                  type="button"
                  onClick={() => void share()}
                  className="-my-2 flex min-h-11 items-center gap-1.5 hover:text-foreground"
                >
                  <Share2 className="size-4" aria-hidden />
                  <span aria-live="polite">{copied ? 'Link copied' : 'Share'}</span>
                </button>
              </div>
            </header>

            {guide ? (
              <ArticleGuideBlock guide={guide} />
            ) : (
              <div className="relative mb-8 aspect-video overflow-hidden rounded-lg bg-muted">
                <BlogCoverImage
                  src={article.image}
                  alt=""
                  priority
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover"
                />
              </div>
            )}

            <ArticleTocMobile items={toc} />

            {isInternalTestingArticle(slug) ? (
              <div className="mb-8 rounded-lg border border-amber-600/30 bg-amber-500/10 p-4">
                <p className="font-semibold text-foreground">{t('blogArticle.internalNoticeTitle')}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t('blogArticle.internalNoticeBody')}{' '}
                  <Link href="/google-play-12-testers" className="text-blue-700 underline underline-offset-2 dark:text-blue-300">
                    {t('blogArticle.internalNoticeLink')}
                  </Link>
                </p>
              </div>
            ) : null}

            {isVsGroupsCompareArticle(slug) ? (
              <div className="mb-8 rounded-lg border border-border bg-muted/40 p-4">
                <p className="font-semibold text-foreground">{t('blogArticle.compareNoticeTitle')}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t('blogArticle.compareNoticeBody')}</p>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <Link href="/compare" className="text-blue-700 underline underline-offset-2 dark:text-blue-300">
                    {t('blogArticle.compareNoticeLink')}
                  </Link>
                  <Link href="/free-testers" className="text-blue-700 underline underline-offset-2 dark:text-blue-300">
                    {t('blogArticle.compareNoticeFreeLink')}
                  </Link>
                </p>
              </div>
            ) : null}

            <ArticleCta slug={slug} location="article_top" className="mb-10" />

            {isHtmlArticleContent(article.content) ? (
              <ArticleHtmlBody html={article.content} />
            ) : (
              <MarkdownContent content={article.content} />
            )}

            {video ? (
              <section aria-labelledby="article-video" className="mt-12">
                <h2 id="article-video" className="mb-4 text-2xl font-semibold">
                  {video === 'setup' ? 'Watch the closed testing setup' : 'See how a Fast Testers test runs'}
                </h2>
                <VideoEmbed video={video} />
              </section>
            ) : null}

            <div className="mt-12 border-t border-border pt-6">
              <ArticleFeedback slug={slug} />
            </div>
            <ArticleCta slug={slug} location="article_end" className="mt-8" />
            <nav aria-labelledby="article-next" className="mt-8">
              <h2 id="article-next" className="font-semibold text-foreground">
                Read next
              </h2>
              <ul className="mt-2 space-y-1">
                {getArticleNextLinks(slug).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-blue-700 underline underline-offset-2 dark:text-blue-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pb-4 pe-1">
              <ArticleTocSidebar items={toc} />
            </div>
          </aside>
        </div>
      </div>

      {relatedArticles.length > 0 ? (
        <section aria-labelledby="more-articles" className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 id="more-articles" className="mb-6 text-2xl font-bold">
              {t('blogArticle.relatedArticles')}
            </h2>
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((related) => (
                <li key={related.slug}>
                  <Link href={blogArticlePath(related.slug)} prefetch={false} className="group block">
                    <span className="block font-semibold leading-snug text-foreground group-hover:text-blue-700 group-hover:underline dark:group-hover:text-blue-300">
                      {related.title}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">
                      {related.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <NewsletterSection wide className="w-full" />
        </div>
      </section>
    </div>
  );
}
