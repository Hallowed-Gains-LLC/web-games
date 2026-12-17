#!/usr/bin/env node
/*
 * Draws the quiz's images from the Luther rose in index.html, with the
 * preinstalled Playwright Chromium:
 *
 *     node which-lutheran/tools/make-images.cjs
 *
 *   icon-192.png, icon-512.png  the menu card and browser icons
 *   og.png                      the 1200 × 630 preview when a link is shared
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
// The rose's <symbol>, lifted out of the page so there is one drawing.
const symbol = html.match(/<symbol id="luther-rose"[\s\S]*?<\/symbol>/)[0];
const defs = `<svg width="0" height="0" style="position:absolute"><defs>${symbol}</defs></svg>`;
const rose = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><use href="#luther-rose"/></svg>`;

const page = (body, w, h) => `<!DOCTYPE html><html><body style="margin:0;width:${w}px;height:${h}px;overflow:hidden">${defs}${body}</body></html>`;

const icon = (size) => page(
  `<div style="width:${size}px;height:${size}px;background:#f8f2e4;display:flex;align-items:center;justify-content:center">${rose(Math.round(size * 0.86))}</div>`,
  size, size);

const og = page(`
  <div style="width:1200px;height:630px;background:#f8f2e4;display:flex;align-items:center;gap:56px;padding:0 80px;box-sizing:border-box;border-top:18px solid #1f3a64;font-family:Georgia,serif">
    ${rose(330)}
    <div>
      <div style="font-size:74px;line-height:1.08;color:#1f3a64">What Kind of Lutheran Are You?</div>
      <div style="font-size:34px;color:#75695a;margin-top:26px;font-style:italic">Twenty-six questions. Nineteen kinds of Missouri Synod Lutheran.</div>
    </div>
  </div>`, 1200, 630);

(async () => {
  const browser = await chromium.launch();
  const shots = [['icon-192.png', icon(192), 192, 192], ['icon-512.png', icon(512), 512, 512], ['og.png', og, 1200, 630]];
  for (const [name, content, w, h] of shots) {
    const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.setContent(content);
    await p.screenshot({ path: path.join(dir, name) });
    console.log('wrote', name);
  }
  await browser.close();
})();
