import {
  getSchemasForPath,
  type BlogListArticle,
} from '@/lib/structured-data-schemas';

interface JsonLdProps {
  path: string;
  article?: {
    title: string;
    description: string;
    image?: string;
    datePublished?: string;
    dateModified?: string;
    section?: string;
    keywords?: string;
  };
  blogArticles?: BlogListArticle[];
  faq?: { question: string; answer: string }[];
}

/** Sync JSON-LD renderer — safe for ISR/static pages (no headers/cookies). */
export function JsonLdForPath({ path, article, blogArticles, faq }: JsonLdProps) {
  const schemas = getSchemasForPath(path, article, blogArticles, faq);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`jsonld-${index}`}
          type="application/ld+json"
          // JSON-LD must be raw JSON text for crawlers
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  );
}
