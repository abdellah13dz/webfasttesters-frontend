/**
 * Cleans stored article HTML before it is rendered and builds the table of contents.
 *
 * Pure string functions: no DOM and only relative imports, so the server and browser always produce
 * the same markup and the rules can be unit tested with `npm run test:unit`.
 * The stored CMS content is never modified.
 */

import { correctClaims, removeInventedPractice, removePadding } from './article-cleanup.ts';
import { addFigures } from './article-figures.ts';
import { addMergedSections } from './article-merged.ts';
import { normalizeArticleMarkup } from './article-normalize.ts';

export interface ArticleTocItem {
  id: string;
  text: string;
}

export interface EnhancedArticle {
  html: string;
  toc: ArticleTocItem[];
}

export interface EnhanceArticleOptions {
  title: string;
  /** Old slug → new path, so links go straight to the final page. */
  redirects?: Record<string, string>;
  /** Enables the screenshots chosen for this article. */
  slug?: string;
  /** The page already opens with a checked short answer, so the stored one is left out. */
  hasShortAnswer?: boolean;
}

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', hellip: '…',
};

export function htmlToText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_m, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name: string) => ENTITIES[name.toLowerCase()] ?? match)
    .replace(/\s+/g, ' ')
    .trim();
}

export function headingId(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'section'
  );
}

/**
 * Some articles were saved as whole web pages. Keep the body and its styles; drop the
 * page shell, its placeholder canonical tag and the embedded structured data.
 */
function unwrapDocument(html: string): string {
  let out = html.replace(/<script\b[\s\S]*?<\/script\s*>/gi, '').replace(/<!--[\s\S]*?-->/g, '');

  const head = out.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i);
  if (head) {
    const styles = head[1].match(/<style\b[\s\S]*?<\/style\s*>/gi) ?? [];
    out = out.replace(head[0], () => styles.join('\n'));
  }

  return out
    .replace(/<!doctype[^>]*>/gi, '')
    .replace(/<\/?(?:html|body|main)\b[^>]*>/gi, '')
    .replace(/<(?:meta|link|base)\b[^>]*>/gi, '')
    .trim();
}

/** Notes meant for editors that were published by mistake. */
function removeEditorNotes(html: string): string {
  return html.replace(
    /(?:<hr\s*\/?>\s*)?<p>\s*<em>\s*Further expansion\b[^<]*<\/em>\s*<\/p>/gi,
    ''
  );
}

/** The page template already prints the title as the only H1. */
function fixH1(html: string, title: string): string {
  const wanted = headingId(title);
  let removedTitle = false;
  return html.replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1\s*>/gi, (_match, attrs: string, inner: string) => {
    const same = headingId(htmlToText(inner)) === wanted;
    if (same && !removedTitle) {
      removedTitle = true;
      return '';
    }
    return `<h2${attrs}>${inner}</h2>`;
  });
}

/** Remove contents lists stored in the article; the template renders a generated one. */
function removeStoredToc(html: string): string {
  return html
    .replace(/<div\b[^>]*class="[^"]*\bblog-toc\b[^"]*"[^>]*>(?:(?!<div\b)[\s\S])*?<\/div\s*>/gi, '')
    .replace(/<nav\b[^>]*class="[^"]*\btoc\b[^"]*"[^>]*>[\s\S]*?<\/nav\s*>/gi, '')
    .replace(/<nav\b[^>]*class="[^"]*\bblog-toc\b[^"]*"[^>]*>[\s\S]*?<\/nav\s*>/gi, '')
    .replace(
      /<h2\b[^>]*>\s*(?:Contents|Table of contents|On this page)\s*<\/h2\s*>\s*<(ul|ol)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
      ''
    );
}

/** These three stories are stock text repeated across articles, not customer results. */
function labelStockExamples(html: string): string {
  return html.replace(
    /(<h[23]\b[^>]*>\s*)Case study:\s*(first Play launch planned around the closed testing window|indie app that needed 12 testers in under a day|recovering production access after a rejection)/gi,
    '$1Example: $2'
  );
}

