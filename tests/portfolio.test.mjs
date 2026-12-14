import {
  featureIndex,
  chapterAt,
  features,
  perspectives,
  process as phases,
} from '../src/concept/focus.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import {
  cronkiteSchoolName,
  deckFor,
  order,
  fields,
  groups,
  organizations,
  organizationFor,
} from '../src/concept/collection.js';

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
  assert.deepEqual(Object.values(fields).flat().sort(), [...order].sort());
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

test('each hero has distinct visible copy in addition to its two-line card face', () => {
  const read = (file) => readFileSync(new URL('../src/concept/' + file, import.meta.url), 'utf8');
  const copy = [read('work.js'), read('more.js')].join('\n');
  const teasers = [...copy.matchAll(/teaser:\s*'([^']+)'/g)].map((match) => match[1]);
  assert.equal(teasers.length, order.length);
  assert.equal(new Set(teasers).size, order.length);
  assert.ok(teasers.every((text) => text.length <= 90 && text.endsWith('.')));
  assert.match(read('GlassDeck.jsx'), /className="teaser">\{item\.teaser\}/);
});

test('ASU uses the full school name in prose and the short form in credits', () => {
  assert.equal(cronkiteSchoolName, 'Walter Cronkite School of Journalism and Mass Communication');
  assert.ok(organizations.ASU.contribution.includes(cronkiteSchoolName));
  assert.equal(organizations.ASU.label, 'ASU · Cronkite School');
  for (const file of ['App.jsx', 'GlassDeck.jsx', 'work.js', 'more.js']) {
    const text = readFileSync(new URL('../src/concept/' + file, import.meta.url), 'utf8');
    assert.doesNotMatch(text, /Walter Cronkite School(?! of Journalism and Mass Communication)/);
  }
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

test('LaBelle XL receives project credit and Brandon keeps his personal credentials', () => {
  const read = (file) => readFileSync(new URL('../src/concept/' + file, import.meta.url), 'utf8');
  const app = [read('App.jsx'), read('Cases.jsx')].join('\n');
  assert.match(app, /LaBelle XL’s role/);
  assert.match(app, /My role at Heraklion/);
  assert.match(app, /organizations\.Heraklion\.relationship/);
  assert.match(app, /Principal, LaBelle XL/);
  assert.match(app, /Brandon Shirley, Regional Emmy winner/);
  assert.match(app, /Brandon Shirley, Ignite speaker/);
  assert.match(app, /Hi Brandon,/);
  assert.match(app, /Project discussion with LaBelle XL/);
  const stories = [read('work.js'), read('more.js')].join('\n');
  const roles = [...stories.matchAll(/\bid:\s*'([^']+)'[^}]*?decision:\s*'([^']+)'/g)];
  assert.equal(roles.length, order.length);
  for (const [, id, role] of roles) {
    if (organizationFor(id) === 'Heraklion') {
      assert.match(role, /partner/i);
    } else {
      assert.match(role, /\b(?:we|our|LaBelle XL)\b/i);
    }
    if (organizationFor(id) === 'ASU') {
      assert.match(role, /ASU vendor/);
      assert.match(role, /technical advisor/);
    }
    assert.match(role, /\bI\b/);
  }
  assert.match(stories, /supported the Cronkite School’s launch/);
  assert.match(stories, /continue to help maintain its OTT platform/);
});

test('ASU vendor work and the Heraklion venture remain separate', () => {
  assert.deepEqual(groups.ASU, ['cronkite', 'ai', 'newsletter']);
  assert.deepEqual(groups.Heraklion, ['kestrel', 'dsi', 'ariadne', 'labyrinth']);
  assert.ok(deckFor('AI & data').includes('dsi'));
  assert.match(organizations.Heraklion.relationship, /LaBelle XL funds and incubates Heraklion/);
  assert.match(organizations.ASU.relationship, /vendor for Arizona State University/);
  assert.match(
    organizations.Heraklion.contribution,
    /Kestrel.*Ariadne.*Decision Super Intelligence.*LabyrinthOS/,
  );
  for (const [name, org] of Object.entries(organizations)) {
    for (const id of org.projects) {
      assert.ok(order.includes(id));
      assert.equal(organizationFor(id), name);
    }
  }
});

test('the carousel respects organization and field filters in portfolio order', () => {
  for (const filter of [...Object.keys(organizations), ...Object.keys(fields)]) {
    const visible = order.filter((id) => groups[filter].includes(id));
    assert.deepEqual(deckFor(filter), visible);
  }
  assert.deepEqual(deckFor('Featured'), order);
  assert.deepEqual(deckFor('All projects'), order);
});

test('the masthead and introduction identify Brandon and the firm he leads', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../src/concept/App.jsx', import.meta.url), 'utf8');
  const hero = features[0].title.join(' ');
  assert.match(page, /<title>Brandon Shirley/);
  assert.match(app, /className="signature"[^\n]*?\n\s*Brandon Shirley/);
  assert.match(hero, /I build businesses and the software\s+that runs them/);
  assert.match(app, /Creative director[\s\S]*turned engineer\./);
  assert.match(app.replace(/\s+/g, ' '), /CEOs, COOs and CTOs/);
  assert.match(app.replace(/\s+/g, ' '), /I lead the team at LaBelle XL/);
  assert.match(app, /Forward Deployed Engineer/);
  assert.match(app, /Work with LaBelle XL/);
});

test('executive questions open distinct, featured software examples', () => {
  const copy = readFileSync(new URL('../src/concept/work.js', import.meta.url), 'utf8');
  const links = [...copy.matchAll(/\bproject:\s*'([^']+)'/g)].map((match) => match[1]);
  assert.equal(new Set(links).size, 3);
  for (const id of links) assert.ok(groups.Featured.includes(id));
});

test('the creative background and production management credit stay in the bio', () => {
  const app = readFileSync(new URL('../src/concept/App.jsx', import.meta.url), 'utf8');
  const bio = app.split('id="background"')[1].replace(/\s+/g, ' ');
  assert.match(bio, /marketing, computer animation and television/);
  assert.match(bio, /360° campaigns\s+from pre-production/);
  assert.match(bio, /Verizon’s launch of the Samsung Galaxy 2.*production manager/);
  assert.match(bio, /multinational team of 3D artists/);
});

test('each opening scene has one approved project, distinct headline, example and action', () => {
  assert.equal(features.length, 5);
  for (const key of ['id', 'title', 'body', 'caption', 'action']) {
    const values = features.map((f) => String(f[key] || ''));
    assert.equal(new Set(values).size, features.length);
    assert.ok(values.every(Boolean));
  }
  assert.ok(features.every((f) => verified.includes(f.id) && f.title.length === 2));
});
test('each field of experience answers a question with a link to the work', () => {
  assert.deepEqual(
    perspectives.map(([label]) => label),
    [
      'Green energy',
      'Private equity',
      'Marketing',
      'News',
      'Broadcast television',
      'Advertising',
      'Computer animation',
      'Video games',
      'Interactive media',
    ],
  );
  for (const [, question, insight, project] of perspectives) {
    assert.ok(question.endsWith('?') && insight.length > 0 && verified.includes(project));
  }
});
test('the process takes the same sales decision through human review and rollout', () => {
  assert.deepEqual(
    phases.map(([phase]) => phase),
    ['Brief', 'Storyboard', 'Prototype', 'Review', 'Rollout'],
  );
  assert.ok(phases.every(([, title, description, deliverable]) => title && description && deliverable));
  assert.match(phases[3][2], /reviewer/);
  assert.match(phases[4][2], /Salesforce/);
});

test('direct links select exactly one of the projects in the hero', () => {
  features.forEach(({ id, tone }, i) => {
    assert.equal(featureIndex('?ref=portfolio&focus=' + id), i);
    assert.ok(['light', 'dark'].includes(tone));
  });
  for (const search of ['', '?focus=', '?focus=unlisted', '?focus=constructor']) {
    assert.equal(featureIndex(search), -1);
  }
});
test('the aircraft detail view uses a local WebP image', () => {
  const asset = readFileSync(new URL('../src/concept/media/albatross35-detail.webp', import.meta.url));
  assert.equal(asset.toString('ascii', 0, 4), 'RIFF');
  assert.equal(asset.toString('ascii', 8, 12), 'WEBP');
});
test('forward and reverse scroll crossings select the correct business story', () => {
  const position = (y) =>
    chapterAt(
      [0, 700, 1400, 2100, 2800].map((t) => t - y),
      420,
    );
  assert.deepEqual(
    [0, 279, 280, 1000, 1800, 2480, 3200, 940, 0].map(position),
    [0, 0, 1, 2, 3, 4, 4, 1, 0],
  );
});
