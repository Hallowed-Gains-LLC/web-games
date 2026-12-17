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

  /**
   * Which of the taker's own answers best explain their result, so the
   * result page can quote them ("You said…") instead of only describing a
   * type. Returns up to [count] question indexes, strongest first.
   *
   * An answer counts toward a type by the points it gave that type's
   * scales: its pole or poles (s, d, m), or p / i for the two specials;
   * for the middle types, how evenly it spread over all three poles. For a
   * high- or low-church type, worship points on the matching side add a
   * little, so a "chanted liturgy" answer explains "high church".
   */
  function reasons(questions, picks, key, count = 3) {
    const scales = scalesFor(key);
    const scored = [];
    questions.forEach((question, n) => {
      const a = question.a[picks[n]];
      if (!a) return;
      let v;
      if (scales.centre) {
        const parts = POLES.map((k) => a[k] || 0);
        v = Math.min(...parts) > 0 ? parts.reduce((x, y) => x + y, 0) : 0;
      } else {
        v = scales.keys.reduce((t, k) => t + (a[k] || 0), 0);
      }
      if (v > 0 && scales.high !== null) v += 0.25 * (a.w || 0) * (scales.high ? 1 : -1);
      if (v > 0) scored.push([v, n]);
    });
    scored.sort((x, y) => y[0] - x[0] || x[1] - y[1]);
    return scored.slice(0, count).map(([, n]) => n);
  }

  /** The scales a type is made of: {keys, centre, high (true/false/null)}. */
  function scalesFor(key) {
    if (key === 'pietist') return { keys: ['p'], centre: false, high: null };
    if (key === 'philippist') return { keys: ['i'], centre: false, high: null };
    for (const [pole, k] of Object.entries(EXTREMES)) if (k === key) return { keys: [pole], centre: false, high: null };
    for (const [place, pair] of Object.entries(PLACES)) {
      const i = pair.indexOf(key);
      if (i < 0) continue;
      return place === 'centre'
        ? { keys: POLES, centre: true, high: i === 0 }
        : { keys: place.split(''), centre: false, high: i === 0 };
    }
    throw new Error(`unknown type ${key}`);
  }

  const api = { RULES, score, typeFor, encode, decode, reasons };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WKLScore = api;
})(this);
