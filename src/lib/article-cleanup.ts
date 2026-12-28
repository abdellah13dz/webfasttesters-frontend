/**
 * Editorial corrections applied to stored articles before they are shown.
 *
 * Most articles were once padded with the same 1,500–2,000 words. On 21 December 2026 Google
 * had left 72% of the padded articles out of its index, against 13% of the others. These rules
 * hide the padding and correct claims we cannot support. The CMS copy is never modified, so
 * removing a rule brings the text back. Pure string functions, covered by `npm run test:unit`.
 */

const SERVICE_TEXT =
  'Fast Testers provides 15 real testers for 16 days for a one-time <strong>$15 per app</strong>, with a dashboard to follow progress. Google alone decides on production access. <a href="/refund-policy">See when a refund applies</a>.';

const REPLACEMENTS: [string, string][] = [
  [
    'and includes a production access guarantee under its refund terms.',
    'for 16 days. Google alone decides on production access; <a href="/refund-policy">the refund policy</a> explains when you can get your money back.',
  ],
  ['<h2>How Fast Testers Guarantees Success</h2>', '<h2>How Fast Testers helps</h2>'],
  [
    'ensuring you comfortably pass the automated review system with a guaranteed production access path.',
    'which helps you find problems before you apply for production access.',
  ],
  [
    'undergoes a rigorous, telemetry-monitored testing process.',
    'completes a closed test with at least 12 testers for 14 days in a row.',
  ],
  [
    'Google evaluates developer compliance through automated device fingerprinting and user interaction logs.',
    'Google asks for at least 12 testers who stayed opted in for the last 14 days.',
  ],
  [
    'The platform monitors incoming telemetry data from your closed track against strict validation criteria.',
    'You can see your progress on the Play Console Dashboard.',
  ],
  ['99.9% Approved first try', 'Decided by Google'],
  ['Zero (backed by production access guarantee)', 'Lower tester dropout risk; Google still decides'],
  ['100% (SLA Guaranteed)', '15 testers assigned, 12 needed'],
  // Google lowered the minimum from 20 testers to 12.
  ['20 testers who have been opted-in for 14', '12 testers who have been opted in for 14'],
  ['20 testers who have explicitly opted in', '12 testers who have explicitly opted in'],
  ['20 testers for 14 consecutive days', '12 testers for 14 consecutive days'],
  ['12 to 12 testers', '12 testers'],
  ['20 testers who have actively opted in', '12 testers who have actively opted in'],
  ['20 testers actively opted into', '12 testers actively opted into'],
  ['20 testers enrolled actively', '12 testers enrolled actively'],
  ['Minimum 20 unique testers opt-in', 'Minimum 12 testers opted in'],
  ['Gather a minimum of 20 to 25 unique testers.', 'Gather 15 or more testers.'],
  ['20-tester minimum threshold', '12-tester minimum'],
  ['20 Testers / 14 Days', '12 Testers / 14 Days'],
  // A service can supply testers, not guarantee a result.
  ['Guaranteed 12+ with no recruiting', '15 testers with no recruiting'],
  ['using a service to guarantee the compliant core', 'using a service for the core group'],
  ['a professional service that guarantees the core of your requirement', 'a professional service that supplies the core group'],
  ['a professional service that guarantees vetted testers and managed retention removes the risk', 'a professional service with vetted testers and spare capacity lowers the risk'],
  ['a professional service for the guaranteed core', 'a professional service for the core group'],
  ['thanks to speed and retention guarantees', 'thanks to speed and spare testers'],
  ['a service to guarantee they hit and hold twelve testers', 'a service so they reach and hold twelve testers'],
  ['a service to guarantee a stable, buffered core', 'a service for a stable, buffered core'],
  ['from a service precisely because it de-risks the swap group\'s volatility, guaranteeing a stable base', 'from a service because it offsets the swap group\'s volatility and gives a stable base'],
  ['paying a modest fee to guarantee the tester side', 'paying a modest fee to cover the tester side'],
  ['Market presentation guarantees', 'Market presentation helps ensure'],
  ['Android Android', 'Android'],
  // First-app story: the owner confirmed Google approved it within 48 hours of the day 16 application.
  ['Case Study: First App Published in 16 Days with Fast Testers', 'Case Study: From Closed Test to Production Request in 16 Days'],
  ['The headline of this case study — a first app published in 16 days — makes', 'The headline of this case study, a production request in 16 days, makes'],
  ['Sixteen days is essentially the 14-day floor plus the review and rollout steps,', 'Sixteen days is the 14-day floor plus two days, with Google’s approval following within 48 hours,'],
  ['How was a first app launched in 16 days?', 'How did this app reach its production request in 16 days?'],
  ['moved from closed track initialization to live store distribution in exactly 16 days.', 'went from starting the closed test to applying for production on day 16. Google approved the app within 48 hours.'],
  ['is submitted with comprehensive testing metrics, resulting in immediate approval.', 'is submitted with details of the test. Google approves it within 48 hours.'],
  ['reaching the public around day 16.', 'reaching the public within 48 hours of applying on day 16.'],
  // Google: with any account on the device in an app's beta, that app cannot be reviewed until you leave the beta.
  ['you are permitted to leave a review if you choose to join a beta program', 'you can leave the beta program and then write your review'],
  ['You can leave a review for an app even if any account on your device is part of a beta program for that application, provided you wish to write a review.', 'No. If any account on your device is in the app’s beta program, you cannot review that app. You can leave the beta program first and then write your review.'],
  ['a service to guarantee the core count', 'a service for the core group'],
  ['using a service to guarantee they hit and hold the required twelve testers', 'using a service to reach and hold the required twelve testers'],
  ['while guaranteeing you reach a safe, buffered, diverse group', 'and gives you a buffered, more diverse group'],
  ['a service to guarantee your numbers', 'a service to top up your numbers'],
  ['a service to guarantee their numbers', 'a service to top up their numbers'],
  ['a service to guarantee the numbers', 'a service to top up the numbers'],
  ['a service to guarantee numbers', 'a service to top up numbers'],
  ['use a service to guarantee you hit and hold 12+', 'use a service to reach and hold 12+'],
  ['A small service buffer can still guarantee you hit 12 without much cost', 'A small service buffer can still help you reach 12 without much cost'],
  ['a paid service to guarantee the compliant core of 12+ testers', 'a paid service for a core of 12+ testers'],
  ['top up with paid ones to guarantee you stay above 12', 'top up with paid ones to stay above 12'],
  ['containing a minimum of <strong>15 active testers</strong>', 'with at least <strong>12 opted-in testers</strong>'],
  ['THE MANDATORY 20-TESTER RULE', 'THE 12-TESTER RULE'],
  ['your core 20-user testing', 'your core testing'],
  ['<strong>20 dedicated testers</strong>', '<strong>12 testers</strong>'],
  ['Recruiting and managing over 20 independent Android users', 'Recruiting and managing 12 or more Android users'],
  ['Dropping below 20 active opted-in testers mid-way through the track, which resets the continuous 14-day tracking clock.', 'Dropping below 12 opted-in testers. A replacement needs their own 14 days in a row.'],
  ['Gathering 20 real individuals', 'Gathering 12 or more people'],
  ['you gain access to 15-20 verified hardware testers', 'you get 15 real testers'],
  ['<strong>20 unique, opt-in testers</strong>', '<strong>12 opted-in testers</strong>'],
  ['recruiting 20 distinct users', 'recruiting 12 or more people'],
  ['finding 20 dedicated Android users', 'finding 12 or more Android users'],
  ['to 20 real, active Android users', 'to 15 real Android testers'],
];

