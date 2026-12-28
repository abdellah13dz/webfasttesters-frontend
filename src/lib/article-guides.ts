import type { SiteVideoKey } from '@/lib/tutorial-video';

/**
 * Per-topic calls to action and the "at a glance" block shown above key articles.
 *
 * Every statement about Google's rules here was checked against the linked
 * support.google.com pages on 26 and 27 December 2026. Re-check them before editing.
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
  if (/servicetestrule/.test(slug)) return 'general'; // Android "services", not ours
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
    label: 'See our closed testing service',
    destination: '/google-play-testing-service',
  },
};

/** Someone who finished a service article has seen the details, so the last offer goes to signup. */
const SERVICE_END: ArticleCtaCopy = {
  title: '15 testers, 16 days, $15 per app',
  body: 'Create your account, share your closed testing link, and testers usually join within about an hour. Google decides production access.',
  label: 'Start closed testing',
  destination: 'signup',
};

export function getArticleCta(slug: string, atEnd = false): ArticleCtaCopy {
  const topic = getArticleTopic(slug);
  return atEnd && topic === 'service' ? SERVICE_END : CTA[topic];
}

export interface ArticleNextLink {
  label: string;
  href: string;
}

const NEXT: Record<ArticleTopic, ArticleNextLink[]> = {
  review: [
    { label: 'What Google asks before production access', href: '/google-play-production-access-questions' },
    { label: 'Fix a rejected app', href: '/blog/app-rejected-google-play' },
    { label: 'Get the closed test done first', href: '/google-play-production-access-12-testers' },
  ],
  requirement: [
    { label: 'Google Play closed testing service: 15 testers for $15', href: '/google-play-testing-service' },
    { label: 'How the 14 days are counted', href: '/google-play-14-day-testing' },
    { label: 'Does the rule apply to your account?', href: '/google-play-personal-developer-account' },
    { label: 'Who our Android testers are', href: '/android-app-testers' },
  ],
  setup: [
    { label: 'Google Play closed testing service: 15 testers for $15', href: '/google-play-testing-service' },
    { label: 'What Google asks after the test', href: '/google-play-production-access-questions' },
    { label: 'Set up your closed test, step by step', href: '/google-play-setup-guide' },
    { label: 'Internal, closed or open testing?', href: '/android-closed-testing' },
  ],
  production: [
    { label: 'Production access questions and notes template', href: '/google-play-production-access-questions' },
    { label: 'Google Play closed testing service: 15 testers for $15', href: '/google-play-testing-service' },
    { label: 'Apps that finished their test with us', href: '/tested-apps' },
  ],
  service: [
    { label: 'Compare the options side by side', href: '/compare' },
    { label: 'Read customer reviews', href: '/reviews' },
    { label: 'Hire 15 Android testers', href: '/android-app-testers' },
    { label: 'Apps that finished their test with us', href: '/tested-apps' },
  ],
  internal: [
    { label: 'The 12 testers rule', href: '/google-play-12-testers' },
    { label: 'Google Play closed testing service: 15 testers for $15', href: '/google-play-testing-service' },
    { label: 'Internal, closed or open testing?', href: '/android-closed-testing' },
  ],
  general: [
    { label: 'Does the 12 testers rule apply to you?', href: '/google-play-personal-developer-account' },
    { label: 'Google Play closed testing service: 15 testers for $15', href: '/google-play-testing-service' },
    { label: 'Set up your closed test, step by step', href: '/google-play-setup-guide' },
    { label: 'Who our Android testers are', href: '/android-app-testers' },
  ],
};

