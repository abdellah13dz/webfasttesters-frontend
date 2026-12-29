import { getReviewSource } from '@/lib/review-source';
import type { Review } from '@/lib/types/review';

const REVIEW_URL = 'https://www.trustpilot.com/reviews/';

/**
 * The five-star reviews on our Trustpilot page that the CMS does not hold, newest first.
 * Text and names are copied as written; each card links to the original. Last read 2026-12-28.
 */
const FIVE_STAR = [
  ['6b135d9c003d01eeac7c6f56', '2026-12-05', 'VLN', 'Team did a Good Job, I am very happy. Keep up the good work'],
  ['6afc635810eab845d24b4ad8', '2026-11-17', 'Codeica', "Wonderful experience the team got the job done and I succeeded in passing the Google's review"],
  ['6a3ac0ac399e494a03e9d695', '2026-06-23', 'Vijay kumar whatsapp', "Very good behaviour, a I'm using app testing services since 3 month and very good service and support.\n\nThanks"],
  ['6a3ab9c12aa600088ed8d15b', '2026-06-23', 'Pujara Vraj', 'The team of Fast Testers is very much helpful .As specially i am impressed by their timely support and guiding me in write direction . Strongly recommended for app tested related work.'],
  ['6a3aae9a1a10d8ba67b2d677', '2026-06-23', 'Vinay Vengala', 'I have utilized the services of this team.\n\nthey are genuine and can trust their services.'],
  ['6a3a9e0df55fbe6aee43a72d', '2026-06-23', 'Satheesh Mandalapu', 'We have used for fast testers to complete my play store internal testing, It was amazing experience working with them, and my app approved'],
  ['6a3a9cdde15da88e588dee04', '2026-06-23', 'Nauman', 'Great experience while working with them my both applications went approved.'],
] as const;

export const TRUSTPILOT_REVIEWS: Review[] = FIVE_STAR.map(([id, date, author, text]) => ({
  id: `trustpilot-${id}`,
  text,
  author,
  role: '',
  link: REVIEW_URL + id,
  avatarUrl: null,
  appLink: null,
  appName: null,
  category: null,
  result: null,
  rating: 5,
  visible: true,
  featured: false,
  caseStudy: false,
  sortOrder: 0,
  createdAt: `${date}T00:00:00.000Z`,
  updatedAt: `${date}T00:00:00.000Z`,
}));

/** Trustpilot reviews first, then the CMS ones, without showing the same review twice. */
export function withTrustpilotReviews(reviews: Review[]): Review[] {
  const known = new Set(TRUSTPILOT_REVIEWS.map(({ author, text }) => author + text));
  return [...TRUSTPILOT_REVIEWS, ...reviews.filter(({ author, text }) => !known.has(author + text))];
}

/** The five-star reviews left on Trustpilot, for the home page. */
export function onlyTrustpilotReviews(reviews: Review[]): Review[] {
  return withTrustpilotReviews(reviews).filter(
    ({ link, rating }) => rating === 5 && getReviewSource(link) === 'Trustpilot',
  );
}
