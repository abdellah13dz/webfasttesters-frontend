import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import BlogArticlePage from '@/components/pages/blog-article';
import { JsonLdForPath } from '@/components/site-json-ld';
import { isHtmlArticleContent } from '@/lib/article-content';
import { readingMinutes } from '@/lib/article-cleanup';
import { enhanceArticleHtml } from '@/lib/article-enhance';
import { getArticleGuide } from '@/lib/article-guides';
import { ARTICLE_REWRITES } from '@/lib/article-rewrites';
import { BLOG_CANONICAL_REDIRECTS, getBlogCanonicalRedirect } from '@/lib/blog-canonical-redirects';
import {
  articleEditedAt,
  blogArticleKeywords,
  fetchArticleBySlug,
  fetchPublishedArticleSummaries,
  pickRelatedArticles,
} from '@/lib/blog';
import { buildBlogArticleMetadata, buildMetadataForPath } from '@/lib/page-metadata';

type Props = { params: Promise<{ slug: string }> };

/** ISR: re-fetch articles from API every hour */
export const revalidate = 3600;

/**
 * Required for the ISR above to apply: without it Next.js re-renders this route
 * on every request. Empty list = cache each article on its first visit.
 */
export function generateStaticParams(): { slug: string }[] {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonical = getBlogCanonicalRedirect(slug);
  if (canonical) {
    permanentRedirect(canonical);
  }
  const article = await fetchArticleBySlug(slug);

  if (!article) {
    return buildMetadataForPath(`/blog/${slug}`, {
      title: 'Article Not Found - Fast Testers',
      description: 'The requested blog article could not be found.',
      noindex: true,
    });
  }

  return buildBlogArticleMetadata(article, blogArticleKeywords(article));
}

export default async function BlogSlugPage({ params }: Props) {
  const { slug } = await params;
  const canonical = getBlogCanonicalRedirect(slug);
  if (canonical) {
    permanentRedirect(canonical);
  }
  const article = await fetchArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const allArticles = await fetchPublishedArticleSummaries();
  const relatedArticles = pickRelatedArticles(article, allArticles, 6);

  const content = ARTICLE_REWRITES[slug] ?? article.content ?? '';
  const enhanced = isHtmlArticleContent(content)
    ? enhanceArticleHtml(content, { title: article.title, redirects: BLOG_CANONICAL_REDIRECTS, slug, hasShortAnswer: Boolean(getArticleGuide(slug)) })
    : { html: content, toc: [] };

  const editedAt = articleEditedAt(article);

  const path = `/blog/${slug}`;
  const title = article.seoTitle?.trim() || article.title;
  const description =
    article.seoDescription?.trim() ||
    article.description ||
    'Expert guide on Google Play testing and Android app publishing from Fast Testers.';

  return (
    <>
      <JsonLdForPath
        path={path}
        article={{
          title,
          description,
          image: article.coverImage || undefined,
          datePublished: article.createdAt,
          dateModified: editedAt ?? article.createdAt,
          section: article.category,
        }}
      />
      <BlogArticlePage
        slug={slug}
        initialArticle={{
          ...article,
          content: enhanced.html,
          readTime: `${readingMinutes(enhanced.html)} min read`,
          updatedAt: editedAt ?? article.updatedAt,
        }}
        initialRelated={relatedArticles}
        initialToc={enhanced.toc}
      />
    </>
  );
}
