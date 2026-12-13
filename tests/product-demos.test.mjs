import test from 'node:test';
import assert from 'node:assert/strict';
import { tableToCsv, csvCell, buildPrompt, validateLead } from '../src/product-demos.mjs';
import { initProductPage } from '../src/product-page.mjs';

test('CSV preserves table order, Unicode, commas, quotes and newlines', () => {
  assert.equal(tableToCsv([['Tên', 'Bỏ qua', 'Ghi chú'], ['Bộ, "icon"', 'x', 'Dòng 1\nDòng 2']], [0, 2]), '"Tên","Ghi chú"\r\n"Bộ, ""icon""","Dòng 1\nDòng 2"');
  assert.equal(tableToCsv([['Tên']], []), '');
});

test('CSV neutralizes formulas in headers and values, including hidden prefixes', () => {
  for (const cell of ['=1+1', '+SUM(A1)', '-2+3', '@SUM(A1)', '  =1', '\t=1', '\r=1', '\n=1', '\u0000=1', '＝1+1', '\ttext']) {
    assert.ok(csvCell(cell).startsWith('"\''), JSON.stringify(cell));
  }
  assert.equal(tableToCsv([['=header'], ['=value']], [0]), '"\'=header"\r\n"\'=value"');
  assert.equal(csvCell('12'), '"12"');
});

test('prompt reflects inputs, chosen tone and claim checking without inventing output', () => {
  const data = { name: ' Bộ PDF ', facts: '12 trang\nA4', audience: 'Freelancer', tone: 'friendly' };
  const prompt = buildPrompt(data);
  assert.match(prompt, /Bộ PDF/);
  assert.match(prompt, /12 trang\\nA4/);
  assert.match(prompt, /Freelancer/);
  assert.match(prompt, /Thân thiện/);
  assert.match(prompt, /Cần kiểm tra/);
  assert.match(prompt, /Không tự thêm/);
  assert.equal(buildPrompt({ ...data, facts: '  ' }), '');
  assert.equal(buildPrompt({ ...data, name: '' }), '');
});

test('lead validation requires a usable email and explicit consent', () => {
  for (const email of ['', 'abc', 'a@@b.com', 'a@b', 'a b@example.com', `${'a'.repeat(250)}@b.com`]) assert.equal(validateLead(email, true).field, 'email');
  assert.equal(validateLead('a@example.com', false).field, 'consent');
  assert.equal(validateLead('  a+lite@example.com  ', true), null);
});

function harness(ids) {
  const nodes = Object.fromEntries(ids.map((id) => [id, {
    value: '', textContent: '', checked: false, disabled: false, attrs: {}, listeners: {},
    addEventListener(event, fn) { this.listeners[event] = fn; },
    setAttribute(k, v) { this.attrs[k] = v; }, removeAttribute(k) { delete this.attrs[k]; },
    focus() { this.focused = true; }, select() { this.selected = true; },
  }]));
  return { nodes, doc: { getElementById: (id) => nodes[id] }, fire(id, event) { return nodes[id].listeners[event]({ preventDefault() {} }); } };
}

test('browser CSV updates selected columns, copies protected content and handles clipboard failure', async () => {
  const h = harness(['csv-table', 'csv-columns', 'csv-preview', 'copy-csv', 'csv-status']);
  const n = h.nodes;
  n['csv-table'].rows = [['Name', 'Value'], ['A', '=1+1']].map((row) => ({ cells: row.map((textContent) => ({ textContent })) }));
  let selected = [{ value: '0' }, { value: '1' }];
  n['csv-columns'].querySelectorAll = () => selected;
  let copied;
  let fail = false;
  initProductPage(h.doc, { async writeText(value) { if (fail) throw Error(); copied = value; } });
  await h.fire('copy-csv', 'click');
  assert.equal(copied, '"Name","Value"\r\n"A","\'=1+1"');
  selected = [{ value: '1' }]; h.fire('csv-columns', 'change');
  assert.equal(n['csv-preview'].value, '"Value"\r\n"\'=1+1"');
  fail = true; await h.fire('copy-csv', 'click');
  assert.equal(n['csv-preview'].selected, true);
  assert.match(n['csv-status'].textContent, /Ctrl\+C/);
  selected = []; h.fire('csv-columns', 'change');
  assert.equal(n['csv-preview'].value, '');
  assert.equal(n['copy-csv'].disabled, true);
  assert.match(n['csv-status'].textContent, /ít nhất một cột/);
});

test('browser prompt refreshes, clears empty input, resets and copies', async () => {
  const h = harness(['playbook-form', 'prompt-name', 'prompt-facts', 'prompt-audience', 'prompt-tone', 'prompt-preview', 'copy-prompt', 'prompt-status']);
  const n = h.nodes;
  n['prompt-name'].value = 'PDF'; n['prompt-facts'].value = '12 trang'; n['prompt-tone'].value = 'clear';
  let copied;
  initProductPage(h.doc, { async writeText(value) { copied = value; } });
  n['prompt-tone'].value = 'concise'; h.fire('playbook-form', 'change');
  assert.match(n['prompt-preview'].value, /Ngắn gọn/);
  await h.fire('copy-prompt', 'click'); assert.equal(copied, n['prompt-preview'].value);
  n['prompt-name'].value = ' '; h.fire('playbook-form', 'input');
  assert.equal(n['prompt-preview'].value, ''); assert.equal(n['copy-prompt'].disabled, true);
  h.fire('playbook-form', 'reset'); n['prompt-name'].value = 'PDF';
  await Promise.resolve();
  assert.match(n['prompt-preview'].value, /PDF/); assert.equal(n['copy-prompt'].disabled, false);
});

test('browser lead form focuses errors, clears stale feedback and reports local-only success', () => {
  const h = harness(['lite-form', 'lite-submit', 'lite-email', 'lite-consent', 'lite-email-error', 'lite-consent-error', 'lite-status']);
  const n = h.nodes;
  initProductPage(h.doc);
  h.fire('lite-form', 'submit'); assert.equal(n['lite-email'].attrs['aria-invalid'], 'true'); assert.equal(n['lite-email'].focused, true);
  n['lite-email'].value = 'a@example.com'; h.fire('lite-form', 'input');
  assert.equal(n['lite-email'].attrs['aria-invalid'], undefined);
  h.fire('lite-form', 'submit'); assert.equal(n['lite-consent'].attrs['aria-invalid'], 'true');
  n['lite-consent'].checked = true; h.fire('lite-form', 'submit');
  assert.match(n['lite-status'].textContent, /chưa được gửi hay lưu/);
  h.fire('lite-form', 'input'); assert.equal(n['lite-status'].textContent, '');
});
