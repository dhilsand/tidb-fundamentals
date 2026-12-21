import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

// Exercise the same inline model the standalone file runs, without loading its DOM code.
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const model = html.match(/<script id="tidb-model">([\s\S]*?)<\/script>/);
assert.ok(model, 'Missing inline TiDB model');
const { lessons, txActions, replayTransactions, compareTransactions, transactionRecording } =
  runInNewContext(`${model[1]}\n({ lessons, txActions, replayTransactions, compareTransactions, transactionRecording })`);

test('the second writer waits in pessimistic mode but conflicts at optimistic commit', () => {
  const pending = compareTransactions('AbBbAuBu', true);
  assert.equal(pending.left.sessions.B.wait, 'u');
  assert.equal(pending.right.sessions.B.wait, null);
  assert.equal(pending.canAct('B', 'c'), false);
  assert.equal(pending.canAct('A', 'c'), true);

  const { left, right } = compareTransactions('AbBbAuBuAcBc', true);
  assert.equal(left.versions.at(-1).value, 300);
  assert.match(right.results.at(-1), /9007/);
  assert.equal(right.versions.at(-1).value, 200);
  assert.equal(right.sessions.B.write, null);
});

test('an optimistic writer reads its own buffered value and can commit after a rollback', () => {
  const state = replayTransactions('AbBbAuBuBrAxBc', 'rr', 'optimistic');
  assert.equal(state.read, 300);
  assert.equal(state.versions.at(-1).value, 300);
  assert.equal(state.versions.length, 2);
});

test('every enabled action through six steps keeps both mode replays valid', () => {
  function visit(log) {
    const pair = compareTransactions(log, true);
    assert.ok(pair, `Cannot replay ${log} in both modes`);
    if (log.length === 12) return;
    for (const id of ['A', 'B']) {
      for (const op of Object.keys(txActions)) {
        if (pair.canAct(id, op)) visit(log + id + op);
      }
    }
  }
  visit('');
});

test('pessimistic locking reads still resume and plain reads respect isolation', () => {
  const locked = compareTransactions('AbBbAuBlAc', false);
  assert.equal(locked.left.owner, 'B');
  assert.equal(locked.left.read, 200);
  const { left, right } = compareTransactions('AbBbAuBlAcBr', false);
  assert.equal(left.read, 100);
  assert.equal(right.read, 200);
});

test('isolation accepts ordinary reads and writes but locking reads belong to the locks lesson', () => {
  const isolation = lessons.find(lesson => lesson.id === 'isolation');
  const locks = lessons.find(lesson => lesson.id === 'locks');
  assert.equal(transactionRecording(isolation, 'AbBbAuBrAcBr').invalid, false);
  const recording = transactionRecording(isolation, 'AbBbAuBlAcBr');
  assert.equal(recording.invalid, true);
  assert.equal(recording.log, isolation.example);
  assert.equal(transactionRecording(locks, 'AbBbAuBlAcBr').invalid, false);
});

test('invalid recordings resume at the lesson prompt, not the end of the example', () => {
  const locks = lessons.find(lesson => lesson.id === 'locks');
  const modes = lessons.find(lesson => lesson.id === 'modes');
  for (const [lesson, log] of [[locks, 'zz'], [modes, 'AbAl'], [modes, 'AbBbAuBuBc']]) {
    const recording = transactionRecording(lesson, log);
    assert.equal(recording.invalid, true);
    assert.equal(recording.log, lesson.example);
    assert.equal(recording.step, lesson.pause);
  }
  for (const log of ['', 'AbBb']) {
    const recording = transactionRecording(modes, log);
    assert.equal(recording.invalid, false);
    assert.equal(recording.step, log.length / 2);
  }
});

test('lessons and articles stay 1:1 with no duplicate HTML IDs', () => {
  const articleIds = [...html.matchAll(/<article id="([^"]+)"/g)].map(m => m[1]);
  const lessonIds = lessons.map(lesson => lesson.id);
  assert.deepEqual([...articleIds].sort(), [...lessonIds].sort());
  assert.equal(articleIds.length, new Set(articleIds).size, 'Duplicate article IDs found');

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  assert.deepEqual([...duplicates], [], `Duplicate HTML IDs found: ${[...duplicates].join(', ')}`);
});

test('image assets exist and every img element has non-empty alt text', () => {
  const imageRefs = [...new Set([...html.matchAll(/images\/[^"'\s)]+/g)].map(m => m[0]))];
  assert.ok(imageRefs.length > 0, 'Expected at least one image reference');
  for (const ref of imageRefs) {
    assert.ok(existsSync(new URL(`../${ref}`, import.meta.url)), `Missing image asset: ${ref}`);
  }

  const imgTags = [...html.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  assert.ok(imgTags.length > 0, 'Expected at least one <img> element');
  for (const tag of imgTags) {
    const alt = tag.match(/\balt="([^"]*)"/);
    assert.ok(alt && alt[1].trim().length > 0, `Image missing non-empty alt text: ${tag}`);
  }
});

test('internal #lesson links and movedSections resolve to valid lessons, sections, and variants', () => {
  const lessonMap = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const h2Count = new Map();
  for (const m of html.matchAll(/<article id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)) {
    h2Count.set(m[1], (m[2].match(/<h2>/g) || []).length);
  }

  function assertValidFragment(raw, source) {
    const params = new URLSearchParams(raw.replace(/&amp;/g, '&'));
    const id = params.get('lesson');
    assert.ok(lessonMap.has(id), `${source}: unknown lesson "${id}" in #${raw}`);
    const lesson = lessonMap.get(id);
    if (params.has('section')) {
      const section = Number(params.get('section'));
      const max = h2Count.get(id) || 0;
      assert.ok(Number.isInteger(section) && section >= 1 && section <= max,
        `${source}: invalid section ${params.get('section')} for lesson "${id}" (max ${max})`);
    }
    if (params.has('variant')) {
      const variant = params.get('variant');
      assert.ok(lesson.modes && Object.hasOwn(lesson.modes, variant),
        `${source}: unknown variant "${variant}" for lesson "${id}"`);
    }
  }

  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    assertValidFragment(m[1], 'href');
  }

  const movedMatch = html.match(/const movedSections=\{([\s\S]*?)\};/);
  assert.ok(movedMatch, 'Missing movedSections mapping');
  for (const m of movedMatch[1].matchAll(/"([^"]+)":"([^"]+)"/g)) {
    assertValidFragment(`lesson=${m[2]}`, `movedSections[${m[1]}]`);
  }
});

test('external links, lesson refs, and inline model strings follow hygiene rules', () => {
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    assert.match(m[0], /\brel="[^"]*\bnoopener\b[^"]*"/, `External link missing rel="noopener": ${m[0]}`);
  }

  for (const lesson of lessons) {
    const entries = Object.entries(lesson.refs ?? {});
    assert.ok(entries.length > 0, `Lesson "${lesson.id}" must have at least one doc ref`);
    for (const [label, path] of entries) {
      assert.ok(typeof path === 'string' && path.trim().length > 0,
        `Lesson "${lesson.id}" ref "${label}" has empty path`);
    }
  }

  assert.equal(model[1].includes('\\\\n'), false, 'Found double-escaped \\\\n literal inside tidb-model script');
});
