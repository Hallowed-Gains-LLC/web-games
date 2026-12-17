# What Kind of Lutheran Are You? 🌹

*Twenty questions. Nineteen kinds of Missouri Synod Lutheran.*

An affectionate quiz for LCMS Lutherans: altars, hymnals, close communion,
potlucks and the Formula of Concord. About four minutes, one question at a
time, ending in a result you can send to a friend.

🎮 **[hallowedgains.com/games/which-lutheran](https://hallowedgains.com/games/which-lutheran/)**

The idea of a triangle plus a worship scale came from Ordo's "What kind of
Anglican are you?" test. The questions, the types, the scoring and the code
here are our own.

## How it works

- **Two measures.** Every answer adds points:
  - **The triangle.** Points go to three corners: **Altar** (the Sacrament,
    the fathers, the church year), **Book of Concord** (doctrine, rightly
    taught and confessed) and **Mission Field** (outreach and the neighbor).
    How they split puts your dot on the triangle.
  - **The worship scale.** A separate scale runs from **praise band** to
    **chanted liturgy**.
- **Nineteen results:**
  - **Near one corner, six:** Evangelical Catholic / Campus Chapel, Page 15
    / Bible Class, and Löhe / Ablaze!.
  - **Between two corners, six:** Gnesio-Lutheran / Small Catechism,
    Convention Delegate / Lutheran Hour, and Mercy / Front Porch.
  - **In the middle, two:** Decently and in Order / Potluck.

  Each of those pairs is the high-church and the low-church side of one spot.

  - **Far into a corner, three:** Allegedly Crypto-Papist, Doctrinal Review
    Committee and Purpose-Driven.
  - **Off the triangle, two:** a few answers also score **pietism** (the
    warm heart) or **irenicism** (common ground with other churches). When one
    of those outweighs all three corners, you are a **Pietist** or a
    **Philippist**.
- **Sharing.** "Share link" sends a link like
  `…/which-lutheran/#r=page15~30~55~15~70`. That is the type and the
  percentages, so nothing is stored anywhere. Whoever opens it sees your
  result first, then gets both dots on one triangle when they finish.
  "Save picture" makes a 1080 × 1350 card for posting.
- Answers are shown in a shuffled order. Keys 1–4 pick an answer, and
  Backspace goes back.
- The last result is kept in `localStorage` under `wkl_last`.

## Files

| File | What it is |
|---|---|
| `quiz.js` | Every word: the twenty questions with each answer's points, and the nineteen types (name, tagline, description, habitat, hymn, reading, "watch out"). |
| `score.js` | The scoring: sums, the type rules, and the share-link format. No DOM, so Node can test it. |
| `index.html` | The page: start, questions, result, the triangle, the share card. |
| `tools/check.cjs` | `node which-lutheran/tools/check.cjs`. It checks the data, that every type can be reached, how random answers spread over the types, and that share links round-trip. |
| `tools/make-images.cjs` | Draws `icon-192.png`, `icon-512.png` and `og.png` (the link preview) from the Luther rose in `index.html`, with Playwright. |

## Scoring

`score.js` sums each answer's `s` (Altar), `d` (Book of Concord), `m` (Mission
Field), `w` (worship), `p` (pietism) and `i` (irenicism). The dot is
`s`, `d` and `m` as shares of their total. Worship is `w` measured against the
most this quiz can give, so 50% and up counts as high church. Then, in order
(`RULES` in `score.js`):

1. **Pietist**, if `p` is at least 6 and above every corner's score.
   **Philippist** follows the same rule with `i`.
2. **A far corner**, if one corner holds at least 62% of the triangle.
3. **The middle**, if no corner holds more than 40%.
4. **Between two corners**, if the second corner has at least 72% of the
   first corner's share.
5. **Near one corner**, otherwise.

The thresholds were tuned with `tools/check.cjs`, so that every type is
reachable and no type takes more than a quarter of random results. Random
answers aren't real people: they pile up in the middle, and rarely land in
the far corners or the specials, which is the intent. **Run the script after
any change to the points or the rules.**

## Getting it right

The types are meant as gentle ribbing among friends: every one is a real
kind of person in an LCMS pew, and each "watch out" is the sort of thing a
friend would say. A few facts the text leans on, in case they're questioned:

- **Weekly Communion:** the Apology (XXIV) says the Mass is celebrated
  "every Lord's Day and on the other festivals."
- **"Falsely accused of abolishing the Mass":** Augsburg Confession XXIV.
- **Mary as ever-virgin and Mother of God:** the Smalcald Articles and the
  Formula of Concord (SD VIII).
- **The sign of the cross:** the Small Catechism's morning and evening
  prayers.
- **Page 15:** the Common Service in *The Lutheran Hymnal* (1941). Lutheran
  Service Book's Divine Service Setting Three is its successor.
- **Löhe:** sent pastors to America and helped found the Fort Wayne
  seminary (1846).
- **The Lutheran Hour:** has been on the air since 1930.
- **Walther:** the last thesis of *Law and Gospel* is that the Gospel must
  predominate.
- **Article X of the Formula of Concord:** adiaphora and offense.
- **The Variata:** Melanchthon's 1540 revision of the Augsburg Confession,
  the reason for "Unaltered" in some church names.

Hymn titles are given without numbers, so a hymnal edition can't make them
wrong.
