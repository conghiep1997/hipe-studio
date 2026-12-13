import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateProfit, DEFAULTS } from '../src/shop-profit.mjs';

test('rejects values that overflow calculations or exceed safe financial precision', () => {
  for (const input of [{ ...DEFAULTS, units: 1e308 }, { ...DEFAULTS, units: 1e9, listPrice: 1e9 }]) {
    assert.throws(() => calculateProfit(input), { name: 'ValidationError' });
  }
});
