import type { SiteVideoKey } from '@/lib/tutorial-video';

/**
 * Per-topic calls to action and the "at a glance" block shown above key articles.
 *
 * Every statement about Google's rules here was checked against the linked
 * support.google.com pages on 26 December 2026. Re-check them before editing.
 */

export type ArticleTopic =
  | 'review'
  | 'requirement'
  | 'setup'
  | 'production'
  | 'service'
  | 'internal'
  | 'general';

export function getArticleTopic(slug: string): ArticleTopic {
  if (/internal-test/.test(slug)) return 'internal';
  if (/cost|hire|service|worth-it|vs-diy|buying|professional-testers|recruitment/.test(slug)) return 'service';
  if (/production-access|production-approval/.test(slug)) return 'production';
  if (/approval-time|review-process|reject|review-time/.test(slug)) return 'review';
  if (/12-|testers-14|14-day|requirement|personal-account/.test(slug)) return 'requirement';
  if (/closed-test|google-groups|opt-in|testing-track|testers/.test(slug)) return 'setup';
  return 'general';
}

export interface ArticleCtaCopy {
  title: string;
  body: string;
  label: string;
  /** `signup` opens the app; anything else is a page on this site. */
  destination: 'signup' | '/resources/google-play-checklist' | '/google-play-testing-service' | '/pricing';
}

const CTA: Record<ArticleTopic, ArticleCtaCopy> = {
  review: {
    title: 'Not submitted yet?',
    body: 'Use the free launch checklist to catch the setup and policy gaps that slow a review down.',
    label: 'Open the free checklist',
    destination: '/resources/google-play-checklist',
  },
  requirement: {
    title: 'Need 12 testers? Get 15 for $15',
    body: 'We add 15 real testers to your closed test for 16 days, so one dropout does not put you below Google’s 12. Google decides production access.',
    label: 'Start closed testing',
    destination: 'signup',
  },
  setup: {
    title: 'Rather not recruit testers yourself?',
    body: 'Set up the track, share your opt-in link with us, and 15 real testers join for 16 days. $15 per app, no subscription.',
    label: 'Start closed testing',
    destination: 'signup',
  },
  production: {
    title: 'Keep your test above 12 testers',
    body: 'Fast Testers adds 15 real testers for 16 days and gives you reports to draw on when you answer Google’s questions. Google decides production access.',
    label: 'Start closed testing',
    destination: 'signup',
  },
  service: {
    title: '15 testers, 16 days, $15 per app',
    body: 'See exactly what is included, what is not, and when a refund applies before you pay.',
    label: 'See what is included',
    destination: '/google-play-testing-service',
  },
  internal: {
    title: 'Internal testers do not count toward production',
    body: 'When your build is stable, you still need a closed test with 12 testers for 14 days. We can supply 15.',
    label: 'See how closed testing works',
    destination: '/google-play-testing-service',
  },
  general: {
    title: 'Publishing from a new personal account?',
    body: 'Google may require a closed test with 12 testers for 14 days first. Fast Testers supplies 15 testers for 16 days for $15.',
    label: 'See the testing service',
    destination: '/google-play-testing-service',
  },
};

export function getArticleCta(slug: string): ArticleCtaCopy {
  return CTA[getArticleTopic(slug)];
}

export type ArticleDiagram = 'rule-vs-service' | 'consecutive-days' | 'application';

export interface ArticleSource {
  label: string;
  url: string;
}

export interface ArticleGuide {
  answer: string;
  points?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  diagram?: ArticleDiagram;
  video?: SiteVideoKey;
  consoleSteps?: boolean;
  sources: ArticleSource[];
  /** Date the facts above were last checked against the sources. */
  checked: string;
}

const HELP = 'https://support.google.com/googleplay/android-developer/answer';
const SOURCES = {
  requirement: { label: 'Testing requirements for new personal accounts', url: `${HELP}/14151465` },
  setup: { label: 'Set up an open, closed, or internal test', url: `${HELP}/9845334` },
  publish: { label: 'Publish your app', url: `${HELP}/9859751` },
  prepare: { label: 'Control when app changes are reviewed and published', url: `${HELP}/9859654` },
} satisfies Record<string, ArticleSource>;

const CHECKED = '2026-12-26';

