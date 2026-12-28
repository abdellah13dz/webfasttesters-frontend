import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enhanceArticleHtml, headingId, htmlToText } from '../src/lib/article-enhance.ts';

const run = (html: string, redirects = {}) => enhanceArticleHtml(html, { title: 'My Title', redirects });

test('removes a repeated title and demotes any other H1', () => {
  const { html } = run('<h1>My Title</h1><p>a</p><h1 class="x">Other</h1>');
  assert.doesNotMatch(html, /<h1/);
  assert.doesNotMatch(html, /My Title/);
  assert.match(html, /<h2 id="other">Other<\/h2>/);
});

test('unwraps a stored web page and drops its styles', () => {
  const { html } = run(
    '<!DOCTYPE html><html><head><title>T</title><link rel="canonical" href="https://yourdomain.com/a"><style>.a{color:red}</style></head><body><p>Hi</p><script type="application/ld+json">{}</script></body></html>'
  );
  assert.equal(html.replace(/\s/g, ''), '<p>Hi</p>');
});

test('removes editor notes', () => {
  const { html } = run('<p>a</p><hr /><p><em>Further expansion — case study. Prior sections remain unchanged.</em></p><p>b</p>');
  assert.equal(html, '<p>a</p><p>b</p>');
});

test('replaces stored contents lists with generated entries', () => {
  const { html, toc } = run(
    '<h2>Contents</h2><ul><li>One</li></ul><nav class="blog-toc"><h2>On this page</h2></nav><h2>One &amp; only</h2><h3>Sub</h3><h2>One &amp; only</h2><h2>Related articles</h2>'
  );
  assert.deepEqual(toc, [
    { id: 'one-only', text: 'One & only' },
    { id: 'one-only-2', text: 'One & only' },
  ]);
  assert.doesNotMatch(html, /blog-toc|Contents/);
});

test('links skip redirects and stay on the same host', () => {
  const { html } = run(
    '<a href="https://www.fasttesters.com/blog/old#x">a</a><a class="b" href="https://app.fasttesters.com/">b</a><a href="https://fasttesters.com">c</a>',
    { old: '/blog/new' }
  );
  assert.match(html, /href="\/blog\/new#x"/);
  assert.match(html, /href="https:\/\/app\.fasttesters\.com\/"/);
  assert.match(html, /href="\/">c/);
});

test('dollar signs in text survive processing', () => {
  assert.match(run('<h2>Pay $15 & $1 more</h2>').html, /Pay \$15 & \$1 more/);
});

test('text helpers', () => {
  assert.equal(htmlToText('a <b>b</b>&nbsp;&#39;c&#39;'), "a b 'c'");
  assert.equal(headingId("What's new? Áé"), 'whats-new-ae');
  assert.equal(headingId('???'), 'section');
});

test('a boxed contents list is removed together with its box', () => {
  const { html } = enhanceArticleHtml(
    '<p>Intro</p><div class="blog-toc"><h2 id="toc">Contents</h2><ul><li><a href="#a">A</a></li></ul></div><h2 id="a">A</h2>',
    { title: 'T' }
  );
  assert.equal(html, '<p>Intro</p><h2 id="a">A</h2>');
});

test('drops the stored quick answer only when the page has its own', () => {
  const html = '<p>Intro</p><h2>Quick answer</h2><p>Old</p><p>Older</p><h2>Next</h2><p>Kept</p>';
  const shown = enhanceArticleHtml(html, { title: 'T' }).html;
  const hidden = enhanceArticleHtml(html, { title: 'T', hasShortAnswer: true });
  assert.match(shown, /Old/);
  assert.doesNotMatch(hidden.html, /Old/);
  assert.match(hidden.html, /Kept/);
  assert.deepEqual(hidden.toc.map((item) => item.text), ['Next']);
});

test('puts sections from merged articles before the closing sections, once', () => {
  const stored = '<h2>Quick answer</h2><p>q</p><h2>Body</h2><p>b</p><h2>Key takeaways</h2><p>k</p><h2>Frequently asked questions</h2><p>f</p>';
  const { html } = enhanceArticleHtml(stored, { title: 'T', slug: 'publish-app-google-play' });
  const order = ['Quick answer', 'Body', 'Your first submission compared', 'Key takeaways', 'Frequently asked'].map((t) => html.indexOf(t));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.equal(html.match(/Your first submission compared/g)?.length, 1);
  assert.doesNotMatch(enhanceArticleHtml(stored, { title: 'T', slug: 'other' }).html, /first submission/);
});

test('drops links that point to the same page after a merge', () => {
  const { html } = enhanceArticleHtml(
    '<p>Text. See <a href="/blog/old">old</a>.</p><p>Read <a href="/blog/old">this</a> and <a href="/blog/b">b</a>.</p><ul><li><a href="/blog/old">Old</a></li><li><a href="/blog/b">B</a></li><li><a href="/blog/b2">B2</a></li></ul>',
    { title: 'T', slug: 'new', redirects: { old: '/blog/new', b2: '/blog/b' } }
  );
  assert.equal(html, '<p>Text.</p><p>Read this and <a href="/blog/b">b</a>.</p><ul><li><a href="/blog/b">B</a></li></ul>');
});
