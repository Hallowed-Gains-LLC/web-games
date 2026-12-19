#!/usr/bin/env node
/*
 * Checks the quiz's data and scoring. Run after editing quiz.js or score.js:
 *
 *     node which-lutheran/tools/check.cjs
 *
 * 1. Every question has four answers with known keys; every type has every
 *    field the result page shows.
 * 2. Every type can be reached: a search over answers finds a set of picks
 *    that lands on it (and prints one).
 * 3. How 200,000 random quiz-takers spread over the types, so no type
 *    swallows the rest. Random picks aren't real people, but a type that
 *    random people almost never get is a type real people never get.
 * 4. Share links round-trip.
 * 5. Every type has a share page (r/<key>/) that matches its name and tagline.
 * Exits non-zero on any failure.
 */
'use strict';

const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'quiz.js'));
const { questions, types } = window.WKL;
const S = require(path.join(__dirname, '..', 'score.js'));

let failed = false;
const fail = (msg) => { failed = true; console.error('FAIL:', msg); };

// -- 1. data ------------------------------------------------------------
const KEYS = new Set(['t', 's', 'd', 'm', 'w', 'p', 'i']);
questions.forEach((q, n) => {
  if (!q.q) fail(`question ${n + 1} has no text`);
  // Four or five answers: more crowds a phone screen and the 1–5 keys.
  if (q.a.length < 4 || q.a.length > 5) fail(`question ${n + 1} has ${q.a.length} answers`);
  q.a.forEach((a, k) => {
    for (const key of Object.keys(a)) if (!KEYS.has(key)) fail(`question ${n + 1} answer ${k + 1}: unknown key ${key}`);
    if (!a.t) fail(`question ${n + 1} answer ${k + 1} has no text`);
  });
});
const FIELDS = ['name', 'place', 'tagline', 'body', 'habitat', 'hymn', 'read', 'watch', 'forebear', 'coffee'];
for (const [key, t] of Object.entries(types)) {
  for (const f of FIELDS) if (!t[f]) fail(`type ${key} has no ${f}`);
}

// -- 2. reachability ----------------------------------------------------
let seed = 12345;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const randomPicks = () => questions.map((q) => Math.floor(rand() * q.a.length));
const typeOf = (picks) => S.typeFor(S.score(questions, picks));

// A hill-climb per type: change one answer at a time toward the type,
// scored by how many random restarts it takes. Cheap and good enough.
function find(target) {
  for (let restart = 0; restart < 400; restart++) {
    const picks = randomPicks();
    for (let step = 0; step < 400; step++) {
      if (typeOf(picks) === target) return picks;
      const n = Math.floor(rand() * questions.length);
      picks[n] = Math.floor(rand() * questions[n].a.length);
    }
  }
  return null;
}
console.log('Reachability (one set of picks per type, answers numbered from 1):');
for (const key of Object.keys(types)) {
  const picks = find(key);
  if (!picks) { fail(`type ${key} is unreachable`); continue; }
  console.log(`  ${key.padEnd(20)} ${picks.map((p) => p + 1).join('')}`);
  // The result page quotes the answers behind a result; there must be some.
  if (S.reasons(questions, picks, key).length === 0) fail(`no answers explain ${key} for ${picks.join('')}`);
}

// -- 3. spread ----------------------------------------------------------
const N = 200000;
const counts = Object.fromEntries(Object.keys(types).map((k) => [k, 0]));
for (let n = 0; n < N; n++) counts[typeOf(randomPicks())]++;
console.log(`\nRandom quiz-takers (${N.toLocaleString()}):`);
for (const [key, c] of Object.entries(counts).sort((a, b) => b[1] - a[1])) {
  const pct = (100 * c) / N;
  console.log(`  ${key.padEnd(20)} ${pct.toFixed(2).padStart(6)}%`);
  if (pct > 25) fail(`${key} takes ${pct.toFixed(1)}% of random results`);
}

// Someone who always picks the most of one scale lands at or beyond it.
// Where a question has no answer on that scale, they take the most neutral
// one (the fewest points on the other scales), as a person with that leaning would;
// defaulting to the first answer instead piles up whatever it happens to
// score.
const others = (a, k) => ['s', 'd', 'm', 'p', 'i'].filter((x) => x !== k).reduce((t, x) => t + (a[x] || 0), 0);
const always = (k) => questions.map((q) => {
  const best = Math.max(...q.a.map((a) => a[k] || 0));
  const pool = q.a.map((a, i) => i).filter((i) => (q.a[i][k] || 0) === best);
  return pool.reduce((m, i) => (others(q.a[i], k) < others(q.a[m], k) ? i : m), pool[0]);
});
const expect = { s: ['cryptoPapist'], d: ['doctrinalReview'], m: ['purposeDriven'], p: ['pietist'], i: ['philippist'] };
console.log('\nAlways picking the most of one scale:');
for (const [k, want] of Object.entries(expect)) {
  const got = typeOf(always(k));
  console.log(`  ${k} → ${got}`);
  if (!want.includes(got)) fail(`always-${k} gave ${got}, expected ${want.join(' or ')}`);
}

// -- 4. share links -----------------------------------------------------
for (let n = 0; n < 1000; n++) {
  const result = S.score(questions, randomPicks());
  const key = S.typeFor(result);
  const back = S.decode(S.encode(key, result), types);
  if (!back || back.key !== key || Math.abs(back.worship - result.worship) > 0.006) {
    fail(`share link did not round-trip: ${S.encode(key, result)}`);
    break;
  }
}
for (const bad of ['', 'nope~1~2~3~4', 'page15~50~50~50~50', 'page15~a~b~c~d', '__proto__~33~33~34~50', 'page15~33~33~34']) {
  if (S.decode(bad, types) !== null) fail(`decode accepted ${JSON.stringify(bad)}`);
}

// -- 5. share pages -----------------------------------------------------
// r/<key>/ is generated by tools/make-share-pages.cjs; a renamed type or a
// changed tagline needs that script re-run, or links preview the old words.
{
  const fs = require('fs');
  const path = require('path');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  for (const [key, t] of Object.entries(types)) {
    const dir = path.join(__dirname, '..', 'r', key);
    const page = path.join(dir, 'index.html');
    if (!fs.existsSync(page) || !fs.existsSync(path.join(dir, 'og.png'))) { fail(`no share page for ${key}: run tools/make-share-pages.cjs`); continue; }
    const html = fs.readFileSync(page, 'utf8');
    if (!html.includes(esc(t.name)) || !html.includes(esc(t.tagline))) fail(`share page for ${key} is out of date: run tools/make-share-pages.cjs`);
  }
}

console.log(failed ? '\nChecks FAILED' : '\nAll checks passed');
process.exit(failed ? 1 : 0);
