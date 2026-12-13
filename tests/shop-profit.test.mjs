import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { calculateProfit, DEFAULTS } from '../src/shop-profit.mjs';

const csv = (await readFile(new URL('../content/fixtures/calculation-cases.csv', import.meta.url), 'utf8')).trim().split(/\r?\n/);
const [header, ...rows] = csv.map((line) => line.split(','));
const cases = rows.map((row) => Object.fromEntries(header.map((key, index) => [key, row[index]])));

test('default sample matches the workbook review case', () => {
  const result = calculateProfit(DEFAULTS);
  assert.equal(result.profit, 118);
  assert.equal(result.margin, 0.472);
  assert.equal(result.breakEvenUnits, 2);
});

test('all eight source oracle cases match', () => {
  for (const row of cases) {
    const result = calculateProfit({ units:Number(row.units), listPrice:Number(row.list_price), unitCost:Number(row.unit_cost), discountRate:Number(row.discount_rate), feeRate:Number(row.fee_rate), fixedFee:Number(row.fixed_fee), shipping:Number(row.shipping), refunds:Number(row.refunds), adSpend:Number(row.ad_spend) });
    for (const key of ['grossSales','discount','netSales','variableFee','profit']) assert.equal(result[key], Number(row[`expected_${key === 'grossSales' ? 'gross_sales' : key === 'netSales' ? 'net_sales' : key === 'variableFee' ? 'variable_fee' : key}`]), `${row.case_id}: ${key}`);
    if (row.expected_margin) assert.equal(result.margin, Number(row.expected_margin), `${row.case_id}: margin`);
    else assert.equal(result.margin, null, `${row.case_id}: margin`);
    assert.equal(result.breakEvenUnits, row.expected_break_even_units ? Number(row.expected_break_even_units) : null, `${row.case_id}: break-even`);
  }
});

test('rejects missing, negative, non-integer units, and out-of-range percentages', () => {
  for (const patch of [{units:''},{units:-1},{units:1.2},{listPrice:-1},{discountRate:''},{feeRate:''},{discountRate:1.01},{feeRate:-0.01},{unitCost:''}]) {
    assert.throws(() => calculateProfit({ ...DEFAULTS, ...patch }), { name: 'ValidationError' });
  }
});
