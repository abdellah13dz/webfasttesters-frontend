import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BLOG_CANONICAL_REDIRECTS, blogCanonicalNextRedirects } from '../src/lib/blog-canonical-redirects.ts';

test('blog redirects reach their final page in one step', () => {
  for (const [slug, destination] of Object.entries(BLOG_CANONICAL_REDIRECTS)) {
    assert.match(destination, /^\/[a-z0-9]/, slug);
    const next = destination.replace('/blog/', '');
    assert.ok(!(destination.startsWith('/blog/') && next in BLOG_CANONICAL_REDIRECTS), `${slug} leads to another redirect`);
  }
});

test('blog redirects are permanent', () => {
  assert.ok(blogCanonicalNextRedirects().every((r) => r.permanent));
});
