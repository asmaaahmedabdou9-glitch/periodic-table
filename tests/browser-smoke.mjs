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
  const checkTabAccessibility = async language => {
    const semantics = await page.locator('[role="tablist"]').evaluate(el => {
      const tabs = [...el.querySelectorAll('[role="tab"]')];
      const selected = tabs.filter(tab => tab.getAttribute('aria-selected') === 'true');
      return {
        tablistCount: document.querySelectorAll('[role="tablist"]').length,
        tabCount: tabs.length,
        named: tabs.every(tab => Boolean(tab.textContent?.trim())),
        selectedCount: selected.length,
        selectedIndex: selected.length === 1 ? selected[0].dataset.i : null,
        panelCount: document.querySelectorAll('[role="tabpanel"]').length
      };
    });
    assert.equal(semantics.tablistCount, 1, `${language} element view should expose one tablist`);
    assert.equal(semantics.tabCount, 10, `${language} tablist should expose all ten tabs`);
    assert.ok(semantics.named, `${language} tabs should have accessible names`);
    assert.equal(semantics.selectedCount, 1, `${language} should mark exactly one tab selected`);
    assert.equal(semantics.selectedIndex, '0', `${language} should initially select Overview`);
    assert.equal(semantics.panelCount, 1, `${language} should expose one tabpanel`);
  };
  await checkTabAccessibility('English');
  const checkTabKeyboard = async language => {
    const overview = page.locator('[role="tab"][data-i="0"]');
    const images = page.locator('[role="tab"][data-i="1"]');
    assert.equal(await overview.evaluate(el => el.tagName), 'BUTTON', `${language} tabs should use native buttons for keyboard activation`);
    assert.equal(await overview.getAttribute('tabindex'), null, `${language} Overview tab should remain in the native tab order`);
    await overview.focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.i), '1', `${language} Images tab should receive keyboard focus after Tab`);
    const outline = await images.evaluate(el => getComputedStyle(el).outlineStyle);
    assert.notEqual(outline, 'none', `${language} keyboard-focused tab should show a visible focus outline`);
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('[role="tab"][aria-selected="true"]').getAttribute('data-i'), '1', `${language} Enter should activate the focused tab`);
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.i), '1', `${language} activation should retain focus on the active tab`);
    await overview.click();
    assert.equal(await page.locator('[role="tab"][aria-selected="true"]').getAttribute('data-i'), '0', `${language} should restore Overview as selected after the keyboard check`);
  };
  await checkTabKeyboard('English');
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
  await checkTabAccessibility('Arabic');
  await checkTabKeyboard('Arabic');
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
  // Atom-builder controls must support native keyboard activation and preserve focus.
  const protonMinus = page.locator('[data-k="p"][data-d="-1"]');
  const protonPlus = page.locator('[data-k="p"][data-d="1"]');
  await protonMinus.focus();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.d), '1', 'Tab from proton minus should move keyboard focus to proton plus');
  assert.notEqual(await protonPlus.evaluate(el => getComputedStyle(el).outlineStyle), 'none', 'keyboard-focused atom-builder plus control should show visible focus');
  await page.keyboard.press('Enter');
  assert.ok((await page.locator('.card').innerText()).includes('Mass number = protons + neutrons: 3'), 'Enter on proton plus should update the atom mass');
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.k), 'p', 'atom-builder rerender should restore focus to the activated control');
  await page.keyboard.press('Enter');
  assert.ok((await page.locator('.card').innerText()).includes('Mass number = protons + neutrons: 4'), 'repeated Enter should continue activating the focused proton control');
  await page.locator('[data-k="p"][data-d="-1"]').focus();
  await page.keyboard.press('Enter');
  assert.ok((await page.locator('.card').innerText()).includes('Mass number = protons + neutrons: 3'), 'keyboard decrement should update atom mass');
  
  // Quiz answer and Next actions should be reachable and operable by keyboard in both languages.
  const checkQuizKeyboard = async language => {
    await page.locator('#home').click();
    await page.waitForURL(/#table$/);
    await page.locator('#qz').click();
    await page.waitForURL(/#quiz$/);
    await page.locator('[data-l="20"]').click(); // reset score and render a fresh question in the selected language
    const answer = page.locator('[data-z]').first();
    assert.equal(await answer.evaluate(el => el.tagName), 'BUTTON', `${language} quiz answers should use native buttons`);
    await page.locator('[data-l="118"]').focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.z), await answer.getAttribute('data-z'), `${language} answer should receive keyboard focus after Tab`);
    await page.keyboard.press('Space');
    assert.ok(await page.locator('[data-z]').evaluateAll(els => els.every(el => el.disabled)), `${language} keyboard answer should disable choices after submission`);
    const next = page.locator('#nx');
    assert.equal(await next.isVisible(), true, `${language} answer submission should reveal Next`);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'nx', `${language} answer submission should move focus to Next`);
    await page.keyboard.press('Enter');
    assert.ok((await page.locator('body').innerText()).includes('2/10'), `${language} Enter on Next should advance to question two`);
  };
  await checkQuizKeyboard('English');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  await checkQuizKeyboard('Arabic');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.locator('#home').click();
  await page.waitForURL(/#table$/);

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

  // Compare view: selectable elements, bilingual labels, and responsive layout at both target widths.
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.locator('#cmp').click();
    await page.waitForURL(/#compare$/);
    assert.equal(await page.locator('#compare-a').count(), 1, 'comparison should render the first element selector');
    assert.equal(await page.locator('#compare-b').count(), 1, 'comparison should render the second element selector');
    assert.equal(await page.locator('.compare-table tbody tr').count(), 9, 'comparison should display nine property rows');
    const bounds = await page.locator('.compare-grid').evaluate(el => {
      const r=el.getBoundingClientRect();
      return {left:r.left,right:r.right,width:r.width,viewportWidth:innerWidth};
    });
    assert.ok(bounds.left >= 0 && bounds.right <= bounds.viewportWidth, `English comparison cards should stay within ${width}px viewport`);
    await page.locator('#compare-a').selectOption('8');
    await page.locator('#compare-b').selectOption('26');
    assert.ok((await page.locator('#compare-results').innerText()).includes('Oxygen'), 'comparison should reflect selected element names');
    assert.ok((await page.locator('#compare-results').innerText()).includes('Iron'), 'comparison should reflect both selected elements');
    await page.locator('#compare-swap').click();
    assert.equal(await page.locator('#compare-a').inputValue(), '26', 'swap should move second selection to first');
    assert.equal(await page.locator('#compare-b').inputValue(), '8', 'swap should move first selection to second');
    // Native comparison actions remain keyboard reachable with visible focus.
    const swap = page.locator('#compare-swap');
    await swap.focus();
    assert.notEqual(await swap.evaluate(el => getComputedStyle(el).outlineStyle), 'none', 'comparison swap should show a visible focus outline');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#compare-a').inputValue(), '8', 'keyboard swap should restore the first selection');
    assert.equal(await page.locator('#compare-b').inputValue(), '26', 'keyboard swap should restore the second selection');
    const reset = page.locator('#compare-reset');
    await reset.focus();
    assert.notEqual(await reset.evaluate(el => getComputedStyle(el).outlineStyle), 'none', 'comparison reset should show a visible focus outline');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#compare-a').inputValue(), '1', 'Enter on reset should restore Hydrogen');
    assert.equal(await page.locator('#compare-b').inputValue(), '2', 'Enter on reset should restore Helium');
    await page.locator('#compare-a').selectOption('8');
    await page.locator('#compare-b').selectOption('26');
    await page.locator('#lg').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
    assert.ok((await page.locator('h2').first().innerText()).includes('قارن'), 'Arabic comparison heading should be localized');
    assert.ok((await page.locator('#compare-results').innerText()).includes('أكسجين'), 'Arabic comparison should show localized element names');
    const arabicBounds = await page.locator('.compare-grid').evaluate(el => {
      const r=el.getBoundingClientRect();
      return {left:r.left,right:r.right,viewportWidth:innerWidth};
    });
    assert.ok(arabicBounds.left >= 0 && arabicBounds.right <= arabicBounds.viewportWidth, `Arabic comparison cards should stay within ${width}px viewport`);
    await page.locator('#lg').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    await page.locator('#compare-reset').click();
    assert.equal(await page.locator('#compare-a').inputValue(), '1', 'reset should restore Hydrogen');
    assert.equal(await page.locator('#compare-b').inputValue(), '2', 'reset should restore Helium');
    await page.locator('#home').click();
    await page.waitForURL(/#table$/);
  }


  // Search keyboard smoke checks: localized filtering, symbol/number matching, and Enter navigation.
  await page.locator('#home').click();
  await page.waitForURL(/#table$/);
  await page.setViewportSize({ width: 360, height: 800 });
  const search = page.locator('#q');
  assert.equal(await search.getAttribute('type'), 'search', 'search control should use the native search input type');
  assert.equal(await search.getAttribute('aria-label'), 'Search', 'English search input should have a localized accessible name');
  await search.fill('Oxygen');
  assert.equal(await page.locator('#search-status').getAttribute('aria-live'), 'polite', 'search results should be announced politely');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '1 results', 'English search should announce its result count');
  const englishMatches = await page.locator('.grid .tile:not(.dim)').count();
  assert.equal(englishMatches, 1, 'English name search should isolate Oxygen');
  assert.equal(await page.locator('.grid [data-z="8"]').evaluate(el => el.classList.contains('dim')), false, 'Oxygen tile should remain visible in English search');
  await search.fill('  oXYgEn  ');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '1 results', 'English search should trim surrounding whitespace and ignore letter case');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 1, 'case-insensitive trimmed English query should isolate Oxygen');
  assert.equal(await page.locator('.grid [data-z="8"]').evaluate(el => el.classList.contains('dim')), false, 'Oxygen should remain active for a mixed-case query with surrounding spaces');
  await search.fill('O');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 1, 'symbol search should isolate Oxygen');
  await search.fill('8');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 1, 'atomic-number search should isolate Oxygen');
  await search.fill('18');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 1, 'atomic-number query 18 should match Argon exactly, not partial numbers');
  assert.equal(await page.locator('.grid [data-z="18"]').evaluate(el => el.classList.contains('dim')), false, 'Argon should remain active for atomic-number query 18');
  assert.equal(await page.locator('.grid [data-z="118"]').evaluate(el => el.classList.contains('dim')), true, 'Oganesson should not match atomic-number query 18');
  await search.fill('118');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 1, 'atomic-number query 118 should isolate Oganesson');
  assert.equal(await page.locator('.grid [data-z="118"]').evaluate(el => el.classList.contains('dim')), false, 'Oganesson should remain active for atomic-number query 118');
  await search.fill('no-such-element');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 0, 'an unmatched English query should show no active tiles');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '0 results', 'English empty search should announce zero results');
  await search.fill('');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 118, 'clearing English search should restore all 118 tiles');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '118 results', 'clearing English search should announce all results');
  await search.fill('O');
  await search.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(/#el-o$/);
  assert.equal(await page.locator('.element-banner .hero').innerText(), 'O', 'Enter on symbol search should navigate to Oxygen');

  await page.locator('#home').click();
  await page.waitForURL(/#table$/);
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  const arabicSearch = page.locator('#q');
  await arabicSearch.fill('هيدروجين');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '1 نتيجة', 'Arabic search should announce its result count');
  await arabicSearch.fill('اكسجين');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '1 نتيجة', 'Arabic search should normalize plain alif against hamza-on-alif in element names');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 1, 'plain-alif Arabic query should isolate Oxygen');
  assert.equal(await page.locator('.grid [data-z="8"]').evaluate(el => el.classList.contains('dim')), false, 'Oxygen should match Arabic plain-alif search');
  await arabicSearch.fill('عنصر-غير-موجود');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 0, 'an unmatched Arabic query should show no active tiles');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '0 نتيجة', 'Arabic empty search should announce zero results');
  await arabicSearch.fill('');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 118, 'clearing Arabic search should restore all 118 tiles');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '118 نتيجة', 'clearing Arabic search should announce all results');
  await arabicSearch.fill('هيدروجين');
  assert.equal((await page.locator('#search-status').innerText()).trim(), '1 نتيجة', 'Arabic Hydrogen query should announce one result after reset');
  assert.equal(await page.locator('.grid .tile:not(.dim)').count(), 1, 'Arabic name search should isolate Hydrogen');
  assert.equal(await page.locator('.grid [data-z="1"]').evaluate(el => el.classList.contains('dim')), false, 'Hydrogen tile should remain active in Arabic search');
  await arabicSearch.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(/#el-h$/);
  assert.equal(await page.locator('.element-banner .hero').innerText(), 'H', 'Arabic name search Enter should navigate to Hydrogen');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.locator('#home').click();
  await page.waitForURL(/#table$/);

  // Accessibility smoke checks: every element tile has a localized accessible name,
  // key controls are named, and the dynamic views retain their landmark/label semantics.
  const tableAccessibility = await page.locator('.grid .tile').evaluateAll(tiles => ({
    count: tiles.length,
    named: tiles.every(tile => Boolean(tile.getAttribute('aria-label')?.trim())),
    names: tiles.map(tile => tile.getAttribute('aria-label'))
  }));
  assert.equal(tableAccessibility.count, 118, 'accessibility checks should cover all 118 element tiles');
  assert.ok(tableAccessibility.named, 'every element tile should expose an accessible name');
  assert.ok(tableAccessibility.names.some(name => name.includes('Hydrogen')), 'English tile names should include element names');

  // Accessible tile names must follow the selected language and page direction.
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  const arabicTileNames = await page.locator('.grid .tile').evaluateAll(tiles => tiles.map(tile => tile.getAttribute('aria-label')));
  assert.equal(arabicTileNames.length, 118, 'Arabic accessibility names should cover all 118 element tiles');
  assert.ok(arabicTileNames.every(name => Boolean(name?.trim())), 'every Arabic tile should expose a nonempty accessible name');
  assert.ok(arabicTileNames.some(name => name.includes('هيدروجين')), 'Arabic tile names should use localized element names');
  await page.locator('#lg').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.equal(await page.locator('html').getAttribute('dir'), 'ltr');

  assert.equal(await page.locator('main#m').count(), 1, 'the page should expose a main landmark');
  for (const selector of ['#home', '#ab', '#qz', '#cmp', '#pr', '#th', '#lg']) {
    const control = page.locator(selector);
    const accessibleName = await control.evaluate(el => (el.getAttribute('aria-label') || el.textContent || '').trim());
    assert.ok(accessibleName, `header control ${selector} should have an accessible name`);
  }
  assert.ok(await page.locator('#q').getAttribute('aria-label'), 'search field should have an accessible name');
  assert.ok(await page.locator('label[for="tp"]').count(), 'temperature slider should have an associated label');

  // Keyboard users can focus a named header control; visible focus styling is present in CSS.
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'home', 'header control should be reachable by keyboard tabbing');
  const focusStyle = await page.locator('#home').evaluate(el => getComputedStyle(el).outlineStyle);
  assert.notEqual(focusStyle, 'none', 'focused header control should retain a visible outline');


  // Image delivery regression checks: retain lazy loading, async decoding and useful alt text.
  await page.locator('#home').click();
  await page.waitForURL(/#table$/);
  const welcomeImage = await page.locator('.welcome img').evaluate(img => ({
    alt: img.getAttribute('alt'), loading: img.getAttribute('loading'), decoding: img.getAttribute('decoding'),
    source: img.getAttribute('src')
  }));
  assert.ok(welcomeImage.alt?.trim(), 'welcome illustration should have meaningful alternative text');
  assert.equal(welcomeImage.loading, 'lazy', 'welcome illustration should load lazily');
  assert.equal(welcomeImage.decoding, 'async', 'welcome illustration should decode asynchronously');
  assert.ok(welcomeImage.source?.startsWith('assets/'), 'welcome illustration should use a repository-local asset');
  await page.locator('.grid [data-z="1"]').click();
  await page.waitForURL(/#el-h$/);
  const elementImage = await page.locator('.element-banner img').evaluate(img => ({
    alt: img.getAttribute('alt'), loading: img.getAttribute('loading'), decoding: img.getAttribute('decoding'),
    source: img.getAttribute('src')
  }));
  assert.ok(elementImage.alt?.trim(), 'element banner artwork should have alternative text');
  assert.equal(elementImage.loading, 'lazy', 'element banner artwork should load lazily');
  assert.equal(elementImage.decoding, 'async', 'element banner artwork should decode asynchronously');
  assert.ok(elementImage.source, 'element banner artwork should have a source');

  // Reduced-motion preference is honored.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const transitionDuration = await page.locator('#lg').evaluate(el => getComputedStyle(el).transitionDuration);
  assert.ok(transitionDuration.split(',').every(value => parseFloat(value) === 0), 'reduced motion should disable transitions');
  assert.deepEqual(errors, [], 'page should not emit uncaught JavaScript errors');

  console.log('PASS: 118 tiles, 360px English/Arabic compact welcome and stacked element banner, 1280×800 English/Arabic banner containment and home layout, phone tab sizing/tap targets, atom model, atom builder, laptop table fit, bilingual comparison selectors/swap/reset and 360px/1280px containment, reduced motion.');
} finally {
  await browser.close();
}