/** Success rates, customer counts and approval promises we have no evidence for. */
const UNSUPPORTED =
  /99\.9|1,?500|access (?:approval |assurance |compliance )?guarantee|guarante\w* your compliance|fully guaranteed/i;

const CLAIM_BLOCK = /<(p|li|div)\b([^>]*)>((?:(?!<(?:p|li|div|table|ul|ol|h[1-6])\b)[\s\S])*?)<\/\1>/g;

export function correctClaims(html: string): string {
  let out = html;
  for (const [before, after] of REPLACEMENTS) out = out.split(before).join(after);
  out = out.replace(/(?<!invited |or |to )\b20\+? ((?:real |active |verified |real-device )*testers)/gi, '15 $1');

  return out.replace(CLAIM_BLOCK, (match, tag: string, attrs: string, body: string) => {
    if (!UNSUPPORTED.test(body)) return match;
    if (tag === 'div' && attrs.includes('metric-value')) return `<div${attrs}>15</div>`;
    if (body.includes('badge-value')) {
      return `<div${attrs}><span class="badge-value">16 days</span> <span class="badge-label">Testing period</span></div>`;
    }
    return `<${tag}${attrs}>${SERVICE_TEXT}</${tag}>`;
  });
}

/**
 * Descriptions of how Google supposedly watches testers ("telemetry", "device fingerprints",
 * automatic refusals on day 13). Google documents none of this, so the sentences are left out.
 */
const INVENTED =
  /telemetry|device fingerprint(?!s? (?:sensor|reader))|(?:review|compliance|monitoring|discovery|Console|automated) algorithms|algorithms (?:and human|analy[sz]e|verify|track|deploy|actively)|automated (?:system |checking )?(?:rejection|refusal|engine)|336 hours|automated monitoring system|usage algorithms|IMEI variations|thousands of (?:successfully published )?apps/i;
const ABOUT_GOOGLE = /google|play|production|console|14|tester|opt-in|apps/i;
const isInvented = (text: string): boolean => INVENTED.test(text) && ABOUT_GOOGLE.test(text);

