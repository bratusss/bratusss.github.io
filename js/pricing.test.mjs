// node js/pricing.test.mjs
import assert from 'node:assert/strict';
import { hourlyRate, MIN_ORDER_QTY } from './pricing.js';
assert.equal(hourlyRate(0), 3);
assert.equal(hourlyRate(1), 3);
assert.equal(hourlyRate(49), 3);
assert.equal(hourlyRate(50), 2);
assert.equal(hourlyRate(199), 2);
assert.equal(hourlyRate(200), 1);
assert.equal(hourlyRate(5000), 1);
assert.equal(MIN_ORDER_QTY, 50);
console.log('pricing ok');
