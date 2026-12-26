import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));

try {
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.grid .tile');
  assert.equal(await page.locator('.grid .tile').count(), 118, 'periodic table should render all 118 elements');
  // At 360px, keep the welcome card compact enough that the table begins within the initial screen.
  const checkPhoneWelcome = async language => {
    const metrics = await page.locator('.welcome').evaluate(el => {
      const welcome = el.getBoundingClientRect();
      const grid = document.querySelector('.grid').getBoundingClientRect();
      return { welcomeHeight: welcome.height, gridTop: grid.top, welcomeLeft: welcome.left, welcomeRight: welcome.right, viewportWidth: innerWidth };
    });
    assert.ok(metrics.welcomeHeight <= 190, `${language} phone welcome card should be compact (<=190px), got ${metrics.welcomeHeight}px`);
    assert.ok(metrics.gridTop < 500, `${language} phone table should begin without much scrolling (top ${metrics.gridTop}px)`);
    assert.ok(metrics.welcomeLeft >= 0 && metrics.welcomeRight <= metrics.viewportWidth, `${language} welcome card should remain within phone viewport`);
  };
  await checkPhoneWelcome('English');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  await checkPhoneWelcome('Arabic');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');

  const checkBannerContainment = async (language, phone) => {
    const metrics = await page.locator('.element-banner').evaluate(el => {
      const rect = node => { const r=node.getBoundingClientRect(); return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}; };
      return {banner:rect(el), card:rect(el.closest('.card')), title:rect(el.querySelector('.element-title h2')), symbol:rect(el.querySelector('.hero')), name:rect(el.querySelector('.element-name')), figure:rect(el.querySelector('figure')), image:rect(el.querySelector('img')), viewportWidth:innerWidth};
    });
    for (const part of ['banner','title','symbol','name','figure','image']) {
      assert.ok(metrics[part].left >= metrics.banner.left - 1 && metrics[part].right <= metrics.banner.right + 1, `${language} ${phone?'phone':'laptop'} banner ${part} should stay within banner horizontally`);
      assert.ok(metrics[part].left >= metrics.card.left - 1 && metrics[part].right <= metrics.card.right + 1, `${language} ${phone?'phone':'laptop'} banner ${part} should stay within card horizontally`);
    }
    assert.ok(metrics.banner.left >= 0 && metrics.banner.right <= metrics.viewportWidth, `${language} banner card should stay within viewport width`);
    if (phone) {
      assert.ok(metrics.symbol.top < metrics.name.top && metrics.name.bottom <= metrics.figure.top + 2, `${language} phone banner should stack symbol, name, and image vertically`);
      assert.ok(metrics.figure.top >= metrics.title.bottom - 1, `${language} phone image should be below the title`);
    }
  };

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
  await checkBannerContainment('English', true);
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  await checkBannerContainment('Arabic', true);
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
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


  // Verify both language variants of the home and element banner at 1280×800.
  await page.locator('.grid [data-z="1"]').click();
  await page.waitForURL(/#el-h$/);
  await checkBannerContainment('English', false);
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  await checkBannerContainment('Arabic', false);
  await page.locator('#lg').click();
  await page.locator('#home').click();
  await page.waitForURL(/#table$/);
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  const laptopWelcome = await page.locator('.welcome').evaluate(el => {
    const w=el.getBoundingClientRect(), g=document.querySelector('.grid').getBoundingClientRect();
    return {height:w.height,top:g.top,left:w.left,right:w.right};
  });
  assert.ok(laptopWelcome.left >= 0 && laptopWelcome.right <= 1280 && laptopWelcome.top < 800, 'English laptop welcome and table should remain in viewport bounds');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  const laptopWelcomeAr = await page.locator('.welcome').evaluate(el => {
    const w=el.getBoundingClientRect(), g=document.querySelector('.grid').getBoundingClientRect();
    return {height:w.height,top:g.top,left:w.left,right:w.right};
  });
  assert.ok(laptopWelcomeAr.left >= 0 && laptopWelcomeAr.right <= 1280 && laptopWelcomeAr.top < 800, 'Arabic laptop welcome and table should remain in viewport bounds');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');

  // Reduced-motion preference is honored.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const transitionDuration = await page.locator('#lg').evaluate(el => getComputedStyle(el).transitionDuration);
  assert.ok(transitionDuration.split(',').every(value => parseFloat(value) === 0), 'reduced motion should disable transitions');
  assert.deepEqual(errors, [], 'page should not emit uncaught JavaScript errors');

  console.log('PASS: 118 tiles, 360px English/Arabic compact welcome and stacked element banner, 1280×800 English/Arabic banner containment and home layout, phone tab sizing/tap targets, atom model, atom builder, laptop table fit, reduced motion.');
} finally {
  await browser.close();
}
