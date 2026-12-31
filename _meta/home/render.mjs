// Renders journey.html to journey.pdf (A4 segments of one strip).
// Run from the repository root: node _meta/home/render.mjs
// Needs Playwright with Chromium; fails if any sheet's content overflows its trim.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + path.join(here, 'journey.html'), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);

const over = await page.evaluate(() => [...document.querySelectorAll('.sheet')].map(s => {
  const foot = s.querySelector('.foot').getBoundingClientRect().top;
  const box = s.getBoundingClientRect();
  let low = 0, wide = 0;
  for (const el of s.querySelectorAll(':scope > :not(.foot), :scope > :not(.foot) *')) {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    low = Math.max(low, r.bottom); wide = Math.max(wide, r.right);
  }
  const mm = px => Math.round(px * 25.4 / 96 * 10) / 10;
  return { sheet: s.dataset.sheet, spareAboveFooterMm: mm(foot - low), spareRightMm: mm(box.right - wide) };
}));
console.table(over);
const bad = over.filter(o => o.spareAboveFooterMm < 1 || o.spareRightMm < 0);
await page.pdf({ path: path.join(here, 'journey.pdf'), width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
await browser.close();
if (bad.length) { console.error('Overflow on sheet(s): ' + bad.map(b => b.sheet).join(', ')); process.exit(1); }
