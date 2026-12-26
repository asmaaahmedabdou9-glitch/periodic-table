import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));

try {
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.grid .tile');
  assert.equal(await page.locator('.grid .tile').count(), 118, 'periodic table should render all 118 elements');

  // Phone-width layout: verify the table can scroll horizontally without expanding the page.
  const phoneLayout = await page.locator('.scroll').evaluate(el => ({
    clientWidth: el.clientWidth,
    scrollWidth: el.scrollWidth,
    pageWidth: document.documentElement.scrollWidth
  }));
  assert.ok(phoneLayout.scrollWidth > phoneLayout.clientWidth, 'table should have a horizontal scroll area at phone width');
  assert.ok(phoneLayout.pageWidth <= 390, 'document should not overflow horizontally on a phone');

  // English -> Arabic -> English locale toggle.
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  assert.equal(await page.locator('#ttl').textContent(), 'متحف العناصر');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');

  // Hash navigation and scrollable, non-squashed phone tabs.
  await page.locator('.grid [data-z="1"]').click();
  await page.waitForURL(/#el-h$/);
  await page.waitForSelector('.tabs button[role="tab"]');
  const tabs = page.locator('.tabs button[role="tab"]');
  assert.equal(await tabs.count(), 10, 'element detail should expose all ten tabs');
  const strip = page.locator('.tabs');
  const stripMetrics = await strip.evaluate(el => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth }));
  assert.ok(stripMetrics.scrollWidth > stripMetrics.clientWidth, 'phone tab strip should scroll instead of squashing labels');
  await page.locator('[data-i="2"]').click();
  assert.ok(await page.locator('.stage').count() > 0, 'atom tab should show the simplified atom model');
  await page.locator('[data-i="9"]').click();
  const lastTabVisibleEn = await strip.evaluate(el => { const a=el.querySelector('[aria-selected="true"]').getBoundingClientRect(); const r=el.getBoundingClientRect(); return a.left>=r.left && a.right<=r.right; });
  assert.ok(lastTabVisibleEn, 'selected last English tab should be visible');
  // Repeat in Arabic RTL at a narrower phone viewport.
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  await page.setViewportSize({ width: 360, height: 800 });
  const stripMetricsAr = await strip.evaluate(el => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth }));
  assert.ok(stripMetricsAr.scrollWidth > stripMetricsAr.clientWidth, 'Arabic phone tabs should remain scrollable');
  await page.locator('[data-i="0"]').click();
  await page.locator('[data-i="9"]').click();
  const lastTabVisibleAr = await strip.evaluate(el => { const a=el.querySelector('[aria-selected="true"]').getBoundingClientRect(); const r=el.getBoundingClientRect(); return a.left>=r.left && a.right<=r.right; });
  assert.ok(lastTabVisibleAr, 'selected last Arabic tab should be visible');
  assert.ok(document.documentElement.scrollWidth <= 360, 'Arabic phone page should not overflow horizontally');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.setViewportSize({ width: 390, height: 844 });

  // Atom builder controls update mass-number arithmetic.
  await page.locator('#ab').click();
  await page.waitForURL(/#atom$/);
  await page.locator('[data-k="n"][data-d="1"]').click();
  assert.ok((await page.locator('.card').innerText()).includes('Mass number = protons + neutrons: 2'));

  // Laptop viewport and Fit Table sizing produce a positive, viewport-constrained tile.
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.locator('#ft').click();
  const tileWidth = await page.locator('.grid').evaluate(el => parseFloat(getComputedStyle(el).getPropertyValue('--t')));
  assert.ok(tileWidth > 0 && tileWidth < 70, 'fit mode should produce a usable constrained tile width');
  assert.ok(document.documentElement.scrollHeight <= 800, 'fit table should fit the 1280x800 viewport');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  assert.ok(document.documentElement.scrollHeight <= 800, 'Arabic fit table should fit the 1280x800 viewport');
  await page.locator('#lg').click();

  // Reduced-motion preference is honored by the existing CSS rule.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const transitionDuration = await page.locator('#lg').evaluate(el => getComputedStyle(el).transitionDuration);
  assert.ok(transitionDuration.split(',').every(value => parseFloat(value) === 0), 'reduced motion should disable transitions');
  assert.deepEqual(errors, [], 'page should not emit uncaught JavaScript errors');

  console.log('PASS: 118 tiles, phone overflow, bilingual toggle, element navigation/tabs, atom builder arithmetic, laptop fit, reduced motion.');
} finally {
  await browser.close();
}
