import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal DOM harness exercises the browser adapter; it does not replace a browser/AT test.
test('demo feedback clears stale results and restores the sample', async () => {
  const fields = ['units','listPrice','unitCost','discountRate','feeRate','fixedFee','shipping','refunds','adSpend'];
  const defaults = ['10','25','8','0','10','2','5','0','20'];
  const elements = new Map();
  const make = () => ({ value:'', textContent:'', attrs:{}, listeners:{}, setAttribute(k,v){this.attrs[k]=v;}, removeAttribute(k){delete this.attrs[k];}, addEventListener(k,fn){this.listeners[k]=fn;} });
  for (const id of ['profit-form','form-status','reset-demo','profit-result','margin-result','break-even-result','margin-explanation','break-even-explanation',...fields,...fields.map((name) => `${name}-error`)]) elements.set(id,make());
  fields.forEach((name,index) => { elements.get(name).value=defaults[index]; });
  const summaries = [make(),make(),make()];
  globalThis.document = { querySelector: (selector) => elements.get(selector.slice(1)), querySelectorAll: () => summaries };
  try {
    await import('../src/shop-profit-demo.mjs');
    const input = () => elements.get('profit-form').listeners.input();
    assert.equal(elements.get('profit-result').textContent,'$118.00');
    elements.get('units').value='-1'; input();
    assert.equal(elements.get('units').attrs['aria-invalid'],'true');
    assert.equal(elements.get('profit-result').textContent,'—');
    assert.match(summaries[2].textContent,/Sửa trường/);
    elements.get('units').value='0'; input();
    assert.equal(elements.get('margin-result').textContent,'—');
    assert.match(elements.get('margin-explanation').textContent,/doanh thu bằng 0/);
    elements.get('units').value='10'; elements.get('discountRate').value='100'; input();
    assert.equal(elements.get('break-even-result').textContent,'—');
    assert.match(elements.get('break-even-explanation').textContent,/Không thể hòa vốn/);
    elements.get('reset-demo').listeners.click();
    assert.equal(elements.get('profit-result').textContent,'$118.00');
    assert.equal(elements.get('form-status').textContent,'Đã đặt lại số liệu mẫu.');
    assert.match(summaries[0].textContent,/47\.2%/);
  } finally { delete globalThis.document; }
});
