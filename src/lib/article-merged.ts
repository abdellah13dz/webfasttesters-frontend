/**
 * Sections kept from articles merged on 28 December 2026 with the owner's approval.
 * Each one is a checked, shortened version of the useful part of a merged article, and is shown
 * in the article it now redirects to. The CMS holds the original text of both.
 */

export const MERGED_DATE = '2026-12-28T12:00:00.000Z';

const HELP = 'https://support.google.com/googleplay/android-developer/answer';

const MERGED_SECTIONS: Record<string, string> = {
  'publish-app-google-play': `
<h2>Your first submission compared with later updates</h2>
<p>The first submission is the longest one. You verify your account, write the store listing, complete every declaration and, on a new personal account, finish the closed test before you can apply for production.</p>
<p>Later updates go through Google’s normal review. You do not repeat the 14-day closed test for each update once the app has production access. Your listing and forms carry forward, but update them whenever the app’s data use or features change.</p>`,

  'need-12-testers-for-google-play-fastest-solution': `
<h2>How many testers should you start with?</h2>
<p>Twelve is the minimum, so starting with exactly 12 leaves no room for anyone to leave. Work out how many people you can lose:</p>
<div class="table-wrap"><table>
<thead><tr><th>Testers opted in on day 1</th><th>How many can leave</th></tr></thead>
<tbody>
<tr><td>12</td><td>None</td></tr>
<tr><td>15</td><td>3</td></tr>
<tr><td>18</td><td>6</td></tr>
</tbody></table></div>
<p>A replacement does not inherit the days of the person who left. They need their own 14 days in a row, so extra testers help most when they join at the start. If you count on <a href="/blog/do-friends-count-as-google-play-testers">friends and family</a>, invite more people than you think you need.</p>`,

  'how-to-find-beta-testers-for-android-apps': `
<h2>How to spot fake tester offers</h2>
<p>Some sellers offer dozens of “testers” or “installs” for a very low price. Ask these questions before you pay:</p>
<ul>
<li>Are the testers real people using their own Google accounts and Android devices?</li>
<li>Do they join through your opt-in link and install from Google Play?</li>
<li>What happens if someone leaves before day 14?</li>
<li>Does the seller promise that Google will approve your app? Nobody except Google can promise that.</li>
</ul>
<p>Walk away if the seller cannot explain where the testers come from, or sells ratings and reviews. Read <a href="/blog/buy-google-play-testers-is-it-safe">how to buy testers safely</a> for the full checks.</p>`,

  'paid-testers-vs-free-testers': `
<h2>The main risk of each option</h2>
<div class="table-wrap"><table>
<thead><tr><th>Option</th><th>Main risk</th><th>How to reduce it</th></tr></thead>
<tbody>
<tr><td>Friends, communities and test swaps</td><td>People leave, or join and never open the app</td><td>Invite more than 12 people and check the count every day</td></tr>
<tr><td>A paid service</td><td>The provider uses fake accounts or installs</td><td>Ask who the testers are and avoid anyone who promises Google’s approval</td></tr>
</tbody></table></div>`,

  'how-much-does-google-play-closed-testing-cost': `
<h2>Work out what your own time costs</h2>
<p>Recruiting testers yourself is free in money, not in time. Use your own numbers:</p>
<p><strong>Hours spent finding, helping and reminding testers × what one hour of your time is worth = your real cost.</strong></p>
<p>For example, three hours at $20 an hour is $60. Compare that figure with the price of a service. FastTesters costs $15 per app, paid once.</p>
<h2>Is paying for testers worth it?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Your situation</th><th>What usually fits</th></tr></thead>
<tbody>
<tr><td>You have a launch date to keep</td><td>A service, or a mix of both</td></tr>
<tr><td>You have a day job and little free time</td><td>A service</td></tr>
<tr><td>Testers from a swap group left before day 14</td><td>A service, with spare testers from the start</td></tr>
<tr><td>It is a hobby app and you have plenty of time</td><td>Recruit testers yourself</td></tr>
<tr><td>You already have active users or followers</td><td>Ask them first</td></tr>
</tbody></table></div>`,

  'buy-google-play-testers-is-it-safe': `
<h2>What a fake test costs you after launch</h2>
<p>A fake test teaches you nothing about your app. The crash on a common phone, the confusing sign-up or the payment that fails reaches your first real users instead, and they can leave public reviews.</p>
<p>In a real closed test, people find those problems while feedback is still private. You fix them, and you have true details to give when Google asks about your test in the production access form.</p>`,

  'fastest-way-to-get-google-play-production-access': `
<h2>How long closed testing takes, stage by stage</h2>
<div class="table-wrap"><table>
<thead><tr><th>Stage</th><th>Time</th><th>What you control</th></tr></thead>
<tbody>
<tr><td>App setup and first closed release</td><td>Depends on you, plus Google’s review of the release</td><td>Have the listing, forms and app bundle ready</td></tr>
<tr><td>Finding 12 or more testers</td><td>Depends on your network</td><td>Line them up before the release is approved</td></tr>
<tr><td>Closed test</td><td>At least 14 days in a row</td><td>Start with spare testers so one person leaving does not delay you</td></tr>
<tr><td>Production access review</td><td>Usually 7 days or less, sometimes longer</td><td>Give complete, specific answers</td></tr>
</tbody></table></div>
<p>Two developers with the same app can finish weeks apart. The slower one usually looks for testers only after the build is ready, or starts with exactly 12 and loses one.</p>`,

  'startup-guide-launch-android-app-on-play-store-fast': `
<h2>Plan backward from your launch date</h2>
<p>If you have a demo, a campaign or an investor date, start from that day and count back:</p>
<ol>
<li>Leave at least a week for Google’s production access review. It can take longer.</li>
<li>Before that, count 14 days in a row for the closed test.</li>
<li>Before that, leave a few days for the closed release to be reviewed and for testers to join.</li>
</ol>
<p>The result is about four weeks before launch. Treat it as the last safe day to have a stable build and your testers ready. Polish, screenshots and marketing can continue while the test runs.</p>`,

  'what-happens-after-14-days-of-closed-testing': `
<h2>When can you apply? Check this first</h2>
<p>You can apply once at least 12 testers are opted in and have been for the last 14 days in a row. Before you select Apply for production, check that:</p>
<ul>
<li>the Dashboard shows the testing requirement as complete;</li>
<li>the current build has no known crash in its main features;</li>
<li>the icon, screenshots and description match the app;</li>
<li>the Data safety form and content rating are accurate;</li>
<li>you can describe how testers used the app, what they reported and what you changed.</li>
</ul>
<h2>Common timing mistakes</h2>
<div class="table-wrap"><table>
<thead><tr><th>Mistake</th><th>Result</th></tr></thead>
<tbody>
<tr><td>Trying to apply before day 14</td><td>The option is not available yet</td></tr>
<tr><td>Dropping below 12 opted-in testers</td><td>You wait until 12 people have 14 days in a row</td></tr>
<tr><td>Applying with an incomplete listing or wrong declarations</td><td>Policy problems can still stop your release</td></tr>
</tbody></table></div>`,

  'google-play-production-access-rejection-reasons': `
<h2>How long it takes to recover</h2>
<div class="table-wrap"><table>
<thead><tr><th>Reason</th><th>What sets the time</th></tr></thead>
<tbody>
<tr><td>Store listing or description</td><td>How quickly you correct it, plus a new review</td></tr>
<tr><td>Data safety or permissions</td><td>The time to correct the form or the app, plus a new review</td></tr>
<tr><td>A crash or broken feature</td><td>How hard the bug is to fix</td></tr>
<tr><td>Not enough testing</td><td>Usually the longest, because Google asks you to keep testing before you apply again</td></tr>
</tbody></table></div>
<h2>When to contact Google</h2>
<p>Read the email first, because it normally names the problem. Contact Play Console support if the message is unclear or you believe it is a mistake. Include your package name, the exact message, what you changed and one clear question.</p>`,

  'how-to-monitor-closed-testing-progress-in-play-console': `
<h2>Numbers that are easy to misread</h2>
<div class="table-wrap"><table>
<thead><tr><th>What you see</th><th>What it does not tell you</th></tr></thead>
<tbody>
<tr><td>15 testers opted in</td><td>Whether they installed the app or use it</td></tr>
<tr><td>Very few crashes</td><td>Whether enough people have used the app to find any</td></tr>
<tr><td>A clean pre-launch report</td><td>Whether real people understand the app. The report is automated</td></tr>
<tr><td>An invited list of 30 people</td><td>How many accepted the opt-in link</td></tr>
</tbody></table></div>
<p>Read the numbers together. A healthy test has a steady opted-in count, real installs and feedback you can act on.</p>`,

  'how-to-create-a-closed-testing-track-in-play-console': `
<h2>A message you can send with the opt-in link</h2>
<p>Most joining problems come from the wrong Google account or a skipped step. Send short instructions with the link:</p>
<ol>
<li>Sign in on your Android phone with the Google account I invited.</li>
<li>Open the opt-in link and accept the invitation to become a tester.</li>
<li>Use the Google Play link on that page to install the app.</li>
<li>If the app is not available yet, wait a few hours and try again.</li>
<li>Please stay in the test for at least 14 days, even if you stop using the app every day.</li>
</ol>
<p>If someone still cannot join, use the checks in <a href="/blog/testers-cant-join-closed-testing">testers can’t join closed testing</a>.</p>`,

  'android-app-release-checklist': `
<h2>Use the pre-launch report before people test</h2>
<p>When you upload a build to a testing track, Google Play can run it automatically on a set of devices and report crashes, performance, accessibility and security issues. Check the report for each important build and fix the crashes first. It is automated, so it does not replace testers or count toward the 12-tester requirement.</p>
<h2>First-launch mistakes to avoid</h2>
<ul>
<li>Starting the closed test last. It takes at least 14 days, so start it as soon as you have a stable build.</li>
<li>Leaving identity verification to the final week.</li>
<li>Registering only your upload key’s fingerprint for Google Sign-In. With Play App Signing, add the app signing key’s fingerprint too.</li>
<li>Leaving out data collected by third-party SDKs on the Data safety form.</li>
<li>Writing the store listing on launch day.</li>
</ul>`,

  'multi-language-app-testing': `
<h2>Ask native readers to check the meaning</h2>
<p>A translation can fit the screen and still be wrong. Ask someone who reads the language every day to mark text that sounds unnatural, is too formal, or means something else in that place. Short words such as “Open”, “Save” or “Free” are often mistranslated because the translator never saw the screen.</p>
<p>Give reviewers screenshots or the test build, not only a list of phrases. If you support Arabic, Hebrew or another right-to-left language, also follow the <a href="/blog/rtl-language-support-testing-for-android-apps">RTL testing guide</a>.</p>`,

  'kids-apps-and-google-play-families-policy-testing': `
<h2>COPPA and parental consent</h2>
<p>COPPA is a United States law about personal information collected online from children under 13. It generally requires verifiable parental consent before you collect that information. Google Play’s <a href="${HELP}/9893335">Families policy</a> applies as well when children are part of your target audience.</p>
<ul>
<li>Collect only what the app needs to work.</li>
<li>Check each ad and analytics SDK. Many are not suitable for apps aimed at children.</li>
<li>Look at what the app really sends during the test, because an SDK can collect data you did not expect.</li>
<li>Make the privacy policy and Data safety form match what you find.</li>
</ul>
<p>This is general information, not legal advice. Ask a lawyer if you are unsure whether COPPA applies to you.</p>`,

  'testing-android-games-for-google-play-production': `
<h2>Extra checks for Unity games</h2>
<p>A Unity game on a new personal account follows the same rule as any other app: 12 testers opted in for 14 days in a row. Check the release build before you invite anyone:</p>
<ul>
<li>Turn off Development Build.</li>
<li>Use the IL2CPP scripting backend and include ARM64. Google Play requires 64-bit support.</li>
<li>Build an Android App Bundle, and set up signing before the first upload.</li>
<li>Remove unused assets. For a large game, consider Play Asset Delivery.</li>
<li>Install the build on a mid-range phone and play long enough to load every downloaded asset.</li>
</ul>
<p>Unity explains each setting in its <a href="https://docs.unity3d.com/Manual/android.html">Android documentation</a>.</p>`,
};

const CLOSING =
  /^(?:frequently asked|.*\bFAQ$|conclusion$|bottom line$|quick answer$|key takeaways$|comparison: diy|topic cluster|continue learning$)/i;

export function hasMergedSection(slug: string): boolean {
  return slug in MERGED_SECTIONS;
}

/** Adds the kept sections after the main text, before the FAQ and closing sections. */
export function addMergedSections(html: string, slug: string): string {
  const extra = MERGED_SECTIONS[slug];
  if (!extra) return html;

  const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2\s*>/gi)];
  // Some articles open with "Quick answer" or "Key takeaways"; only the closing group counts.
  const text = (m: RegExpMatchArray) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  let at = html.length;
  for (let i = headings.length - 1; i >= 0 && CLOSING.test(text(headings[i])); i -= 1) at = headings[i].index!;
  return `${html.slice(0, at)}${extra.trim()}\n${html.slice(at)}`;
}
