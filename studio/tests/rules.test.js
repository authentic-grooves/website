// The Event form's own checks. What they enforce comes from the delivery plan, increment 1, "Delivers": a web address
// made from the title, and a flyer description whenever there is a flyer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkFlyerDescription, checkWebAddress } from '../schemaTypes/rules.js';

const flyer = { parent: { asset: { _type: 'reference', _ref: 'image-abc-1200x1600-jpg' } } };

test('a web address made by Generate passes', () => {
  assert.equal(checkWebAddress({ current: 'winter-showcase-2027' }), true);
});

test('a web address with capitals, spaces, slashes or doubled hyphens is refused with a message', () => {
  for (const current of ['Winter-Showcase', 'winter showcase', 'winter/showcase', 'winter--showcase', '-winter']) {
    assert.match(String(checkWebAddress({ current })), /lowercase letters, numbers and hyphens/, current);
  }
});

test('an empty web address is left to the required rule', () => {
  assert.equal(checkWebAddress(undefined), true);
  assert.equal(checkWebAddress({ current: '' }), true);
});

test('a flyer needs a description', () => {
  assert.match(String(checkFlyerDescription(undefined, flyer)), /Describe the flyer/);
  assert.match(String(checkFlyerDescription('   ', flyer)), /Describe the flyer/);
  assert.equal(checkFlyerDescription('Dancers in lavender light.', flyer), true);
});

test('no flyer, no description needed', () => {
  assert.equal(checkFlyerDescription(undefined, { parent: {} }), true);
  assert.equal(checkFlyerDescription(undefined, { parent: undefined }), true);
});
