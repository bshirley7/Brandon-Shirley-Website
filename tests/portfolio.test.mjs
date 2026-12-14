import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { order, groups } from '../src/concept/collection.js';

// Reviewed with the owner's repository list on 2026-12-14.
// Keep private repository URLs and source files out of the portfolio.
// Only add a project here once its primary repository is confirmed to belong to bshirley7.
const verified = [
  'cronkite',
  'kestrel',
  'ai',
  'hom',
  'mosaic',
  'radar',
  'ariadne',
  'newsletter',
  'dsi',
  'labyrinth',
  'tempest',
];
test('the deck and case studies include only owner-reviewed project IDs', () => {
  const sources = ['work.js', 'more.js']
    .map((file) => readFileSync(new URL('../src/concept/' + file, import.meta.url), 'utf8'))
    .join('\n');
  const ids = Array.from(sources.matchAll(/\bid:\s*['"]([^'"]+)['"]/g), (match) => match[1]);
  assert.deepEqual([...ids].sort(), [...verified].sort());
  assert.deepEqual([...order].sort(), [...verified].sort());
});
test('each project has one field and featured work is a subset', () => {
  assert.deepEqual(Object.values(groups).slice(2).flat().sort(), [...order].sort());
  assert.ok(groups.Featured.every((id) => order.includes(id)));
});
test('the event is linked and Cronkite+ has no fixed platform count', () => {
  const app = readFileSync(new URL('../src/concept/App.jsx', import.meta.url), 'utf8');
  const work = readFileSync(new URL('../src/concept/work.js', import.meta.url), 'utf8');
  assert.ok(app.includes('https://na.eventscloud.com/website/96100/'));
  assert.match(app, /Ignite speaker/);
  assert.doesNotMatch(work, /\b(?:4|four) platforms\b/i);
});

test('product stories and card faces stay in sync with the directory', () => {
  const copy = ['work.js', 'more.js']
    .map((file) => readFileSync(new URL('../src/concept/' + file, import.meta.url), 'utf8'))
    .join('\n');
  assert.equal((copy.match(/callout:/g) || []).length, order.length);
  assert.equal((copy.match(/overview:/g) || []).length, order.length);
  assert.ok(copy.includes('Decision Super Intelligence'));
  assert.ok(copy.includes('https://cronkiteplus.com/'));
  assert.match(copy, /30 days for a hackathon/);
});

test('both Cronkite School marks are self-contained paths in the same proportions', () => {
  for (const name of ['cronkite-white', 'cronkite-maroon-gold']) {
    const svg = readFileSync(new URL('../src/concept/media/' + name + '.svg', import.meta.url), 'utf8');
    assert.match(svg, /viewBox="0 0 768 261"/);
    assert.match(svg, /Walter Cronkite School of Journalism and Mass Communication/);
    assert.match(svg, /<path /);
    assert.doesNotMatch(svg, /<(?:image|script|text)\b|data:|href=/i);
  }
});
test('the Albatross35 film is a single streamable MP4 with a web poster', () => {
  const video = readFileSync(new URL('../src/concept/media/albatross35.mp4', import.meta.url));
  const cover = readFileSync(new URL('../src/concept/media/albatross35.webp', import.meta.url));
  assert.equal(video.toString('ascii', 4, 8), 'ftyp');
  assert.ok(video.indexOf('moov') > 0 && video.indexOf('moov') < video.indexOf('mdat'));
  assert.equal(cover.toString('ascii', 8, 12), 'WEBP');
});