/** Drops the stored "Quick answer" section, up to the next H2. */
function removeStoredAnswer(html: string): string {
  return html.replace(
    /<h2\b[^>]*>\s*(?:<[^>]+>\s*)*(?:quick answer|short answer|the 60-second answer)\s*(?:<\/[^>]+>\s*)*<\/h2\s*>(?:(?!<h2\b|<\/?(?:div|section|article)\b)[\s\S])*/gi,
    ''
  );
}

function fixLinks(html: string, redirects: Record<string, string>): string {
  return html.replace(
    /(<a\b[^>]*?\shref=)(["'])([^"']*)\2/gi,
    (_match, start: string, quote: string, href: string) => {
      let url = href.replace(/^https?:\/\/(?:www\.)?fasttesters\.com(?=\/|$)/i, '') || '/';
      const blog = url.match(/^\/blog\/([a-z0-9-]+)\/?((?:[?#].*)?)$/i);
      const target = blog ? redirects[blog[1]] : undefined;
      if (target) url = `${target}${blog?.[2] ?? ''}`;
      return `${start}${quote}${url}${quote}`;
    }
  );
}

/** After a merge, an article can link to itself and lists can hold the same page twice. */
function dropRepeatedLinks(html: string, slug?: string): string {
  const self = slug ? `/blog/${slug}` : '';
  let out = html.replace(/<ul\b[^>]*>(?:(?!<\/?ul\b)[\s\S])*<\/ul\s*>/gi, (list) => {
    const seen = new Set<string>();
    return list.replace(
      /<li\b[^>]*>\s*(?:<strong>\s*)?<a\b[^>]*?\shref="([^"]*)"(?:(?!<\/?li\b)[\s\S])*<\/li\s*>\s*/gi,
      (item, href: string) => {
        if (href === self || seen.has(href)) return '';
        seen.add(href);
        return item;
      }
    );
  });
  if (self) {
    const link = `<a\\b[^>]*?\\shref="${self}"[^>]*>((?:(?!</a>)[\\s\\S])*)</a>`;
    out = out
      .replace(new RegExp(`\\s*\\bSee (?:our |the )?${link}\\.`, 'gi'), '')
      .replace(new RegExp(link, 'gi'), '$1');
  }
  return out;
}

const TOC_SKIP = /^(?:related (?:articles|guides)|continue learning|next steps|topic cluster|sources$)/i;

function addHeadingIds(html: string): EnhancedArticle {
  const toc: ArticleTocItem[] = [];
  const used = new Set<string>();
  for (const match of html.matchAll(/<(?!h[23]\b)[a-z][^>]*?\sid=["']([^"']+)["']/gi)) {
    used.add(match[1]);
  }

  const out = html.replace(
    /<(h[23])\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi,
    (_match, tag: string, attrs: string, inner: string) => {
      const text = htmlToText(inner);
      const existing = attrs.match(/\sid=["']([^"']+)["']/i)?.[1];
      const base = existing || headingId(text);
      let id = base;
      for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
      used.add(id);

      if (tag.toLowerCase() === 'h2' && text && !TOC_SKIP.test(text)) toc.push({ id, text });
      const rest = attrs.replace(/\sid=["'][^"']*["']/i, '');
      return `<${tag}${rest} id="${id}">${inner}</${tag}>`;
    }
  );

  return { html: out, toc };
}

export function enhanceArticleHtml(html: string, options: EnhanceArticleOptions): EnhancedArticle {
  let out = unwrapDocument(html);
  out = correctClaims(out);
  out = removePadding(out, { keepDiyComparison: /cost|hire|service|worth|diy|recruit/.test(options.slug ?? '') });
  out = removeEditorNotes(out);
  out = removeStoredToc(out);
  out = normalizeArticleMarkup(out);
  out = removeInventedPractice(out);
  out = fixH1(out, options.title);
  if (options.hasShortAnswer) out = removeStoredAnswer(out);
  out = labelStockExamples(out);
  if (options.slug) out = addMergedSections(out, options.slug);
  out = fixLinks(out, options.redirects ?? {});
  out = dropRepeatedLinks(out, options.slug);
  if (options.slug) out = addFigures(out, options.slug);
  return addHeadingIds(out);
}
