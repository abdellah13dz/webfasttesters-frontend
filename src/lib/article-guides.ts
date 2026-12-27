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

/** The video shown under an article, when one fits its topic. */
export function getArticleVideo(slug: string): SiteVideoKey | undefined {
  const topic = getArticleTopic(slug);
  if (topic === 'setup' || topic === 'requirement') return 'setup';
  if (topic === 'service' || topic === 'production') return 'walkthrough';
  return undefined;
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
  'google-play-closed-testing-requirements-new-developers': {
    answer:
      'New personal developer accounts, created after November 13, 2023, must run a closed test before they can apply for production. You need at least 12 testers opted in for the last 14 days in a row. Organization accounts and older personal accounts are not covered by this rule.',
    diagram: 'consecutive-days',
    table: {
      caption: 'From new account to public release',
      head: ['Step', 'Where', 'What you need'],
      rows: [
        ['Finish app setup', 'Dashboard', 'Store listing, content rating, privacy policy, Data safety form'],
        ['Publish a closed release', 'Test and release > Testing > Closed testing', 'An app bundle, countries and testers'],
        ['Hold the test', 'Dashboard shows the count', '12 or more testers opted in for 14 days in a row'],
        ['Apply for production', 'Dashboard > Apply for production', 'Answers about your test, your app and your readiness'],
        ['Wait for Google', 'Email to the account owner', 'Usually 7 days or less'],
      ],
    },
    sources: [SOURCES.requirement, SOURCES.setup],
    checked: CHECKED,
  },
  'closed-testing-google-play-guide': {
    answer:
      'Closed testing lets people you choose install your app from Google Play before it is public. You add them by email list or Google Group, they accept an opt-in link, and their feedback does not affect your public rating.',
    consoleSteps: true,
    video: 'setup',
    table: {
      caption: 'Closed testing compared with the other tracks',
      head: ['Track', 'Who can join', 'Good for'],
      rows: [
        ['Internal testing', 'Up to 100 testers you list', 'Quick checks of a new build'],
        ['Closed testing', 'Testers you add by list or group', 'Wider feedback, and the test Google asks new personal accounts for'],
        ['Open testing', 'Anyone with the link', 'A public beta, once you have production access'],
      ],
    },
    points: [
      'An email list holds up to 2,000 addresses, and a track can use up to 50 lists.',
      'After the first release, the opt-in link can take several hours to work.',
    ],
    sources: [SOURCES.setup, SOURCES.requirement],
    checked: CHECKED,
  },
  'closed-testing-vs-internal-testing-google-play-console-revised': {
    answer:
      'Use internal testing for fast checks with up to 100 people. Use closed testing for wider feedback, and because it is the only test that counts toward production access on a new personal account.',
    table: {
      caption: 'Internal testing and closed testing side by side',
      head: ['', 'Internal testing', 'Closed testing'],
      rows: [
        ['Testers', 'Up to 100', 'Email lists of up to 2,000 people, or Google Groups'],
        ['When you can start', 'Before app setup is finished', 'After app setup is finished'],
        ['Counts toward production access', 'No', 'Yes, with 12 testers for 14 days in a row'],
        ['Paid apps', 'Free for testers', 'Testers must buy the app'],
        ['Affects your public rating', 'No', 'No'],
      ],
    },
    points: ['A tester who joined your internal test will not receive the closed version until they leave the internal test.'],
    sources: [SOURCES.setup, SOURCES.requirement],
    checked: CHECKED,
  },
  'internal-testing-vs-production-release': {
    answer:
      'Internal testing shares a build with up to 100 people you choose. A production release is public. You cannot use internal testing to unlock production on a new personal account: Google asks for a closed test first.',
    table: {
      caption: 'Internal testing and production',
      head: ['', 'Internal testing', 'Production'],
      rows: [
        ['Who can install', 'Up to 100 testers you list', 'Everyone in the countries you choose'],
        ['Public ratings', 'Feedback is private', 'Ratings are public'],
        ['Needed before it', 'Nothing, it is optional', 'App setup, and production access on new personal accounts'],
        ['Counts toward production access', 'No', 'Not applicable'],
      ],
    },
    sources: [SOURCES.setup, SOURCES.requirement],
    checked: CHECKED,
  },
  'closed-testing-vs-firebase-app-distribution': {
    answer:
      'Firebase App Distribution is good for sending builds to your own team. It does not count toward Google Play production access, because testers must opt in to a closed test on Google Play itself.',
    table: {
      caption: 'Which one to use',
      head: ['', 'Firebase App Distribution', 'Google Play closed testing'],
      rows: [
        ['Counts toward production access', 'No', 'Yes'],
        ['How testers install', 'From a Firebase invite', 'From Google Play, after opting in'],
        ['Best for', 'Frequent early builds', 'The final test before you apply for production'],
      ],
    },
    sources: [SOURCES.requirement, SOURCES.setup],
    checked: CHECKED,
  },
  'google-groups-not-working': {
    answer:
      'Most Google Group problems come from one of three things: the tester has not joined the group, they are using a different Google account in the Play Store, or the closed release is not live yet. Only members of the group can join your test.',
    table: {
      caption: 'Find the cause',
      head: ['What the tester sees', 'Likely cause', 'Fix'],
      rows: [
        ['“App not available” on the opt-in page', 'They are not a member of the group', 'Join the group, then open the link again'],
        ['It works on the web but not on the phone', 'The Play Store uses another Google account', 'Switch to the account that joined the group'],
        ['The link does nothing yet', 'The first release is still in review or just went live', 'Wait: a first release can take several hours'],
        ['They cannot join the group', 'The group only accepts invited members', 'Let people join, or add them yourself'],
        ['They still get an older version', 'They are also in your internal test', 'Leave the internal test first'],
      ],
    },
    sources: [SOURCES.setup],
    checked: CHECKED,
  },
  'how-to-use-google-groups-for-closed-testing': {
    answer:
      'Create a Google Group, let your testers join it, then enter the group’s email address on the Testers tab of your closed testing track. After that you manage testers in the group and do not need to edit Play Console again.',
    table: {
      caption: 'Google Group or email list?',
      head: ['', 'Google Group', 'Email list'],
      rows: [
        ['Size', 'No limit on members', 'Up to 2,000 addresses per list'],
        ['Who adds people', 'Testers can join themselves', 'You add each address'],
        ['Where you manage it', 'Google Groups', 'Play Console'],
        ['Watch out for', 'People must join the group first', 'Uploading a CSV replaces the list'],
      ],
    },
    points: ['Joining the group is not enough. Each tester must also open the opt-in link and accept.'],
    sources: [SOURCES.setup],
    checked: CHECKED,
  },
  'publish-app-google-play': {
    answer:
      'To publish, create the app in Play Console, finish the setup tasks, upload an app bundle and send the release for review. On a personal account created after November 13, 2023, you also have to run a closed test and get production access first.',
    diagram: 'application',
    points: [
      'Most reviews finish within seven days, and Google says some take longer.',
      'Leave at least a week between submitting and your launch date.',
    ],
    sources: [SOURCES.publish, SOURCES.requirement, SOURCES.prepare],
    checked: CHECKED,
  },
  'app-rejected-google-play': {
    answer:
      'Read the rejection email first: it names the policy and often shows where the problem is. Fix it in the app or the store listing, then send the changes for review again. If only an update was rejected, your live version stays available.',
    table: {
      caption: 'What each decision means',
      head: ['Decision', 'What happens to your app', 'What to do'],
      rows: [
        ['Update rejected', 'The previous version stays live', 'Fix the issue and resubmit'],
        ['App rejected', 'The app is not published', 'Fix the policy issue and resubmit'],
        ['Suspended', 'The app is removed from Google Play', 'Appeal, if you believe it was a mistake'],
        ['Production access not granted', 'You stay in testing', 'Keep testing, act on feedback and apply again'],
      ],
    },
    sources: [SOURCES.publish, SOURCES.prepare, SOURCES.requirement],
    checked: CHECKED,
  },
  'need-12-testers-for-google-play-fastest-solution': {
    answer:
      'The 14 days cannot be shortened, so the only thing you can speed up is finding testers. Ask people who will stay for two weeks, invite more than 12, and check that each one accepts the opt-in link.',
    diagram: 'rule-vs-service',
    table: {
      caption: 'Ways to find testers',
      head: ['Option', 'Cost', 'Main risk'],
      rows: [
        ['Friends and colleagues', 'Free', 'Some forget to opt in or leave early'],
        ['Tester exchange communities', 'Free, but you test other apps', 'People leave once you have tested theirs'],
        ['Fast Testers', '$15 per app, 15 testers for 16 days', 'Google still makes the final decision'],
      ],
    },
    sources: [SOURCES.requirement],
    checked: CHECKED,
  },
};

export function getArticleGuide(slug: string): ArticleGuide | undefined {
  return GUIDES[slug];
}
