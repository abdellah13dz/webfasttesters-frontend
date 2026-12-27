import assert from 'node:assert/strict';
import { test } from 'node:test';
import { correctClaims, removeInventedPractice, removePadding } from '../src/lib/article-cleanup.ts';
import { addFigures } from '../src/lib/article-figures.ts';
import { normalizeArticleMarkup } from '../src/lib/article-normalize.ts';

test('drops stored CSS, inline styles and classes but keeps text, links and tables', () => {
  const out = normalizeArticleMarkup(
    '<style>p{color:#000}</style><div class="card" style="background:#fff"><p style="color:#111">Hi <a class="x" href="/a">link</a></p><table class="t"><tr><td colspan="2">1</td></tr></table></div>'
  );
  assert.equal(out, '<p>Hi <a href="/a">link</a></p><table><tr><td colspan="2">1</td></tr></table>');
});

test('turns different boxes into one note style', () => {
  assert.equal(normalizeArticleMarkup('<div class="alert-box">Careful</div>'), '<div class="article-note article-note--warning"><p>Careful</p></div>');
  assert.equal(normalizeArticleMarkup('<div class="callout-tip"><p>Tip</p></div>'), '<div class="article-note"><p>Tip</p></div>');
});

test('separates badges that relied on CSS margins and leaves code untouched', () => {
  assert.equal(normalizeArticleMarkup('<li><span>One</span><span>Two</span></li>'), '<li>One Two</li>');
  assert.equal(normalizeArticleMarkup('<pre><code><span class="k">val</span> a = 1</code></pre>'), '<pre><code>val a = 1</code></pre>');
});

test('repairs unbalanced markup', () => {
  assert.equal(normalizeArticleMarkup('<ul><li>a</ul></div><p>b'), '<ul><li>a</li></ul><p>b</p>');
});

test('removes padding only from articles that carry its marker', () => {
  const section = '<h2>Action checklist</h2><p>x</p>';
  assert.equal(removePadding(`<p>a</p>${section}`), `<p>a</p>${section}`);
  const padded = `<p>a</p>${section}<h2>Additional FAQs developers ask about testing</h2><p>y</p><h2>Own</h2><p>z</p>`;
  assert.equal(removePadding(padded), '<p>a</p><h2>Own</h2><p>z</p>');
});

test('removes unsupported claims and invented Google practice', () => {
  assert.match(correctClaims('<p>99.9% success</p>'), /Google alone decides/);
  assert.equal(removeInventedPractice('<p>Google checks telemetry for every tester. Testers must stay opted in for 14 days.</p>'), '<p>Testers must stay opted in for 14 days.</p>');
  assert.equal(removeInventedPractice('<p>Register the SHA-1 fingerprint in Play Console.</p>'), '<p>Register the SHA-1 fingerprint in Play Console.</p>');
});

test('adds at most three figures, after the first block of a matching section', () => {
  const html = Array.from({ length: 8 }, (_, i) => `<h2>Testing tracks and closed testing track setup ${i}</h2><p>internal and closed testing link</p><p>end</p>`).join('');
  const out = addFigures(html, 'google-play-closed-testing');
  const count = out.match(/article-figure/g)?.length ?? 0;
  assert.ok(count > 0 && count <= 3);
  assert.match(out, /link<\/p><figure class="article-figure">/);
});