const GUIDES: Record<string, ArticleGuide> = {
  'google-play-approval-time': {
    answer:
      'Most Google Play reviews finish within seven days, and Google says some take longer. If you have a new personal account, the bigger wait comes first: 14 days of closed testing, then a separate review of your production access request.',
    table: {
      caption: 'Google Play waiting times by stage',
      head: ['Stage', 'What Google says', 'Can you shorten it?'],
      rows: [
        ['App or update review', 'Up to 7 days, longer in exceptional cases', 'No, but avoid new changes during review'],
        ['Tester link after the first closed release', 'Several hours to become available', 'No'],
        ['Closed test (new personal accounts)', '12 testers opted in for 14 days in a row', 'No'],
        ['Production access request', 'Usually 7 days or less, sometimes longer', 'No, but complete answers help'],
      ],
    },
    points: [
      'Google recommends leaving at least a week between submitting and your launch date.',
      'Submitting another change during a review can send your app to the back of the queue.',
    ],
    sources: [SOURCES.publish, SOURCES.prepare, SOURCES.requirement],
    checked: CHECKED,
  },
  'google-play-review-process-explained': {
    answer:
      'This guide covers how Google reviews your app before it goes live. It is not about star ratings or user reviews. Every app and update is checked against Google Play policy, usually within seven days, and Play Console shows the result as a status.',
    table: {
      caption: 'What the review statuses mean',
      head: ['Status in Play Console', 'What it means', 'What to do'],
      rows: [
        ['Changes not yet sent for review', 'Google has not received them', 'Open Publishing overview and send them'],
        ['In review', 'Google is checking your changes', 'Wait, and avoid sending more changes'],
        ['Update rejected', 'The update broke a policy; your live version is unchanged', 'Read the email, fix the issue, resubmit'],
        ['App rejected', 'A new app did not pass review', 'Fix the policy issue, then resubmit'],
        ['Suspended by Google', 'The app was removed from Google Play', 'You need a successful appeal'],
      ],
    },
    sources: [SOURCES.publish, SOURCES.prepare],
    checked: CHECKED,
  },
  'google-play-closed-testing': {
    answer:
      'To run a closed test, finish your app setup, create a release on the Closed testing track, choose countries, add testers by email list or Google Group, and send it for review. Then share the opt-in link. Testers must accept it and install from Google Play.',
    video: 'setup',
    consoleSteps: true,
    table: {
      caption: 'Why a tester cannot join',
      head: ['Problem', 'Likely cause', 'Fix'],
      rows: [
        ['There is no opt-in link', 'The release is still a draft or in review', 'Send it for review and wait for approval'],
        ['The link does not work yet', 'A first release can take several hours to appear', 'Wait, then try again'],
        ['“App not available” for this account', 'Wrong Google account, or not on your list', 'Use the exact address you added'],
        ['Group members cannot join', 'They have not joined the Google Group', 'Join the group first, then open the link'],
        ['The app is not in Play search', 'Unreleased closed tests are not searchable', 'Install from the opt-in link'],
        ['The app is not available in their country', 'That country is not on the track', 'Add it under Countries / regions'],
      ],
    },
    sources: [SOURCES.setup, SOURCES.requirement],
    checked: CHECKED,
  },
  'google-play-closed-testing-requirements-the-mandatory-gate-before-production-for-new-personal-accounts': {
    answer:
      'If your personal developer account was created after November 13, 2023, you need a closed test before you can publish to everyone. At least 12 testers must be opted in for 14 days in a row. Then you apply for production access, and Google decides.',
    diagram: 'application',
    table: {
      caption: 'Which test counts',
      head: ['Track', 'Counts toward production access?', 'When you can use it'],
      rows: [
        ['Internal testing', 'No, it is an optional first step', 'Before app setup is finished'],
        ['Closed testing', 'Yes', 'After app setup is finished'],
        ['Open testing', 'No', 'Only after you have production access'],
      ],
    },
    sources: [SOURCES.requirement, SOURCES.setup],
    checked: CHECKED,
  },
  'google-play-12-testers-14-days-requirement': {
    answer:
      'You need at least 12 testers who are opted in to your closed test when you apply, and each of them must have been opted in for the previous 14 days without a break. This applies to personal accounts created after November 13, 2023.',
    diagram: 'consecutive-days',
    points: [
      'Someone who leaves before 14 days does not count.',
      'If a tester leaves and comes back, their earlier days are lost. Their 14 days must be consecutive.',
      'Inviting someone is not enough. They must accept the opt-in link.',
    ],
    sources: [SOURCES.requirement],
    checked: CHECKED,
  },
};

export function getArticleGuide(slug: string): ArticleGuide | undefined {
  return GUIDES[slug];
}