/** Expects normalized markup (see article-normalize.ts). */
export function removeInventedPractice(html: string): string {
  const out = html
    .replace(/<li\b[^>]*>((?:(?!<\/?li\b|<[uo]l\b)[\s\S])*)<\/li>/gi, (match, body: string) => (isInvented(body) ? '' : match))
    .replace(/<tr\b[^>]*>(?:(?!<\/tr>)[\s\S])*<\/tr>/gi, (match) => (isInvented(match) ? '' : match))
    .replace(/<(p|dd)\b([^>]*)>((?:(?!<\/?p\b|<\/dd>)[\s\S])*)<\/\1>/gi, (match, tag: string, attrs: string, body: string) => {
      if (!isInvented(body)) return match;
      const kept = body
        .split(/(?<=[.!?])\s+(?=[A-Z<])/)
        .filter((sentence) => !isInvented(sentence))
        .join(' ');
      const balanced = [...kept.matchAll(/<(\/?)(?:strong|a|em|b|i|code)\b/gi)].reduce((n, m) => n + (m[1] ? -1 : 1), 0) === 0;
      const words = kept.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
      return balanced && words > 5 ? `<${tag}${attrs}>${kept}</${tag}>` : '';
    })
    .replace(/<(h[2-4])\b[^>]*>((?:(?!<\/h)[\s\S])*)<\/\1>/gi, (match, _tag: string, body: string) =>
      /algorithms|telemetry/i.test(body) ? '' : match
    );
  if (out === html) return html;
  return out
    .replace(/(?:<p\b[^>]*>(?:(?!<\/p>)[\s\S])*:\s*(?:<\/strong>)?\s*<\/p>\s*)?<(ul|ol)\b[^>]*>\s*<\/\1>/gi, '')
    .replace(/<div class="article-note[^"]*">\s*<\/div>/gi, '')
    .replace(/<(h[2-4])\b[^>]*>(?:(?!<\/h)[\s\S])*<\/\1>\s*(?=<h2\b|$)/gi, '');
}

const PADDING_MARKER = /Additional FAQs developers ask about|Expanded for topical authority|<em>\s*Further expansion\b/i;

const PADDING_HEADINGS = new RegExp(
  '^(?:' +
    [
      'Real-world scenarios: who this matters for',
      'Common mistakes \\(and how to avoid them\\)',
      'Related guides and next steps',
      'Action checklist',
      'Decision guide: what should you do next\\?',
      'Troubleshooting checklist',
      'Expert recommendations',
      'Sources, updates, and how to use this guide',
      'Comparison: rejection / eligibility categories',
      'Closed testing vs other Play tracks \\(quick reference\\)',
      'Next steps',
      'Additional FAQs developers ask about .*',
      'Case study: (?:first Play launch planned|indie app that needed 12 testers|recovering production access after) .*',
    ].join('|') +
    ')$',
  'i'
);
const DIY_COMPARISON = /^Comparison: DIY recruitment vs managed closed testing$/i;

const sectionHeading = (section: string): string =>
  (section.match(/^<h2\b[^>]*>([\s\S]*?)<\/h2\s*>/i)?.[1] ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Drop the sections that were pasted into many articles. Only touches articles that carry the
 * padding's own markers, so an original section that happens to share a heading is safe.
 */
export function removePadding(html: string, options: { keepDiyComparison?: boolean } = {}): string {
  if (!PADDING_MARKER.test(html)) return html;

  let seenTakeaways = false;
  return html
    .split(/(?=<h2\b)/i)
    .filter((section) => {
      const heading = sectionHeading(section);
      if (!heading) return true;
      if (PADDING_HEADINGS.test(heading)) return false;
      if (DIY_COMPARISON.test(heading)) return options.keepDiyComparison === true;
      if (/^Key takeaways$/i.test(heading)) {
        if (seenTakeaways) return false;
        seenTakeaways = true;
      }
      return true;
    })
    .map((section) =>
      /^Continue learning$/i.test(sectionHeading(section))
        ? // Keep the links; their blurbs are cut off mid-sentence.
          section.replace(/(<li\b[^>]*>\s*(?:<strong>\s*)?<a\b[\s\S]*?<\/a>(?:\s*<\/strong>)?)\s*(?:[—–:-]|&mdash;|&ndash;)[\s\S]*?(<\/li>)/gi, '$1$2')
        : section
    )
    .join('')
    .replace(/<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?Expanded for topical authority(?:(?!<\/p>)[\s\S])*?<\/p>/gi, '')
    .replace(/(?:<hr\s*\/?>\s*)+$/i, '');
}

/** When these rules went live. Articles they shorten or restyle count as updated on this date. */
export const CLEANUP_DATE = '2026-12-27T12:00:00.000Z';

export function isCleanedArticle(html: string): boolean {
  return PADDING_MARKER.test(html) || /<style\b/i.test(html);
}

/** Rounded reading time of the text that is actually shown. */
export function readingMinutes(html: string): number {
  const words = html
    .replace(/<(style|script)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
