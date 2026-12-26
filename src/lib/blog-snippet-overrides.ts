/**
 * Title/description overrides for blogs that already have Search Console
 * impressions but weak CTR. Applied to metadata only — do not rewrite bodies.
 */
export interface BlogSnippetOverride {
  title: string;
  description: string;
}

export const BLOG_SNIPPET_OVERRIDES: Record<string, BlogSnippetOverride> = {
  'google-play-closed-testing-requirements-2026': {
    title: 'Google Play Closed Testing Requirements: 12 Testers for 14 Days',
    description:
      'Personal Play accounts after 13 Nov 2023 need 12 testers for 14 consecutive days. See what counts toward production access — and what does not.',
  },
  'internal-testing-vs-production-release': {
    title: 'Internal Testing Does Not Unlock Google Play Production Access',
    description:
      'Google Play internal testing is for early QA. It does not meet the 12 testers / 14-day closed-testing rule. Use closed testing to apply for production.',
  },
  'google-play-approval-time': {
    title: 'Google Play Approval Time: How Long Review Takes After Closed Testing',
    description:
      'Play review timing after you apply for production. Personal accounts still need 12 testers for 14 consecutive days of closed testing first.',
  },
  'how-to-create-an-internal-testing-track': {
    title: 'How to Create a Google Play Internal Testing Track (It Does Not Count for Production)',
    description:
      'Set up Play Console internal testing for QA. Internal testers do not satisfy closed testing or production access. See the 12 testers / 14 days rule.',
  },
  'where-to-find-real-android-app-testers': {
    title: 'Where to Find Real Android App Testers for Google Play Closed Testing',
    description:
      'Need real testers for Google Play closed testing? Compare DIY, groups, and a $15 service that assigns 15 testers for 16 days.',
  },
  'google-play-personal-account-vs-organization-account': {
    title: 'Google Play Personal vs Organization Account: Who Needs 12 Testers',
    description:
      'Personal developer accounts created after 13 Nov 2023 usually need 12 testers for 14 days of closed testing. Organization accounts follow different rules.',
  },
  'google-play-closed-testing': {
    title: 'Google Play Closed Testing: 12 Testers, 14 Days',
    description:
      'Set up a Google Play closed test with 12 testers for 14 consecutive days, then apply for production. Fast Testers assigns 15 testers for 16 days for $15.',
  },
  'google-play-closed-testing-requirements-the-mandatory-gate-before-production-for-new-personal-accounts':
    {
      title: 'Closed Testing Gate: 12 Testers for 14 Days',
      description:
        'New personal Play accounts need 12 testers opted in for 14 consecutive days before production access. See the exact closed-testing criteria.',
    },
  'google-play-12-testers-14-days-requirement': {
    title: 'Google Play 12 Testers for 14 Days: What Counts',
    description:
      'New personal Play accounts must keep 12 testers opted in for 14 consecutive days. See what counts, what fails, and how to finish without delays.',
  },
  'google-play-review-process-explained': {
    title: 'Google Play App Review Process Explained (2026)',
    description:
      'What Google Play reviewers check on Android apps, how long review takes, and common flags. This is app review, not Play Store user ratings.',
  },
  'closed-testing-vs-internal-testing-google-play-console-revised': {
    title: 'Closed vs Internal Testing on Google Play',
    description:
      'Internal testing does not count toward production. Closed testing with 12 testers for 14 days is the track personal accounts need.',
  },
  'app-rejected-google-play': {
    title: 'App Rejected by Google Play? How to Fix It',
    description:
      'Common Google Play rejection reasons and the closed-testing fixes that help you reapply. Google decides approval after you meet 12 testers / 14 days.',
  },
  'google-groups-not-working': {
    title: 'Google Groups Not Working for Closed Testing?',
    description:
      'If Google Groups testers cannot join your Play closed test, check the opt-in link, track, and 12 testers / 14 days requirement.',
  },
  'need-12-testers-for-google-play-fastest-solution': {
    title: 'Need 12 Testers for Google Play? Fastest Path',
    description:
      'Google requires 12 testers for 14 days. Fast Testers assigns 15 real testers for 16 days for $15 so you can apply for production access.',
  },
  'publish-app-google-play': {
    title: 'How to Publish an App on Google Play (2026)',
    description:
      'Publish an Android app on Google Play: account setup, closed testing with 12 testers for 14 days, then production access. Google decides approval.',
  },
  'closed-testing-vs-firebase-app-distribution': {
    title: 'Closed Testing vs Firebase App Distribution',
    description:
      'Firebase App Distribution does not replace Google Play closed testing. Personal accounts still need 12 testers for 14 consecutive days.',
  },
  'google-play-12-testers-policy': {
    title: 'Google Play 12 Testers Policy: The 14-Day Rule',
    description:
      'The Google Play 12 testers policy for new personal accounts: 14 consecutive days of closed testing before you can request production access.',
  },
  'google-play-12-testers-explained-for-indie-developers': {
    title: 'Google Play 12 Testers Explained for Indie Devs',
    description:
      'Indie guide to Google Play’s 12 testers / 14 days closed-testing rule, what counts as a tester, and a $15 path with 15 testers for 16 days.',
  },
};

export function applyBlogSnippetOverride(
  slug: string,
  fallbackTitle: string,
  fallbackDescription: string
): { title: string; description: string } {
  const override = BLOG_SNIPPET_OVERRIDES[slug];
  if (!override) {
    return {
      title: fallbackTitle,
      description: fallbackDescription.slice(0, 160),
    };
  }
  return {
    title: override.title,
    description: override.description.slice(0, 160),
  };
}

export function isInternalTestingArticle(slug: string): boolean {
  return slug.includes('internal-testing') || slug.includes('internal-test-track');
}

/** Supporting vs-groups posts that should point up to the /compare hub. */
const VS_GROUPS_COMPARE_SLUGS = new Set([
  'fast-testers-vs-facebook-groups',
  'fast-testers-vs-telegram-communities',
  'fast-testers-vs-reddit-testers',
  'google-groups-not-working',
  'how-to-use-google-groups-for-closed-testing',
]);

export function isVsGroupsCompareArticle(slug: string): boolean {
  return VS_GROUPS_COMPARE_SLUGS.has(slug);
}
