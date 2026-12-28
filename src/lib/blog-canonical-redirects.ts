/**
 * Duplicate / near-duplicate blog URLs 301 to one canonical URL per intent.
 * Production-access requirement clones go to the money landing.
 * 12-testers / 14-days clones go to the Search Console winner article.
 */
export const BLOG_CANONICAL_REDIRECTS: Record<string, string> = {
  // 12 testers / 14 days cluster → winning article
  'google-play-12-testers-14-days-production-access':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-12-testers-14-days-requirement-revised':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-12-testers-14-days-requirement-revised-8066':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-12-testers-14-days-requirement-revised-5602':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-s-12-testers-14-days-requirement-how-new-personal-accounts-unlock-production-access':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-s-12-testers-14-days-requirement-how-personal-accounts-qualify-for-production-access':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-s-12-testers-14-days-requirement-how-personal-developer-accounts-can-qualify-for-production-access':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-s-12-testers-14-days-requirement-what-new-personal-developer-accounts-must-do-before-production':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-s-12-testers-14-days-rule-how-new-personal-accounts-qualify-for-production-access':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-testing-requirements-12-testers-14-days-policy':
    '/blog/google-play-12-testers-14-days-requirement',

  // Closed-testing requirements cluster → mandatory-gate winner
  'google-play-closed-testing-requirements-new-personal-accounts':
    '/blog/google-play-closed-testing-requirements-the-mandatory-gate-before-production-for-new-personal-accounts',
  'google-play-closed-testing-requirements-new-personal-accounts-revised':
    '/blog/google-play-closed-testing-requirements-the-mandatory-gate-before-production-for-new-personal-accounts',
  'google-play-closed-testing-requirements-new-personal-accounts-revised-3380':
    '/blog/google-play-closed-testing-requirements-the-mandatory-gate-before-production-for-new-personal-accounts',
  'google-play-closed-testing-requirements-revised':
    '/blog/google-play-closed-testing-requirements-the-mandatory-gate-before-production-for-new-personal-accounts',

  // Closed-testing setup clone → closed-testing guide
  'google-play-closed-testing-a-complete-setup-guide-for-developers':
    '/blog/google-play-closed-testing',
  'google-play-closed-testing-the-complete-setup-and-compliance-guide-for-new-developer-accounts':
    '/blog/google-play-closed-testing',

  // Production-access requirement clones → money landing
  'google-play-production-access-requirements-12-tester-guide':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-12-testers-14-days':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-12-testers-14-days-revised':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-a-guide-for-new-personal-accounts':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-for-personal-accounts-the-12-testers-14-days-rule':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-mandatory-testing-policy-for-personal-accounts':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-mandatory-testing-workflow-for-personal-accounts':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-new-accounts':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-new-developer-accounts':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-accounts':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-accounts-revised':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-accounts-revised-1755':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-accounts-revised-5939':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-accounts-revised-7840':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-accounts-revised-8047':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-developer-guide':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-personal-developers':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-the-12-testers-14-days-policy':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-the-12-testers-and-14-day-rule':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-the-12-testers-and-14-days-rule':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-the-mandatory-12-tester-14-day-compliance-guide':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-the-mandatory-12-tester-14-day-compliance-guide-revised':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-the-mandatory-12-tester-workflow':
    '/google-play-production-access-12-testers',

  // Deleted slugs still seen in Search Console / GA4
  'google-play-production-access-requirements-12-testers-14-days-revised-7666':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-12-testers-14-days-revised-7973':
    '/google-play-production-access-12-testers',
  'google-play-production-access-requirements-12-testers-14-days-revised-8148':
    '/google-play-production-access-12-testers',
  'google-play-closed-testing-guide-revised': '/blog/google-play-closed-testing',
  'google-play-closed-testing-guide-revised-4831': '/blog/google-play-closed-testing',
  'google-play-testing-track': '/blog/google-play-closed-testing',
  'need-12-testers-google-play-fastest-solution':
    '/blog/need-12-testers-for-google-play-fastest-solution',
  'how-to-get-12-testers-for-google-play':
    '/blog/need-12-testers-for-google-play-fastest-solution',
  'android-service-testing-servicetestrule-revised':
    '/blog/android-service-testing-servicetestrule',
  'google-play-beta-testing-recruitment-device-coverage':
    '/blog/google-play-beta-testing-structured-tester-recruitment-device-coverage',

  // Merged on 27 December 2026 with the owner's approval. The CMS still holds the original text.
  // 12 testers rule
  'google-play-12-testers-policy':
    '/google-play-12-testers',
  'google-play-12-testers-explained-for-indie-developers':
    '/google-play-12-testers',
  'mandatory-compliance-guide-google-play-personal-account-testing-requirements':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-personal-account-testing-requirements-12-testers-14-days':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-personal-account-testing-requirements-compliance':
    '/blog/google-play-12-testers-14-days-requirement',
  '12-app-testers-google-play-closed-testing-requirement':
    '/blog/google-play-12-testers-14-days-requirement',
  'google-play-closed-testing-requirement-personal-accounts':
    '/blog/google-play-12-testers-14-days-requirement',
  // Closed testing setup and tracks
  'closed-testing-vs-internal-testing-google-play-console':
    '/blog/closed-testing-vs-internal-testing-google-play-console-revised',
  'google-play-closed-testing-how-to-set-up-a-closed-test-and-meet-production-access-requirements':
    '/blog/google-play-closed-testing',
  'google-play-closed-testing-the-complete-guide-to-requirements-setup-and-earning-production-access':
    '/blog/google-play-closed-testing',
  'google-play-closed-testing-guide':
    '/blog/google-play-closed-testing',
  'google-play-console-testing-requirements-guide':
    '/blog/google-play-testing-requirements-workflow-guide',
  'google-play-testing-requirements-best-practices':
    '/blog/google-play-closed-testing-requirements-new-developers',
  // How to write a Play Store review
  'google-play-review-policy-compliance-guide':
    '/blog/google-play-review-policies-developer-guide',
  'android-to-review-technical-guide':
    '/blog/google-play-review-policies-developer-guide',
  'android-to-review-guide-google-play-ecosystem':
    '/blog/google-play-review-policies-developer-guide',
  'official-google-play-policy-guide-how-to-review-android-apps':
    '/blog/google-play-review-policies-developer-guide',
  'how-to-review-android-app-technical-guide':
    '/blog/google-play-review-policies-developer-guide',
  // Other duplicates
  'testing-android-services-with-servicetestrule-a-complete-guide':
    '/blog/android-service-testing-servicetestrule',
  'localization-testing-guide-for-android-apps':
    '/blog/multi-language-app-testing',

  // Merged on 28 December 2026 with the owner's approval. Kept sections: article-merged.ts
  'google-play-closed-testing-guide-how-to-get-12-testers-for-14-days':
    '/blog/google-play-closed-testing',
  'google-play-store-submission-guide':
    '/blog/publish-app-google-play',
  'how-many-testers-do-you-need-for-google-play':
    '/blog/need-12-testers-for-google-play-fastest-solution',
  'best-way-to-find-android-beta-testers-in-2026':
    '/blog/how-to-find-beta-testers-for-android-apps',
  'google-play-testing-service-vs-diy':
    '/blog/paid-testers-vs-free-testers',
  'professional-testing-services-vs-community-testing':
    '/blog/paid-testers-vs-free-testers',
  'fast-testers-vs-manual-tester-recruitment-cost-analysis':
    '/blog/how-much-does-google-play-closed-testing-cost',
  'is-buying-google-play-testers-worth-it':
    '/blog/how-much-does-google-play-closed-testing-cost',
  'real-testers-vs-fake-testers':
    '/blog/buy-google-play-testers-is-it-safe',
  'how-long-does-google-play-closed-testing-take':
    '/blog/fastest-way-to-get-google-play-production-access',
  'google-play-testing-for-startups-on-a-deadline':
    '/blog/startup-guide-launch-android-app-on-play-store-fast',
  'when-can-you-request-google-play-production-access':
    '/blog/what-happens-after-14-days-of-closed-testing',
  'why-google-rejected-my-production-access-request':
    '/blog/google-play-production-access-rejection-reasons',
  'google-play-closed-testing-dashboard-metrics-explained':
    '/blog/how-to-monitor-closed-testing-progress-in-play-console',
  'google-play-closed-testing-opt-in-link-setup':
    '/blog/how-to-create-a-closed-testing-track-in-play-console',
  'preparing-your-app-before-publishing':
    '/blog/android-app-release-checklist',
  'first-app-on-google-play-complete-checklist':
    '/blog/android-app-release-checklist',
  'multi-language-apps-and-google-play-closed-testing':
    '/blog/multi-language-app-testing',
  'coppa-and-kids-apps-on-google-play-store':
    '/blog/kids-apps-and-google-play-families-policy-testing',
  'unity-games-and-google-play-14-day-testing-rule':
    '/blog/testing-android-games-for-google-play-production',
};

export const BLOG_CANONICAL_REDIRECT_SLUGS = new Set(
  Object.keys(BLOG_CANONICAL_REDIRECTS)
);

export function getBlogCanonicalRedirect(slug: string): string | undefined {
  return BLOG_CANONICAL_REDIRECTS[slug];
}

export function blogCanonicalNextRedirects() {
  return Object.entries(BLOG_CANONICAL_REDIRECTS).map(([slug, destination]) => ({
    source: `/blog/${slug}`,
    destination,
    permanent: true as const,
  }));
}
