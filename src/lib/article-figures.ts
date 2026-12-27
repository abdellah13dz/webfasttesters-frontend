/**
 * Screenshots placed inside article bodies, next to the text they illustrate.
 *
 * Play Console images come from our setup video and in-app guide, with app names, lists and
 * group addresses covered. Dashboard images show the public demo at app.fasttesters.com/demo.
 */

interface Figure {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Must match the section heading. */
  heading: RegExp;
  /** When set, must also match the section text. */
  text?: RegExp;
  /** Limits the figure to certain articles. */
  slug?: RegExp;
}

const CONSOLE = '/images/play-console';
const DASHBOARD = '/images/dashboard';
const ANY = /./;

const FIGURES: Figure[] = [
  {
    src: `${CONSOLE}/production-requirements.webp`, width: 1262, height: 417,
    alt: 'Play Console Dashboard listing the three steps to apply for production, with 12 testers opted in for 12 days',
    caption: 'The app’s Dashboard counts the days for you. “Apply for production” stays grey until all three steps are done.',
    heading: /14|12 testers|day|requirement|production access|appl(?:y|ication)|count/i, text: /14|production/i,
    slug: /12-|14-|requirement|production|personal|not-enough|closed-testing$|how-many|how-long|fastest|rejected|pass-google/,
  },
  {
    src: `${CONSOLE}/production-access-granted.webp`, width: 1556, height: 562,
    alt: 'Play Console Dashboard message saying Google Play production access has been granted',
    caption: 'After Google approves the request, the Dashboard says so and unlocks the production release steps.',
    heading: /production|approv|after|launch|release/i, text: /production access/i, slug: /^(?!.*(?:case-study|interview)).*(?:production|launch|approval|after|publish|reject)/,
  },
  {
    src: `${CONSOLE}/license-testing-menu.webp`, width: 1600, height: 786,
    alt: 'Play Console Settings page with License testing highlighted',
    caption: 'License testing is under Settings in Play Console, not inside an individual app.',
    heading: ANY, text: /licen[sc]e test/i, slug: /billing|subscription|paid|purchase|in-app|commerce/,
  },
  {
    src: `${CONSOLE}/license-testing-group.webp`, width: 1600, height: 788,
    alt: 'Play Console License testing page with a Google Group added and its address hidden',
    caption: 'Add the same email lists or Google Groups you use for your closed test, then save.',
    heading: ANY, text: /(?:test (?:card|purchase)|licen[sc]e tester)/i, slug: /billing|subscription|paid|purchase|in-app|commerce/,
  },
  {
    src: `${CONSOLE}/testing-tracks.webp`, width: 1600, height: 674,
    alt: 'Play Console Test and release page listing open, closed and internal testing',
    caption: 'All testing tracks are on the Test and release page in Play Console.',
    heading: /\btracks?\b|internal test|open test|which test/i, text: /internal/i,
  },
  {
    src: `${CONSOLE}/opt-in-link.webp`, width: 1600, height: 623,
    alt: 'Testers tab in Play Console showing the Copy link buttons for joining on Android and on the web',
    caption: 'The opt-in links are at the bottom of the Testers tab, under “How testers join your test”.',
    heading: /opt[- ]?in|invit|join|link|install/i, text: /opt[- ]?in|link/i,
  },
  {
    src: `${CONSOLE}/closed-testing-testers.png`, width: 1488, height: 691,
    alt: 'Play Console Testers tab with Google Groups selected and the group address hidden',
    caption: 'Choose Google Groups on the Testers tab and enter the group’s address. Only members of the group can join.',
    heading: /google groups?|group/i, text: /google group/i, slug: /google-groups|groups/,
  },
  {
    src: `${CONSOLE}/email-lists.webp`, width: 1600, height: 674,
    alt: 'Play Console Testers tab with email lists selected and the list names hidden',
    caption: 'You can add testers with email lists or with a Google Group. Both are on the Testers tab.',
    heading: /tester|recruit|email|google group|manag/i, text: /email list|google group|email address/i,
  },
  {
    src: `${CONSOLE}/closed-testing-countries.png`, width: 1488, height: 691,
    alt: 'Play Console Countries / regions tab with countries marked as targeted',
    caption: 'Testers can only install from the countries listed on the Countries / regions tab.',
    heading: ANY, text: /(?:select|add|choose|target|available in|supported)[^.]{0,40}countr/i,
  },
  {
    src: `${CONSOLE}/managed-publishing.webp`, width: 1600, height: 606,
    alt: 'Play Console dialog asking to confirm publishing changes that Google has approved',
    caption: 'With managed publishing on, approved changes wait until you select Publish changes.',
    heading: ANY, text: /managed publishing/i,
  },
  {
    src: `${CONSOLE}/send-for-review-dialog.webp`, width: 1600, height: 623,
    alt: 'Play Console dialog confirming that changes will be sent to Google for review',
    caption: 'Your changes reach Google only after you send them from Publishing overview.',
    heading: /submi|review|publish|release|roll ?out|updat/i, text: /(?:submit|send|roll)[^.]{0,60}(?:review|release|update)/i,
  },
  {
    src: `${CONSOLE}/changes-in-review.webp`, width: 1600, height: 623,
    alt: 'Play Console Publishing overview listing changes that are in review',
    caption: 'Publishing overview shows what Google is reviewing. Sending more changes can extend the wait.',
    heading: /review|approv/i, text: /review/i,
  },
  {
    src: `${CONSOLE}/closed-testing-release.webp`, width: 1600, height: 640,
    alt: 'Closed testing track in Play Console with the Releases tab and the Create new release button',
    caption: 'Create a release on the closed testing track, then fill in the countries and testers tabs.',
    heading: /set(?:ting)?[ -]?up|creat|closed[- ]testing track|step[- ]by[- ]step|upload|first release/i, text: /closed[- ]test/i,
  },
  {
    src: `${DASHBOARD}/test-timeline.webp`, width: 1285, height: 1060,
    alt: 'Fast Testers demo dashboard showing day 10 of a 16-day test',
    caption: 'The Fast Testers dashboard shows each day of your test. This is the public demo with sample data.',
    heading: /14|day|window|monitor|track|progress|manag|service|compar/i, text: /day/i, slug: /service|cost|hire|worth|buy|diy|vs|professional|monitor|dropout|12-testers|fastest|find|real-/,
  },
  {
    src: `${DASHBOARD}/test-reports.webp`, width: 1285, height: 1150,
    alt: 'Fast Testers demo dashboard with feedback reports and a production access report to download',
    caption: 'Feedback and production access reports in the Fast Testers demo, with sample data. You write and submit your own answers to Google.',
    heading: /report|feedback|production|appl|question|result/i, text: /feedback|report|question/i, slug: /service|production|feedback|cost|reject|report|metrics|questionnaire/,
  },
];

