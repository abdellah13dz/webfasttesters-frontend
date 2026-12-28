import { getPublicApiBase } from '@/lib/api';
import type { Review } from '@/lib/types/review';

/** A review that ends with our own signature is not shown until its author is confirmed. */
const SIGNED_BY_US = /(best|kind|warm)?\s*regards,?\s*fast\s?testers\W*$/i;

/** The CMS holds Trustpilot's private "review submitted" link for this one; readers need the public page. */
const PUBLIC_LINKS: Record<string, string> = {
  'https://www.trustpilot.com/submitted/review?correlationid=4232b1c6-9629-4f0c-9560-4aadda8ac4ae':
    'https://www.trustpilot.com/reviews/6a3aa2fcc6025b78d389ac36',
};

/** Reviews for the first render, so visitors and crawlers never see an empty page. */
export async function getPublicReviews(): Promise<Review[]> {
  try {
    const res = await fetch(`${getPublicApiBase()}/api/reviews`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data
      .filter((review: Review) => review.visible && !SIGNED_BY_US.test(review.text))
      .map((review: Review) => ({ ...review, link: PUBLIC_LINKS[review.link ?? ''] ?? review.link }));
  } catch {
    return [];
  }
}
