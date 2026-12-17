/*
 * What Kind of Lutheran Are You? — the scoring, kept apart from the page so
 * tools/check.cjs can run it in Node. No DOM, no randomness.
 *
 * score(questions, picks) adds up each picked answer's points and returns:
 *   shares   {s, d, m}: how the three poles split, summing to 1. This is the
 *            dot on the triangle.
 *   worship  0 (praise band) to 1 (chanted liturgy); 0.5 and up is "high".
 *   raw      the plain sums, including p (pietism) and i (irenicism).
 * typeFor(result) turns that into one of quiz.js's types. README.md →
 * "Scoring" explains the rules and where the thresholds came from.
 */
(function (root) {
  'use strict';

  const POLES = ['s', 'd', 'm'];

  // Where a type is chosen. Tuned with tools/check.cjs so that every type
  // is reachable and none swallows the rest; change them only together
  // with a run of that script.
  const RULES = {
    special: 6,      // p (or i) at least this, and above every pole score
    extreme: 0.62,   // one pole's share at least this
    centre: 0.40,    // no pole's share above this
    blend: 0.72,     // second pole at least this fraction of the first
  };

  // The types for the six one-pole and six two-pole places, high and low.
  const PLACES = {
    s: ['evangelicalCatholic', 'campusChapel'],
    d: ['page15', 'bibleClass'],
    m: ['lohe', 'ablaze'],
    sd: ['gnesio', 'smallCatechism'],
    dm: ['convention', 'lutheranHour'],
    sm: ['mercy', 'frontPorch'],
    centre: ['decently', 'potluck'],
  };
  const EXTREMES = { s: 'cryptoPapist', d: 'doctrinalReview', m: 'purposeDriven' };

  /** Sums the points of the picked answers (picks[i] = answer index, or null). */
  function score(questions, picks) {
    const raw = { s: 0, d: 0, m: 0, p: 0, i: 0, w: 0 };
    let worshipRange = 0;
    questions.forEach((question, n) => {
      // The worship scale is measured against what this quiz can give, so
      // a quiz edit doesn't silently shift where "high church" starts.
      worshipRange += Math.max(...question.a.map((a) => Math.abs(a.w || 0)));
      const answer = question.a[picks[n]];
      if (!answer) return;
      for (const k of Object.keys(raw)) raw[k] += answer[k] || 0;
    });
    const total = raw.s + raw.d + raw.m;
    const shares = total > 0
      ? { s: raw.s / total, d: raw.d / total, m: raw.m / total }
      : { s: 1 / 3, d: 1 / 3, m: 1 / 3 };
    const worship = worshipRange > 0 ? 0.5 + raw.w / (2 * worshipRange) : 0.5;
    return { raw, shares, worship: Math.min(1, Math.max(0, worship)) };
  }

  /** The type key for a score() result. */
  function typeFor(result) {
    const { raw, shares, worship } = result;
    const poleMax = Math.max(raw.s, raw.d, raw.m);
    // The two specials sit off the triangle: a heart for devotion (p) or
    // for common ground (i) that outweighs every pole.
    if (raw.p >= RULES.special && raw.p > poleMax && raw.p >= raw.i) return 'pietist';
    if (raw.i >= RULES.special && raw.i > poleMax) return 'philippist';

    const ranked = POLES.slice().sort((a, b) => shares[b] - shares[a]);
    const [first, second] = ranked;
    if (shares[first] >= RULES.extreme) return EXTREMES[first];

    const half = worship >= 0.5 ? 0 : 1;
    if (shares[first] <= RULES.centre) return PLACES.centre[half];
    if (shares[second] >= RULES.blend * shares[first]) {
      // Blend keys are written in s, d, m order.
      const key = POLES.filter((p) => p === first || p === second).join('');
      return PLACES[key][half];
    }
    return PLACES[first][half];
  }

  /*
   * A result in a share link: key~s~d~m~w, each number a whole percent.
   * decode() returns null for anything that doesn't fit, so a mangled link
   * just opens the quiz.
   */
  function encode(key, result) {
    const pct = (v) => Math.round(v * 100);
    return [key, pct(result.shares.s), pct(result.shares.d), pct(result.shares.m), pct(result.worship)].join('~');
  }

  function decode(text, types) {
    const parts = String(text || '').split('~');
    if (parts.length !== 5 || !Object.prototype.hasOwnProperty.call(types, parts[0])) return null;
    const nums = parts.slice(1).map(Number);
    if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 100)) return null;
    const sum = nums[0] + nums[1] + nums[2];
    if (sum < 97 || sum > 103) return null;
    return {
      key: parts[0],
      shares: { s: nums[0] / sum, d: nums[1] / sum, m: nums[2] / sum },
      worship: nums[3] / 100,
    };
  }

  const api = { RULES, score, typeFor, encode, decode };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WKLScore = api;
})(this);
