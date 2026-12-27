import { getPublicApiBase } from '@/lib/api';
import type { Review } from '@/lib/types/review';

/** A review that ends with our own signature is not shown until its author is confirmed. */
const SIGNED_BY_US = /(best|kind|warm)?\s*regards,?\s*fast\s?testers\W*$/i;

/** Reviews for the first render, so visitors and crawlers never see an empty page. */
export async function getPublicReviews(): Promise<Review[]> {
  try {
    const res = await fetch(`${getPublicApiBase()}/api/reviews`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data.filter((review: Review) => review.visible && !SIGNED_BY_US.test(review.text)) : [];
  } catch {
    return [];
  }
}