const MAX_FIGURES = 3;
const VOID = /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;

function figureHtml(figure: Figure): string {
  const { src, width, height, alt, caption } = figure;
  return `<figure class="article-figure"><a href="${src}" target="_blank" rel="noopener"><img src="${src}" width="${width}" height="${height}" alt="${alt}"></a><figcaption>${caption}</figcaption></figure>`;
}

/** End of the first text block after the heading, or -1 when the markup is not flat. */
function insertionPoint(section: string): number {
  const start = section.search(/<\/h2\s*>/i);
  if (start < 0) return -1;
  let depth = 0;
  const tags = /<(\/?)([a-z][a-z0-9]*)\b[^>]*?(\/?)>/gi;
  tags.lastIndex = section.indexOf('>', start) + 1;
  for (let tag = tags.exec(section); tag; tag = tags.exec(section)) {
    if (tag[3] || VOID.test(tag[2])) continue;
    if (!tag[1]) {
      depth += 1;
      continue;
    }
    depth -= 1;
    if (depth < 0) return -1;
    if (depth === 0 && /^(?:p|ul|ol|table|div)$/i.test(tag[2])) return tags.lastIndex;
  }
  return -1;
}

export function addFigures(html: string, slug: string): string {
  const sections = html.split(/(?=<h2\b)/i);
  const used = new Set<Figure>();
  let last = -2;

  return sections
    .map((section, index) => {
      if (used.size >= MAX_FIGURES || index - last < 2 || !/^<h2\b/i.test(section)) return section;
      const heading = (section.match(/^<h2\b[^>]*>([\s\S]*?)<\/h2\s*>/i)?.[1] ?? '').replace(/<[^>]+>/g, '');
      if (/faq|frequently asked|takeaway|quick answer|bottom line|conclusion|related|continue learning|topic cluster|sources|contents/i.test(heading)) {
        return section;
      }
      const text = section.replace(/<[^>]+>/g, ' ');
      const figure = FIGURES.find(
        (item) =>
          !used.has(item) &&
          item.heading.test(heading) &&
          (!item.text || item.text.test(text)) &&
          (!item.slug || item.slug.test(slug)) &&
          !html.includes(item.src)
      );
      const at = figure ? insertionPoint(section) : -1;
      if (!figure || at < 0) return section;
      used.add(figure);
      last = index;
      return section.slice(0, at) + figureHtml(figure) + section.slice(at);
    })
    .join('');
}
