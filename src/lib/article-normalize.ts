/**
 * Gives every stored article the site's own look.
 *
 * About 60 articles were saved as complete web pages with their own CSS, cards, drawings and
 * buttons, which clashed with the site and broke in dark mode. This keeps their text, tables,
 * lists and code, turns their many kinds of boxes into one note style, and drops the rest.
 * Pure functions on strings, so the server and browser produce the same markup.
 */

interface Element {
  tag: string;
  attrs: string;
  children: Node[];
}
type Node = string | Element;

const VOID = /^(?:area|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
const INLINE =
  /^(?:a|abbr|b|bdi|br|cite|code|em|i|kbd|mark|q|s|samp|small|span|strong|sub|sup|time|u|var|wbr|del|ins)$/;
/** Containers that carry no meaning once the stored CSS is gone. */
const WRAPPER = /^(?:div|section|article|main|header|footer|aside|figure|center|font)$/;
const DROPPED = /^(?:style|script|noscript|svg|nav|button|form|input|label|select|textarea|link|meta|title|template|iframe|img|picture|canvas)$/;

const isElement = (node: Node): node is Element => typeof node !== 'string';

export function parseHtml(html: string): Node[] {
  const root: Element = { tag: '', attrs: '', children: [] };
  const stack = [root];
  const tokens = /<!--[\s\S]*?-->|<(\/?)([a-z][a-z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi;
  let last = 0;
  const text = (end: number) => {
    if (end > last) stack[stack.length - 1].children.push(html.slice(last, end));
  };
  for (let m = tokens.exec(html); m; m = tokens.exec(html)) {
    text(m.index);
    last = tokens.lastIndex;
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) {
      // A stray closing tag is ignored; a missing one is closed with its parent.
      const at = stack.map((open) => open.tag).lastIndexOf(tag);
      if (at > 0) stack.length = at;
      continue;
    }
    const element: Element = { tag, attrs: m[3].replace(/\/\s*$/, ''), children: [] };
    stack[stack.length - 1].children.push(element);
    if (/^(?:style|script)$/.test(tag)) {
      const close = html.toLowerCase().indexOf(`</${tag}`, last);
      last = close < 0 ? html.length : html.indexOf('>', close) + 1 || html.length;
      tokens.lastIndex = last;
    } else if (!VOID.test(tag) && !/\/\s*$/.test(m[3])) stack.push(element);
  }
  text(html.length);
  return root.children;
}

export function serializeHtml(nodes: Node[]): string {
  return nodes
    .map((node) =>
      isElement(node)
        ? VOID.test(node.tag)
          ? `<${node.tag}${node.attrs}>`
          : `<${node.tag}${node.attrs}>${serializeHtml(node.children)}</${node.tag}>`
        : node
    )
    .join('');
}

const textOf = (nodes: Node[]): string =>
  nodes.map((n) => (isElement(n) ? ` ${textOf(n.children)} ` : n)).join('').replace(/\s+/g, ' ').trim();
const wordsIn = (text: string): number => (text ? text.split(' ').length : 0);
const has = (nodes: Node[], tags: RegExp): boolean =>
  nodes.some((n) => isElement(n) && (tags.test(n.tag) || has(n.children, tags)));

const attr = (element: Element, name: string): string => {
  const m = element.attrs.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i'));
  return m?.[1] ?? m?.[2] ?? m?.[3] ?? '';
};
const escapeAttr = (value: string): string => value.replace(/"/g, '&quot;');

const KEPT_ATTRIBUTES: Record<string, string[]> = {
  a: ['href', 'target', 'rel', 'title'],
  td: ['colspan', 'rowspan'],
  th: ['colspan', 'rowspan', 'scope'],
  ol: ['start', 'reversed'],
  time: ['datetime'],
};

function cleanAttributes(element: Element): string {
  return ['id', 'lang', 'dir', ...(KEPT_ATTRIBUTES[element.tag] ?? [])]
    .map((name) => [name, attr(element, name)])
    .filter(([, value]) => value)
    .map(([name, value]) => ` ${name}="${escapeAttr(value)}"`)
    .join('');
}

/** Lines written by the old page generator about its own drawings and menus. */
const FILLER =
  /^(?:→\s*|&rarr;\s*)?(?:Official pages decide the rule|Numbered steps taken from|A vertical sequence of|Follow the tutorial in this order|Steps for .{0,140}(?:Numbered steps|$)|Checks in |Structure of |A checklist of the article|Stacked layers|The article's comparison points|The requirement path covered|Article process|Resources and points collected|Comparison map|Diagnostic paths for|Fast ?Testers offers 15 testers for 16 days, (?:with )?feedback and|— ?End of guide|In this article$|Published in )/i;

/** Decorations that only made sense with the stored CSS, and buttons the page already has. */
const DECORATION =
  /(?:^|[\s-])(?:kicker|meta-desc|meta-info|meta-box|toc|toc-note|meter|checks|strata|layers|days-fig|clock|gate-fig|gate-map|gate-stats|stat-strip|stats|metrics?-grid|badge-grid|badge-list|badge-row|vertical-sequence|route-index|route-grid|route-ol|idx-list|seal|endmark|sec-no|secno|dot|idx|step-number|timeline-badge|diagram-frame|flow-arrow|ft-num|mockcard|success-banner|image-caption|img-caption|svg-caption|media-caption|gplay-caption|cta-button|cta-btn|btn|btn-[a-z]+|cta-link)(?=$|\s)/i;
const PROMOTION = /(?:^|[\s-])(?:cta(?:-[a-z]+)?|btn-container|offer|service|svc|service-note|ft-band|ft-box|ft-foot|fasttesters|feature-card)(?=$|\s)/i;
const NOTE =
  /(?:^|[\s-])(?:callout|note|notice|tip|pro-tip-box|warn|warning|alert|caution|flag|takeaways?|keytakeaways|keys?|highlight|info|success|danger|policy|scenario|caveat|recap)(?:-?box)?(?:-[a-z]+)?(?=$|\s|--)/i;
const NOTE_WARNING = /warn|alert|caution|danger|error|caveat/i;
const QUESTION = /(?:^|[\s-])(?:faq-question|question|qa-header|callout-label|term)(?=$|\s)/i;

/** Small captions above a card's text. */
const LABEL = /(?:^|[\s-])(?:when|label|title|spec|col-label)$/i;

const WHITESPACE_ONLY = (node: Node): boolean => !isElement(node) && !node.replace(/&nbsp;/g, ' ').trim();

/** Wraps loose text in paragraphs so former <div> text keeps its spacing. */
function paragraphs(nodes: Node[]): Node[] {
  const out: Node[] = [];
  let run: Node[] = [];
  const flush = () => {
    if (run.length && !run.every(WHITESPACE_ONLY)) out.push({ tag: 'p', attrs: '', children: run });
    run = [];
  };
  for (const node of nodes) {
    if (!isElement(node) || INLINE.test(node.tag)) run.push(node);
    else {
      flush();
      out.push(node);
    }
  }
  flush();
  return out;
}

/** Old badges relied on CSS margins; without them their text would run together. */
function separate(nodes: Node[]): Node[] {
  return nodes.flatMap((node, index) => {
    const next = nodes[index + 1];
    const glued = isElement(node) && node.tag === 'span' && next !== undefined && isElement(next) && /^(?:span|b|strong)$/.test(next.tag);
    return glued ? [node, ' '] : [node];
  });
}

interface Context {
  inNote: boolean;
  /** Inside a list item, cell or similar, where a lone text block needs no paragraph. */
  tight: boolean;
}

function transform(nodes: Node[], context: Context): Node[] {
  return separate(nodes).flatMap((node) => transformNode(node, context));
}

function transformNode(node: Node, context: Context): Node[] {
  if (!isElement(node)) return [node];
  const { tag } = node;
  if (tag === 'h1') return [{ tag, attrs: '', children: transform(node.children, context) }];
  if (DROPPED.test(tag)) return [];

  const className = attr(node, 'class');
  const text = textOf(node.children);
  const words = wordsIn(text);
  const holdsArticle = has(node.children, /^h[12]$/) && words > 120;
  const isBlock = !INLINE.test(tag);

  if (!text && !VOID.test(tag) && !/^t[dh]$/.test(tag)) return [];
  if (className && !holdsArticle && !/^(?:table|tr|td|th|pre|code)$/.test(tag)) {
    if (DECORATION.test(className) && words < 90) return [];
    if (PROMOTION.test(className) && words < 130) return [];
  }
  if (isBlock && words < 130 && FILLER.test(text) && !has(node.children, /^(?:table|pre)$/) && !/^h[2-6]$/.test(tag)) return [];
  // The page prints the title and summary itself.
  if (tag === 'header' && words < 70) return [];
  if (tag === 'footer' && !holdsArticle && !/^(?:sources|conclusion)/i.test(text)) return [];

  if (WRAPPER.test(tag) || (tag === 'p' && (NOTE.test(className) || LABEL.test(className)))) {
    if (QUESTION.test(className) && words < 40 && !has(node.children, /^(?:h[2-6]|p|div)$/)) {
      return [{ tag: 'h3', attrs: '', children: transform(node.children, context) }];
    }
    if (LABEL.test(className) && words < 20 && !context.tight && !has(node.children, /^(?:h[2-6]|p|div|ul|ol|strong|b)$/)) {
      return [{ tag: 'p', attrs: '', children: [{ tag: 'strong', attrs: '', children: transform(node.children, { ...context, tight: true }) }] }];
    }
    const isNote =
      !context.inNote && !context.tight && !holdsArticle && words < 220 &&
      !has(node.children, /^(?:h2|table)$/) &&
      (NOTE.test(className) || /border-left\s*:/i.test(attr(node, 'style')));
    const inner = transform(node.children, { inNote: context.inNote || isNote, tight: context.tight && !isNote });
    if (isNote) {
      const kind = NOTE_WARNING.test(className) ? 'article-note article-note--warning' : 'article-note';
      return [{ tag: 'div', attrs: ` class="${kind}"`, children: paragraphs(inner) }];
    }
    const id = attr(node, 'id');
    const anchor: Node[] = id ? [{ tag: 'span', attrs: ` id="${escapeAttr(id)}"`, children: [] }] : [];
    if (context.tight) return [...anchor, ' ', ...inner, ' '];
    return paragraphs([...anchor, ...inner]);
  }

  if (tag === 'span' && !attr(node, 'id')) return transform(node.children, context);

  const tight = context.tight || /^(?:li|td|th|dt|dd|p|h[2-6]|summary|caption|figcaption)$/.test(tag);
  const children = tag === 'pre' || tag === 'code' ? stripSpans(node.children) : transform(node.children, { ...context, tight });
  return [{ tag, attrs: cleanAttributes(node), children }];
}

/** Keeps code exactly as written, minus highlighting markup. */
function stripSpans(nodes: Node[]): Node[] {
  return nodes.flatMap((node) =>
    isElement(node)
      ? node.tag === 'span'
        ? stripSpans(node.children)
        : [{ tag: node.tag, attrs: '', children: stripSpans(node.children) }]
      : [node]
  );
}

export function normalizeArticleMarkup(html: string): string {
  const decoded = html.replace(/\\u([0-9a-f]{4})/gi, (_m, code: string) => String.fromCharCode(parseInt(code, 16)));
  return serializeHtml(transform(parseHtml(decoded), { inNote: false, tight: false })).replace(/<p>\s*<\/p>/g, '');
}
