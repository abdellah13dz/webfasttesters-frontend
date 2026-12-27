import { getPublicReviews } from '@/lib/reviews-server';
import { getReviewSource } from '@/lib/review-source';
import { CustomerProofView } from './customer-proof-view';

/** Real customer reviews with a link to the app and to the review. Renders nothing without data. */
export async function CustomerProof({ limit = 3 }: { limit?: number }) {
  const reviews = (await getPublicReviews())
    .filter((review) => review.appLink && review.appName && getReviewSource(review.link) && review.text.length < 260)
    .sort((a, b) => b.text.length - a.text.length);
  // One review per source first, so the row is not three from the same site.
  const seen = new Set<string>();
  const first = reviews.filter((review) => {
    const source = getReviewSource(review.link)!;
    return !seen.has(source) && seen.add(source);
  });
  const picked = [...first, ...reviews.filter((review) => !first.includes(review))].slice(0, limit);
  return picked.length ? <CustomerProofView reviews={picked} /> : null;
}
