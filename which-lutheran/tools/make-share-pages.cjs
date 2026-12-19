#!/usr/bin/env node
/*
 * Writes one small share page per result, so a shared link previews the
 * result itself:
 *
 *     node which-lutheran/tools/make-share-pages.cjs
 *
 *   r/<key>/index.html  link-preview tags for that result, then a redirect
 *                       into the quiz with the sharer's percentages
 *   r/<key>/og.png      the 1200 × 630 preview card for that result
 *
 * Why: Facebook, Messages and WhatsApp build a link's preview from the page's
 * <meta property="og:…"> tags, which they read from the server without
 * running scripts. The quiz is one static page, so every result used to
 * preview as the same generic card. Each result now has its own URL with
 * its own tags; the percentages ride along in ?r=, which the preview
 * crawlers ignore and the redirect hands to the quiz as #r=.
 *
 * Re-run it whenever a type's name or tagline changes in quiz.js.
 * tools/check.cjs fails if a type has no page.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = path.join(__dirname, '..');
const GAME_URL = 'https://hallowedgains.com/games/which-lutheran/';

global.window = {};
require(path.join(dir, 'quiz.js'));
const { types } = window.WKL;

// Same rule as article() in index.html.
const article = (name) => (name === 'Decently and in Order' ? '' : /^[AEIOU]/.test(name) ? 'an' : 'a');
const iAm = (name) => ['I\u2019m', article(name), name].filter(Boolean).join(' ');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function sharePage(key, t) {
  const url = `${GAME_URL}r/${key}/`;
  const title = `${iAm(t.name)}. What kind of Lutheran are you?`;
  return `<!DOCTYPE html>
<!-- Written by tools/make-share-pages.cjs from quiz.js. Don't edit by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(t.tagline)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(t.tagline)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${iAm(t.name)}: ${t.tagline}`)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="192x192" href="../../icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="../../icon-512.png">
<script>
  // Into the quiz, carrying the sharer's result (?r=key~altar~concord~mission~worship)
  // as the #r= the quiz reads. No meta refresh: crawlers would follow it and
  // preview the quiz's generic card instead of this one.
  var r = new URLSearchParams(location.search).get('r');
  location.replace('../../' + (r ? '#r=' + encodeURIComponent(r) : ''));
</script>
</head>
<body style="font-family:Georgia,serif;background:#f8f2e4;color:#2a2522;padding:2rem">
<p>${esc(iAm(t.name))}. <a href="../../">What kind of Lutheran are you?</a></p>
</body>
</html>
`;
}

// The card: the Luther rose, "I'm a …", the type's name and its tagline.
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const symbol = html.match(/<symbol id="luther-rose"[\s\S]*?<\/symbol>/)[0];
const card = (t) => `<!DOCTYPE html><html><body style="margin:0;width:1200px;height:630px;overflow:hidden">
<svg width="0" height="0" style="position:absolute"><defs>${symbol}</defs></svg>
<div style="width:1200px;height:630px;box-sizing:border-box;background:#f8f2e4;border-top:18px solid #1f3a64;
  display:flex;flex-direction:column;justify-content:center;padding:0 80px;font-family:Georgia,serif">
  <div style="display:flex;align-items:center;gap:52px">
    <svg width="230" height="230" viewBox="0 0 100 100" style="flex:none"><use href="#luther-rose"/></svg>
    <div id="words" style="flex:1">
      <div style="font-size:36px;color:#75695a">${esc(['I\u2019m', article(t.name)].filter(Boolean).join(' '))}</div>
      <div id="name" style="font-size:82px;line-height:1.05;color:#1f3a64;font-weight:bold;margin:6px 0 20px">${esc(t.name)}</div>
      <div style="font-size:34px;line-height:1.3;color:#2a2522;font-style:italic">${esc(t.tagline)}</div>
    </div>
  </div>
  <div style="position:absolute;left:80px;right:80px;bottom:34px;display:flex;justify-content:space-between;
    font-family:system-ui,sans-serif;font-size:26px;color:#1f3a64">
    <span>What kind of Lutheran are you?</span><span>hallowedgains.com/games/which-lutheran</span>
  </div>
</div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const [key, t] of Object.entries(types)) {
    const out = path.join(dir, 'r', key);
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, 'index.html'), sharePage(key, t));
    await page.setContent(card(t));
    // Long names and taglines: shrink the name until the words clear the footer.
    await page.evaluate(() => {
      const name = document.getElementById('name');
      const words = document.getElementById('words');
      let size = 82;
      while (words.getBoundingClientRect().bottom > 540 && size > 44) name.style.fontSize = `${(size -= 4)}px`;
    });
    await page.screenshot({ path: path.join(out, 'og.png') });
    console.log('wrote r/' + key);
  }
  await browser.close();
})();
