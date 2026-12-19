# What Kind of Lutheran Are You? 🌹

*Twenty-six questions. Nineteen kinds of Missouri Synod Lutheran.*

An affectionate quiz for LCMS Lutherans: altars, hymnals, close communion,
potlucks and the Formula of Concord. About five minutes, one question at a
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
- **Sharing.** "Share link" and "Share on Facebook" both share a link like
  `…/which-lutheran/r/page15/?r=page15~30~55~15~70`:
  - **`r/page15/` is that result's own small page.** Its link-preview tags and
    1200 × 630 card name the result, so Facebook, Messages and WhatsApp
    preview "I'm a Page 15 Lutheran" instead of the generic quiz card. These
    crawlers read the tags without running scripts, which is why every result
    needs a real page. `tools/make-share-pages.cjs` writes all nineteen.
  - **`?r=` is the type and the percentages**, so nothing is stored anywhere.
    The page passes them to the quiz as `#r=…`. Whoever opens the link sees
    your result first, then gets both dots on one triangle when they finish.
    Old `#r=` links still work.
  - **"Share on Facebook"** opens Facebook's share dialog (`sharer.php`) for
    that link. Facebook no longer accepts preset text, so the card is what
    carries the result.
  - **"Save picture"** makes a 1080 × 1350 card for posting.
- **The result shows its working.** Under the triangle are your actual
  percentages and worship score. "What put you here" quotes up to three of
  your own answers that weighed most toward your result (`reasons()` in
  `score.js`). Each type also names a Lutheran forebear and a coffee.
- Answers are shown in a shuffled order. Keys 1–5 pick an answer, and
  Backspace goes back.
- The last result is kept in `localStorage` under `wkl_last`, and its
  answers under `wkl_picks` (dropped if the questions change).

## Files

| File | What it is |
|---|---|
| `quiz.js` | Every word: the twenty-six questions (four or five answers each) with each answer's points, and the nineteen types (name, tagline, description, habitat, hymn, reading, Lutheran forebear, coffee, "watch out"). |
| `score.js` | The scoring: sums, the type rules, and the share-link format. No DOM, so Node can test it. |
| `index.html` | The page: start, questions, result, the triangle, the share card. |
| `tools/check.cjs` | `node which-lutheran/tools/check.cjs`. It checks the data, that every type can be reached, how random answers spread over the types, and that share links round-trip. |
| `tools/make-share-pages.cjs` | Writes `r/<key>/index.html` (preview tags, then a redirect into the quiz) and `r/<key>/og.png` for every type, from `quiz.js`. Re-run it after renaming a type or changing a tagline; `check.cjs` fails until you do. |
| `r/` | The generated share pages. Don't edit by hand. |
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
friend would say. The quiz was reviewed claim by claim with the
`lcms-theology` skill (Hallowed-Gains-LLC/claude-skills), which has the
sources. The facts the text leans on:

| Claim in the quiz | Source |
|---|---|
| Weekly Communion: the Mass is celebrated "every Lord's Day and on the other festivals" | Apology XXIV.1 ([bookofconcord.org](https://bookofconcord.org/defense/of-the-mass/)) |
| "Falsely accused of abolishing the Mass" | Augsburg Confession XXIV ([bookofconcord.org](https://bookofconcord.org/augsburg-confession/of-the-mass/)) |
| Mary honored as Mother of God and ever-virgin, never invoked | FC SD VIII.24 ([bookofconcord.org](https://bookofconcord.org/solid-declaration/person-of-christ/)); Apology XXI.27 ([bookofconcord.org](https://bookofconcord.org/defense/of-the-invocation-of-saints/)) |
| The sign of the cross, morning and evening | the Small Catechism's daily prayers ([bookofconcord.org](https://bookofconcord.org/small-catechism/appendix-i/)) |
| Page 15 = *The Lutheran Hymnal*'s Communion service; LSB Setting Three is its successor, with "Thee" changed to "You" | [Hymnary, LSB p. 184](https://hymnary.org/hymn/LSB2006/184) |
| "Speak with the pastor before communing" | CTCR, *Guidelines for … Communion Statements* (2014) |
| St. Michael and Holy Cross are LSB festivals; St. Lucia a commemoration | CPH on LSB's [feasts and festivals](https://blog.cph.org/read/church-year/feasts-festivals) and [commemorations](https://blog.cph.org/read/church-year/commemorations) |
| Löhe helped found the Fort Wayne seminary (1846) | [ctsfw.edu](https://www.ctsfw.edu/?p=3262) |
| The Lutheran Hour first aired in 1930 (with a pause in the Depression) | [lhm.org](https://www.lhm.org/the-lutheran-hour/history/) |
| The LCMS Youth Gathering, about 20,000 people | [Reporter, 2025](https://reporter.lcms.org/2025/gathering-endure-in-christ/) |
| Article X of the Formula: adiaphora and offense | [FC SD X](https://bookofconcord.org/solid-declaration/church-rites-adiaphora/) |
| Walther's last thesis: the Gospel must predominate | *Law and Gospel*, Thesis XXV |
| Individual cups approved by the Synod in 1944; the common cup also used | CTCR, *Proper Administration of the Lord's Supper* (2025) ([PDF](https://files.lcms.org/dl/f/ctcr-report-with-letter-proper-administration-lords-supper)) |
| Wine, with non-alcoholic wine accepted; grape juice opposed | same CTCR report; 2001 Res. 3-16 |
| First Communion before confirmation is a congregation's decision | LCMS Youth Ministry study (1998) ([PDF](https://files.lcms.org/dl/f/0DBFB1C8-DE42-449F-AE54-5DDFE0E42F64)) |
| Incense is an adiaphoron; Psalm 141:2 in the King James wording | FC SD X ([bookofconcord.org](https://bookofconcord.org/solid-declaration/church-rites-adiaphora/)) |
| The Annunciation (March 25) and St. Mary, Mother of Our Lord (August 15) are LSB feasts | [CPH, LSB feasts and festivals](https://blog.cph.org/read/church-year/feasts-festivals) |
| The forebears' one-liners (Chemnitz's *Examination of the Council of Trent*, Ziegenbalg in India in 1706, Löhe's deaconess house, Calov's twelve-volume *Systema*, Wichern's Inner Mission and Advent wreath, and the rest) | standard histories; the facts are deliberately the well-known ones |
| The Variata: Melanchthon's revised Augsburg Confession, why "Unaltered" appears in some church names | Bente, *Historical Introductions* ([bookofconcord.org](https://bookofconcord.org/other-resources/historical-introductions/)) |

- **Hymn titles** are given without numbers, so a hymnal edition can't
  make them wrong.
- **The icon** is the Luther rose, which is public domain, and not the
  LCMS cross, which is a trademark. The start page says the quiz is not
  affiliated with the Synod.
- **No Scripture is quoted** beyond 1 Corinthians 14:40, in the King James
  wording (public domain).