/** Pages on this site that answer the reader's likely next question. */
export function getArticleNextLinks(slug: string): ArticleNextLink[] {
  return NEXT[getArticleTopic(slug)].filter((link) => link.href !== `/blog/${slug}`);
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
  identity: { label: 'Verify your developer identity information', url: `${HELP}/10841920` },
  formFactors: { label: 'Manage form factor releases on dedicated tracks', url: `${HELP}/13295490` },
  wearPackaging: { label: 'Package and distribute Wear OS apps', url: 'https://developer.android.com/training/wearables/packaging' },
  countries: { label: 'Country and region targeting', url: `${HELP}/7550024` },
  userReviews: { label: 'Rate and review apps on Google Play', url: 'https://support.google.com/googleplay/answer/4346705' },
  bundle: { label: 'About Android App Bundles', url: 'https://developer.android.com/guide/app-bundle' },
  serviceTests: { label: 'Test your service', url: 'https://developer.android.com/training/testing/other-components/services' },
  pseudolocales: { label: 'Test your app with pseudolocales', url: 'https://developer.android.com/guide/topics/resources/pseudolocales' },
  prepare: { label: 'Control when app changes are reviewed and published', url: `${HELP}/9859654` },
  deadlines: { label: 'Developer Program Deadlines', url: 'https://support.google.com/googleplay/android-developer/table/12921780' },
  targetApi: { label: 'Target API level requirements', url: `${HELP}/11926878` },
  accountDeletion: { label: 'Account deletion requirements', url: `${HELP}/13327111` },
  savingState: { label: 'Save UI states', url: 'https://developer.android.com/topic/libraries/architecture/saving-states' },
  exactAlarms: { label: 'Exact alarms are denied by default', url: 'https://developer.android.com/about/versions/14/changes/schedule-exact-alarms' },
  doze: { label: 'Optimize for Doze and App Standby', url: 'https://developer.android.com/training/monitoring-device-state/doze-standby' },
  permissions: { label: 'Permissions and APIs that access sensitive information', url: `${HELP}/9888170` },
  functionality: { label: 'Functionality and user experience policy', url: `${HELP}/9898783` },
  audience: { label: 'Manage target audience and app content settings', url: `${HELP}/9867159` },
  families: { label: 'Google Play Families policies', url: `${HELP}/9893335` },
} satisfies Record<string, ArticleSource>;

const CHECKED = '2026-12-26';

