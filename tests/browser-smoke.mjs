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

  // Hash navigation and detail tabs.
  await page.locator('.grid [data-z="1"]').click();
  await page.waitForURL(/#el-h$/);
  assert.ok(await page.locator('[role="tablist"] [role="tab"]').count() === 10);
  await page.locator('[data-i="2"]').click();
  assert.ok(await page.locator('.stage').count() > 0, 'atom tab should show the simplified atom model');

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

  // Reduced-motion preference is honored by the existing CSS rule.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const transitionDuration = await page.locator('#lg').evaluate(el => getComputedStyle(el).transitionDuration);
  assert.ok(transitionDuration.split(',').every(value => parseFloat(value) === 0), 'reduced motion should disable transitions');
  assert.deepEqual(errors, [], 'page should not emit uncaught JavaScript errors');

  console.log('PASS: 118 tiles, phone overflow, bilingual toggle, element navigation/tabs, atom builder arithmetic, laptop fit, reduced motion.');
} finally {
  await browser.close();
}
