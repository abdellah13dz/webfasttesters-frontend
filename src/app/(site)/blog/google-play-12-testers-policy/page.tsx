import BlogSlugPage, { generateMetadata as articleMetadata } from '../[slug]/page';

/** Same page as every other article. This file only keeps it pre-built at deploy time. */
const params = Promise.resolve({ slug: 'google-play-12-testers-policy' });

export const revalidate = 3600;

export function generateMetadata() {
  return articleMetadata({ params });
}

export default function RoutePage() {
  return <BlogSlugPage params={params} />;
}
