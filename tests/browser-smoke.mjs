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

  // Phone-width table remains scrollable while the document itself stays within the viewport.
  const phoneLayout = await page.locator('.scroll').evaluate(el => ({
    clientWidth: el.clientWidth,
    scrollWidth: el.scrollWidth,
    pageWidth: document.documentElement.scrollWidth
  }));
  assert.ok(phoneLayout.scrollWidth > phoneLayout.clientWidth, 'table should have a horizontal scroll area at phone width');
  assert.ok(phoneLayout.pageWidth <= 390, 'document should not overflow horizontally on a phone');

  // Check the element-page tabs in both interface directions at phone width.
  await page.locator('.grid [data-z="1"]').click();
  await page.waitForURL(/#el-h$/);
  await page.waitForSelector('[role="tablist"] [role="tab"]');
  assert.equal(await page.locator('[role="tablist"] [role="tab"]').count(), 10);
  const tabLayout = await page.locator('[role="tablist"]').evaluate(el => ({
    clientWidth: el.clientWidth,
    scrollWidth: el.scrollWidth,
    buttons: [...el.querySelectorAll('[role="tab"]')].map(b => {
      const r = b.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, height: r.height };
    }),
    bounds: el.getBoundingClientRect().toJSON()
  }));
  assert.ok(tabLayout.scrollWidth <= tabLayout.clientWidth + 1, 'English phone tabs should wrap instead of being clipped');
  assert.ok(tabLayout.buttons.every(b => b.height >= 44 && b.left >= tabLayout.bounds.left - 1 && b.right <= tabLayout.bounds.right + 1), 'phone tabs should be comfortably tappable and within their container');

  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  assert.equal(await page.locator('#ttl').textContent(), 'متحف العناصر');
  const arabicTabs = await page.locator('[role="tablist"]').evaluate(el => ({
    clientWidth: el.clientWidth,
    scrollWidth: el.scrollWidth,
    buttons: [...el.querySelectorAll('[role="tab"]')].map(b => {
      const r = b.getBoundingClientRect();
      return { left: r.left, right: r.right, height: r.height };
    }),
    bounds: el.getBoundingClientRect().toJSON()
  }));
  assert.ok(arabicTabs.scrollWidth <= arabicTabs.clientWidth + 1, 'Arabic phone tabs should wrap without clipping');
  assert.ok(arabicTabs.buttons.every(b => b.height >= 44 && b.left >= arabicTabs.bounds.left - 1 && b.right <= arabicTabs.bounds.right + 1), 'Arabic phone tabs should remain tappable within the tab container');
  await page.locator('[data-i="2"]').click();
  assert.ok(await page.locator('.stage').count() > 0, 'atom tab should show the simplified atom model');
  assert.ok(await page.locator('.stage').evaluate(el => el.getBoundingClientRect().height >= 320), 'atom model stage should be larger and clearer');

  // Return to English, then verify atom builder arithmetic.
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.locator('#ab').click();
  await page.waitForURL(/#atom$/);
  await page.locator('[data-k="n"][data-d="1"]').click();
  assert.ok((await page.locator('.card').innerText()).includes('Mass number = protons + neutrons: 2'));

  // Laptop: periodic table grid should fit the 1280×800 viewport without horizontal or vertical clipping.
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.locator('.grid .tile').first().waitFor();
  const laptop = await page.locator('.grid').evaluate(el => {
    const r = el.getBoundingClientRect();
    return {
      tileWidth: parseFloat(getComputedStyle(el).gridTemplateColumns.split(' ')[0]),
      left: r.left, right: r.right, top: r.top, bottom: r.bottom,
      scrollClient: el.parentElement.clientWidth,
      scrollWidth: el.parentElement.scrollWidth
    };
  });
  assert.ok(laptop.tileWidth > 0 && laptop.tileWidth < 70, 'laptop fit mode should produce usable constrained tiles');
  assert.ok(laptop.left >= 0 && laptop.right <= 1280, 'whole periodic table should fit horizontally on laptop');
  assert.ok(laptop.bottom <= 800, 'whole periodic table grid should fit vertically on an 800px-high laptop viewport');
  assert.ok(laptop.scrollWidth <= laptop.scrollClient + 1, 'laptop table should not require horizontal scrolling');

  // Reduced-motion preference is honored.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const transitionDuration = await page.locator('#lg').evaluate(el => getComputedStyle(el).transitionDuration);
  assert.ok(transitionDuration.split(',').every(value => parseFloat(value) === 0), 'reduced motion should disable transitions');
  assert.deepEqual(errors, [], 'page should not emit uncaught JavaScript errors');

  console.log('PASS: 118 tiles, phone table scroll containment, English/Arabic tab sizing and tap targets, atom model, atom builder, 1280×800 table fit, reduced motion.');
} finally {
  await browser.close();
}