const GUIDES: Record<string, ArticleGuide> = {
  'google-play-policy-changes-developers-should-watch': {
    answer:
      'The next Google Play deadline is January 27, 2027. It changes the rules for contacts, location, call log access, foreground services and discounted subscriptions. Memory and code size limits follow on February 15. New phone apps and updates must already target Android 16.',
    sources: [SOURCES.deadlines, SOURCES.targetApi, SOURCES.accountDeletion, SOURCES.requirement],
    checked: '2026-12-28',
  },
  'productivity-apps-meeting-google-play-testing-rules': {
    answer:
      'Test four things first: text that is not saved yet, reminders on a sleeping phone, export and restore, and use with a keyboard on a large screen. On a new personal account, Google also asks for 12 testers opted in for 14 days in a row.',
    sources: [SOURCES.savingState, SOURCES.exactAlarms, SOURCES.doze, SOURCES.requirement],
    checked: '2026-12-28',
  },
  'testing-utility-apps-play-store-compliance-tips': {
    answer:
      'Keep a utility app to the permissions its main feature needs, declare the sensitive ones in Play Console, and promise only what the app really does. Then test it with permissions refused, damaged files, full storage and no internet.',
    sources: [SOURCES.permissions, SOURCES.functionality, SOURCES.deadlines, SOURCES.requirement],
    checked: '2026-12-28',
  },
  'education-apps-and-google-play-compliance-testing': {
    answer:
      'Choose the real age of your learners first, because including children brings in Google’s Families policy. Then check the lessons with someone who knows the subject, collect as little student data as possible, and test shared school devices.',
    sources: [SOURCES.audience, SOURCES.families, SOURCES.deadlines, SOURCES.requirement],
    checked: '2026-12-28',
  },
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
        ['The app is not available in their country', 'The country of their Google Play account is not on the track', 'Add it under Countries / regions'],
      ],
    },
    points: [
      'Google uses the country where a tester’s Play account is registered, not where they are now.',
      'If your app is paid, closed testers have to buy it. Internal testers install it for free.',
      'Price changes apply to every track, so a new price for the test also changes production.',
      'Testers cannot leave public reviews for a test version. Give them an email or form for feedback.',
    ],
    sources: [SOURCES.setup, SOURCES.countries, SOURCES.requirement],
    checked: '2026-12-27',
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
  'google-play-review-policies-developer-guide': {
    answer:
      'This guide is about reviews that users write on Google Play. You can review an app if you downloaded it and are signed in to the same Google Account. You cannot review it from a work or school account, or while any account on your device is in its beta program.',
    table: {
      caption: 'Why you cannot write a review',
      head: ['Problem', 'Cause', 'Fix'],
      rows: [
        ['There is no review option', 'You have not downloaded the app with this account', 'Install it, or switch to the account you used'],
        ['You use a work or school account', 'Google does not accept reviews from enterprise accounts', 'Use a personal Google Account'],
        ['You are a beta tester of the app', 'Beta testers cannot leave public reviews', 'Leave the beta program, then write your review'],
        ['You want to change your review', 'Reviews can be edited or deleted', 'Open the app’s page and scroll to the reviews section'],
      ],
    },
    points: [
      'Reviews are public and linked to your Google Account.',
      'Books are reviewed in the Google Play Books app.',
      'Closed testers send private feedback, so a closed test does not change your public rating.',
    ],
    sources: [SOURCES.userReviews, SOURCES.setup],
    checked: '2026-12-27',
  },
  'google-play-testing-requirements-workflow-guide': {
    answer:
      'Upload an Android App Bundle, check it with an internal test if you like, then run a closed test. New personal accounts need at least 12 testers opted in for 14 days in a row before they can apply for production.',
    table: {
      caption: 'What each stage needs',
      head: ['Stage', 'What you need', 'Who can install'],
      rows: [
        ['Internal testing (optional)', 'An app bundle', 'Up to 100 testers you list'],
        ['Closed testing', 'App setup finished, countries and testers added', 'Testers on your list or in your Google Group'],
        ['Production access', '12 testers opted in for 14 days in a row, then an application', 'Not applicable'],
        ['Production', 'Google’s approval', 'Everyone in the countries you choose'],
      ],
    },
    points: [
      'New apps have had to use the App Bundle format since August 2021. TV apps have had to since June 2023.',
      'Google Play builds a smaller download for each device from your bundle.',
    ],
    sources: [SOURCES.requirement, SOURCES.setup, SOURCES.bundle],
    checked: '2026-12-27',
  },
  'android-service-testing-servicetestrule': {
    answer:
      'ServiceTestRule is a JUnit 4 rule that starts your service before each test and shuts it down afterwards. Use it in an instrumented test on a device or emulator. It does not support IntentService: move that logic into its own class and unit test the class.',
    table: {
      caption: 'When a service test fails',
      head: ['What you see', 'Likely cause', 'Fix'],
      rows: [
        ['ServiceTestRule cannot be resolved', 'AndroidX Test is not set up', 'Add the AndroidX Test dependencies for instrumented tests'],
        ['The test never runs', 'It is in the local unit test folder', 'Move it to the androidTest source set'],
        ['Even an empty test fails', 'Setup or device connection problem', 'Fix that first, then return to your service test'],
        ['You are testing an IntentService', 'The rule does not support it', 'Test its logic in a separate class'],
      ],
    },
    sources: [SOURCES.serviceTests],
    checked: '2026-12-27',
  },
  'multi-language-app-testing': {
    answer:
      'Check five things in every language: complete translations, text that fits, local date and number formats, right-to-left layout, and images or examples that suit the market. Start with Android’s pseudolocales, then ask native speakers to use the app itself.',
    table: {
      caption: 'What to test in each language',
      head: ['Check', 'What goes wrong', 'How to find it'],
      rows: [
        ['Missing translations', 'Text written in code stays in English', 'Use the English (XA) pseudolocale and look for normal text'],
        ['Text length', 'Longer words are cut off in buttons and tabs', 'English (XA) also makes text longer'],
        ['Right-to-left layout', 'Arrows and alignment do not flip', 'Use the AR (XB) pseudolocale, then real Arabic text'],
        ['Dates and numbers', '03/04 means March 4 in the US and 3 April in many other countries', 'Change the device language and region'],
        ['Meaning', 'A correct translation is wrong for that button', 'Ask a native speaker to use the app, not a spreadsheet'],
      ],
    },
    points: ['Closed testing checks that your app works for testers. It is not a translation review, so ask for one separately.'],
    sources: [SOURCES.pseudolocales],
    checked: '2026-12-27',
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
  'google-play-closed-testing-service': {
    answer:
      'A closed testing service supplies real people who opt in to your closed test and stay for the 14 days Google requires. Fast Testers assigns 15 testers for 16 days for $15 per app. You keep control of Play Console, and Google decides on production access.',
    diagram: 'rule-vs-service',
    table: {
      caption: 'What to check before paying any service',
      head: ['Ask', 'Good sign', 'Warning sign'],
      rows: [
        ['Who are the testers?', 'Real people on real Android devices', 'Bots, emulators or bulk installs'],
        ['How many, and for how long?', 'More than 12 testers for more than 14 days', 'Exactly 12, with no room for a dropout'],
        ['How do they join?', 'Through your own closed testing opt-in link', 'They ask for your Google password'],
        ['What do they promise?', 'Testers and a testing period', 'Guaranteed approval by Google'],
        ['What do you receive?', 'Progress you can follow and reports', 'Nothing you can check'],
      ],
    },
    sources: [SOURCES.requirement, SOURCES.setup],
    checked: '2026-12-27',
  },
  'how-much-does-google-play-closed-testing-cost': {
    answer:
      'Google charges nothing for closed testing beyond your developer account. The cost is finding 12 people who stay for 14 days: free if you recruit them yourself, or $15 per app with Fast Testers, paid once, for 15 testers over 16 days.',
    table: {
      caption: 'What each option costs you',
      head: ['Option', 'Money', 'Your time'],
      rows: [
        ['Friends and colleagues', 'Free', 'Inviting, helping them join, and reminding them for two weeks'],
        ['Tester exchange groups', 'Free', 'Testing other people’s apps in return, and replacing people who leave'],
        ['Fast Testers', '$15 per app, no subscription', 'Set up the track and share your opt-in link'],
      ],
    },
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'paid-testers-vs-free-testers': {
    answer:
      'Recruit testers yourself if you already know 12 or more people who will stay opted in for 14 days in a row. Use a service if you do not, or if starting again after a dropout would cost you more than $15 of your time.',
    diagram: 'rule-vs-service',
    table: {
      caption: 'Doing it yourself or using Fast Testers',
      head: ['', 'Do it yourself', 'Fast Testers'],
      rows: [
        ['Price', 'Free', '$15 per app, paid once'],
        ['Testers', 'As many as you can find', '15'],
        ['Time to find them', 'Depends on your network', 'Usually about an hour after a working link'],
        ['If someone leaves', 'You find a replacement', 'You start three above Google’s minimum'],
        ['Records for your application', 'You keep your own notes', 'Downloadable reports'],
        ['Final decision', 'Google', 'Google'],
      ],
    },
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'buy-google-play-testers-is-it-safe': {
    answer:
      'Google lets you choose your own closed testers and does not say they must be people you know. The risk is in what you buy: real people who opt in and use your app are what closed testing is for, while bots, fake accounts, paid ratings and paid reviews can put your account at risk.',
    points: [
      'Never share your Google password. Testers only need your closed testing opt-in link.',
      'Avoid anyone who sells installs, ratings or reviews together with testers.',
      'Avoid anyone who guarantees production access. Only Google decides.',
    ],
    sources: [SOURCES.requirement, SOURCES.setup],
    checked: '2026-12-27',
  },
  'hire-android-app-testers': {
    answer:
      'First decide what you need. To meet Google’s closed testing rule you need 12 people opted in for 14 days, which costs $15 per app with Fast Testers. To find deep bugs you need a QA tester who follows a test plan, which is a different job.',
    table: {
      caption: 'Which kind of tester do you need?',
      head: ['Your goal', 'Who to hire', 'What you get'],
      rows: [
        ['Apply for production access', 'A closed testing service', 'Enough opted-in testers for the full period'],
        ['Find and document bugs', 'A freelance or in-house QA tester', 'Test cases and detailed bug reports'],
        ['Learn if people like the app', 'People from your target audience', 'Opinions and usage feedback'],
      ],
    },
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'where-to-find-real-android-app-testers': {
    answer:
      'Start with people you know, then your users or followers, then developer communities where you test each other’s apps. If you still do not have 12 people who will stay 14 days in a row, a testing service can supply them.',
    table: {
      caption: 'Where to look, and what to expect',
      head: ['Source', 'Cost', 'Best for', 'Watch out for'],
      rows: [
        ['Friends, family, colleagues', 'Free', 'Your first few testers', 'People who never accept the link'],
        ['Existing users or followers', 'Free', 'Useful feedback', 'You need an audience first'],
        ['Tester exchange communities', 'Free, you test in return', 'Reaching 12', 'People leaving before day 14'],
        ['Fast Testers', '$15 per app', '15 testers without recruiting', 'It is not a full QA service'],
      ],
    },
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'how-to-get-12-testers-without-friends-or-family': {
    answer:
      'You can use tester exchange communities, your own users or followers, or a paid service. Google does not require testers to be people you know. It requires at least 12 of them to stay opted in for 14 days in a row.',
    diagram: 'consecutive-days',
    points: [
      'Invite more than 12. If you have exactly 12 and one leaves, you no longer meet the rule.',
      'Tell people before they join that they must stay opted in for 14 days.',
      'Fast Testers assigns 15 testers for 16 days for $15 if you would rather not recruit.',
    ],
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'avoiding-tester-dropout-during-14-day-testing': {
    answer:
      'If a tester drops out, only that person’s days are lost. You are still fine while at least 12 others have been opted in for 14 days in a row. If you fall below 12, a replacement must complete a full 14 days of their own.',
    diagram: 'consecutive-days',
    table: {
      caption: 'A tester left. What now?',
      head: ['Your situation', 'Effect', 'What to do'],
      rows: [
        ['15 testers, 1 leaves', 'You still have 14', 'Nothing, keep the test running'],
        ['12 testers, 1 leaves', 'You are below the minimum', 'Add a new tester today; their 14 days start when they opt in'],
        ['A tester left and came back', 'Their count starts again', 'Wait until they reach 14 days in a row'],
        ['A tester stopped opening the app', 'Still opted in, but less engaged', 'Send a short task; Google also looks at engagement'],
      ],
    },
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'google-play-says-not-enough-testers': {
    answer:
      'Play Console counts people who accepted the opt-in link, not people you invited. Check that number on your Dashboard, ask the missing testers to open the link with the Google account you added, and invite a few more than 12.',
    table: {
      caption: 'Why your count is lower than you expect',
      head: ['Cause', 'Fix'],
      rows: [
        ['Testers were invited but never opted in', 'Send them the opt-in link and ask them to accept it'],
        ['They used a different Google account', 'Add the account they use on their phone'],
        ['Google Group testers did not join the group', 'They must join the group before opting in'],
        ['They are on the internal testing track', 'Ask them to join the closed test; internal testing does not count'],
        ['Someone left the test', 'Add a replacement, who then needs 14 days in a row'],
      ],
    },
    sources: [SOURCES.requirement, SOURCES.setup],
    checked: '2026-12-27',
  },
  'what-happens-after-14-days-of-closed-testing': {
    answer:
      'Nothing is published automatically. Once 12 testers have been opted in for 14 days in a row, open your app’s Dashboard, select Apply for production and answer Google’s questions. The review usually takes seven days or less. If you are approved, you create a production release.',
    diagram: 'application',
    points: [
      'Keep the closed test running until Google answers. Your 12 testers must still be opted in when you apply.',
      'Google asks about your testers, their feedback, your app and what you changed.',
      'If Google asks for more testing, the reason may be too few opted-in testers or too little engagement.',
      'After approval, create a release on the Production track and send it for review.',
    ],
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'google-play-production-access-rejection-reasons': {
    answer:
      'Google gives two main reasons for asking you to keep testing: fewer than 12 testers were opted in for the full 14 days, or testers did not engage with your app enough. Fix the cause, keep the closed test running, then apply again.',
    table: {
      caption: 'Before you apply again',
      head: ['Check', 'Why it matters'],
      rows: [
        ['At least 12 testers opted in for the last 14 days', 'This is the minimum you must meet when you apply'],
        ['Testers used the main features', 'The form asks whether they did'],
        ['You collected feedback', 'You must summarise it and say how you collected it'],
        ['You released a fix or improvement', 'The form asks what you changed because of the test'],
        ['Working login details are in Play Console', 'Google needs them if your app requires an account'],
      ],
    },
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'app-not-eligible-for-production-access': {
    answer:
      'Your personal account was probably created after November 13, 2023, and the closed testing requirement is not met yet. You need at least 12 testers opted in to a closed test for 14 days in a row. Internal testing does not count.',
    diagram: 'application',
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'fastest-way-to-get-google-play-production-access': {
    answer:
      'Plan for about three weeks after your closed test is approved: 14 days of testing that nobody can shorten, then a Google review that usually takes seven days or less. You save time by having testers ready on day one and never dropping below 12.',
    table: {
      caption: 'Where the time goes',
      head: ['Stage', 'Typical time', 'How to avoid delay'],
      rows: [
        ['Google reviews your closed release', 'Usually up to 7 days', 'Finish app setup and send it early'],
        ['The opt-in link becomes active', 'Up to several hours', 'Have testers ready to join'],
        ['Closed test', '14 days in a row', 'Start with more than 12 testers'],
        ['Google reviews your application', 'Usually 7 days or less', 'Keep notes so your answers are specific'],
      ],
    },
    sources: [SOURCES.requirement, SOURCES.publish, SOURCES.setup],
    checked: '2026-12-27',
  },
  'how-to-pass-google-play-closed-testing-on-the-first-try': {
    answer:
      'Use the closed testing track, start with more than 12 testers, keep them opted in for 14 days in a row, act on their feedback, and write specific answers when you apply. Google decides, so no method can guarantee the result.',
    diagram: 'consecutive-days',
    points: [
      'Give testers a short list of features to try, because Google asks whether they used them.',
      'Write down feedback and fixes as they happen. You will need both in the application.',
      'Run a pre-launch report and fix crashes before you apply.',
    ],
    sources: [SOURCES.requirement],
    checked: '2026-12-27',
  },
  'closed-testing-track-not-showing': {
    answer:
      'In Play Console, open your app, then Test and release > Testing > Closed testing. If you cannot use it, your app setup is usually unfinished or your account lacks permission for that app. Internal testing works before setup is complete; closed testing does not.',
    video: 'setup',
    table: {
      caption: 'Find the cause',
      head: ['What you see', 'Likely cause', 'Fix'],
      rows: [
        ['Closed testing is locked', 'App setup is not finished', 'Complete the setup tasks on the Dashboard'],
        ['Only some menus are visible', 'Your user has limited permissions', 'Ask the account owner for release permissions'],
        ['The track exists but there is no opt-in link', 'The release is a draft or in review', 'Send it for review and wait'],
        ['Testers cannot find the app in search', 'Closed tests are not searchable', 'Share the opt-in link instead'],
      ],
    },
    sources: [SOURCES.setup, SOURCES.requirement],
    checked: '2026-12-27',
  },
  'wear-os-companion-apps-and-play-store-testing': {
    answer:
      'Wear OS apps are uploaded separately from your phone app, on a dedicated Wear OS track, and must go through closed testing before they reach the Play Store. If a phone app already exists, the watch app must use the same package name with its own version code.',
    table: {
      caption: 'Wear OS setup checklist',
      head: ['Item', 'What Google asks for'],
      rows: [
        ['Form factor', 'Add Wear OS under Test and release > Advanced settings > Form factors'],
        ['Package name', 'The same as your phone app, if you have one'],
        ['Version code', 'Different from every phone version code'],
        ['Manifest', 'Declare the watch hardware feature, and whether the app is standalone'],
        ['Store listing', 'Mention Wear OS and add at least one watch screenshot'],
        ['Review', 'Opt in to Wear OS and accept its review policy'],
      ],
    },
    points: [
      'Common reasons for rejection are a layout that breaks on round screens, no watch screenshot, and a listing that does not mention Wear OS.',
      'Test on a real watch as well as the emulator.',
      'Fast Testers uses Android phones and tablets. We can test the phone app, but not a watch-only app.',
    ],
    sources: [SOURCES.wearPackaging, SOURCES.formFactors],
    checked: '2026-12-27',
  },
  'google-play-developer-identity-verification-2026': {
    answer:
      'Google checks your legal name, address and contact details before you can publish. Personal accounts may need a government ID and must confirm access to a real Android phone. Organizations also need a D-U-N-S number, an official organization document and a verified website.',
    table: {
      caption: 'What each account type must verify',
      head: ['Requirement', 'Personal', 'Organization'],
      rows: [
        ['Legal name and address', 'Yes', 'Yes'],
        ['Government ID', 'If your payments profile is not verified', 'Yes'],
        ['D-U-N-S number', 'No', 'Yes, except known government bodies'],
        ['Organization document', 'No', 'Yes'],
        ['Website', 'Optional', 'Yes, for new accounts'],
        ['Real Android device check', 'Yes, for new accounts', 'Not listed'],
        ['Contact email and phone', 'Yes', 'Yes'],
      ],
    },
    points: [
      'Your documents must match your payments profile exactly.',
      'If Google cannot verify you, your developer profile and apps can be removed until you finish.',
      'Verification is separate from the 12 testers rule. New personal accounts need both.',
    ],
    sources: [SOURCES.identity, SOURCES.requirement],
    checked: '2026-12-27',
  },
};

export function getArticleGuide(slug: string): ArticleGuide | undefined {
  return GUIDES[slug];
}
