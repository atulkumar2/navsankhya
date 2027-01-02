import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isPublished, todayInIndia, articlePath } from '../src/lib/publication.mjs';

test('publication follows the India calendar at the UTC date boundary', () => {
  const now = new Date('2026-11-06T18:30:00Z');
  assert.equal(todayInIndia(now), '2026-11-07');
  assert.equal(isPublished({ draft: false, publishedAt: '2026-11-07' }, now), true);
  assert.equal(isPublished({ draft: false, publishedAt: '2026-11-08' }, now), false);
  assert.equal(isPublished({ draft: true, publishedAt: '2026-11-01' }, now), false);
  assert.equal(isPublished({ publishedAt: '2026-11-01' }, now), false);
});

test('routes preserve their section and reject unsafe slugs', () => {
  assert.equal(articlePath('it/my-note'), '/it/my-note/');
  assert.equal(articlePath('non-it/my-note'), '/non-it/my-note/');
  assert.throws(() => articlePath('it/../resume'));
  assert.throws(() => articlePath('other/my-note'));
});

test('Jimny experiment publishes in IT on its India publication date', () => {
  const source = readFileSync(new URL('../src/content/articles/it/jimny-exports-ai-research.md', import.meta.url), 'utf8');
  const publishedAt = source.match(/^publishedAt: "([^"]+)"/m)?.[1];
  const draft = source.match(/^draft: (true|false)$/m)?.[1] !== 'false';
  assert.equal(isPublished({ draft, publishedAt }, new Date('2026-12-11T18:29:59Z')), false);
  assert.equal(isPublished({ draft, publishedAt }, new Date('2026-12-11T18:30:00Z')), true);
  assert.equal(isPublished({ draft: true, publishedAt }, new Date('2026-12-12T12:00:00Z')), false);
  assert.equal(articlePath('it/jimny-exports-ai-research'), '/it/jimny-exports-ai-research/');
});

test('Kalasa road trip publishes in Non-IT on its India publication date', () => {
  const source = readFileSync(new URL('../src/content/articles/non-it/kalasa-horanadu-kudremukh-road-trip.md', import.meta.url), 'utf8');
  const publishedAt = source.match(/^publishedAt: "([^"]+)"/m)?.[1];
  const draft = source.match(/^draft: (true|false)$/m)?.[1] !== 'false';
  assert.equal(isPublished({ draft, publishedAt }, new Date('2027-01-02T18:29:59Z')), false);
  assert.equal(isPublished({ draft, publishedAt }, new Date('2027-01-02T18:30:00Z')), true);
  assert.equal(isPublished({ draft: true, publishedAt }, new Date('2027-01-03T12:00:00Z')), false);
  assert.equal(articlePath('non-it/kalasa-horanadu-kudremukh-road-trip'), '/non-it/kalasa-horanadu-kudremukh-road-trip/');
});
