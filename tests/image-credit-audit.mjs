import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const creditsPath = resolve('images/credits.json');
const credits = JSON.parse(readFileSync(creditsPath, 'utf8'));
assert.ok(Array.isArray(credits.assets), 'credits.json should contain an assets array');
assert.match(credits.description, /all 118 element gallery illustrations/i, 'credits description should accurately cover all 118 elements');
assert.equal(credits.assets.length, 118, 'image credit metadata should cover all 118 elements');

const symbols = new Set();
for (const [index, item] of credits.assets.entries()) {
  const atomicNumber = index + 1;
  assert.equal(item.atomic_number, atomicNumber, `credit records should be ordered and complete at atomic number ${atomicNumber}`);
  assert.ok(item.symbol?.trim(), `element ${atomicNumber} should have a symbol`);
  assert.ok(!symbols.has(item.symbol), `element symbol ${item.symbol} should be unique`);
  symbols.add(item.symbol);

  for (const language of ['en', 'ar']) {
    assert.ok(item.name?.[language]?.trim(), `element ${atomicNumber} should have a ${language} name`);
    assert.ok(item.caption?.[language]?.trim(), `element ${atomicNumber} should have a ${language} caption`);
    assert.ok(item.alt?.[language]?.trim(), `element ${atomicNumber} should have a ${language} alternative text`);
  }

  assert.ok(item.asset?.startsWith('assets/element-art/'), `element ${atomicNumber} should use a local gallery asset path`);
  assert.ok(existsSync(resolve(item.asset)), `gallery asset should exist for element ${atomicNumber}: ${item.asset}`);
  assert.ok(item.creator?.trim(), `element ${atomicNumber} should identify its creator`);
  assert.ok(item.license?.trim(), `element ${atomicNumber} should include license information`);
  assert.ok(typeof item.source === 'string' || item.source === null, `element ${atomicNumber} source should be a URL/text value or null`);
  assert.ok(typeof item.license_url === 'string' || item.license_url === null, `element ${atomicNumber} license URL should be a URL or null`);
}

console.log('PASS: credit scope covers all 118 elements; ordered records, unique symbols, bilingual names/captions/alt text, creator/license metadata, and local artwork files verified.');
