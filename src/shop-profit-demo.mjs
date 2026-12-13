import { calculateProfit, DEFAULTS } from './shop-profit.mjs';
import { translate, liveMessage } from './i18n.mjs';
export function initShopProfitDemo(document = globalThis.document) {
  if (!document?.querySelector('#profit-form')) return;
  const locale = document.documentElement?.lang || 'vi';
  const t = (value) => translate(value, locale);

  const form = document.querySelector('#profit-form');
  const status = document.querySelector('#form-status');
  const fields = Object.keys(DEFAULTS);
  const names = { units:'units', listPrice:'listPrice', unitCost:'unitCost', discountRate:'discountRate', feeRate:'feeRate', fixedFee:'fixedFee', shipping:'shipping', refunds:'refunds', adSpend:'adSpend' };
  const money = new Intl.NumberFormat('en-US', { style:'currency', currency:'USD' });

  function clearErrors() {
    for (const name of fields) {
      document.querySelector(`#${name}`).removeAttribute('aria-invalid');
      document.querySelector(`#${name}-error`).textContent = '';
    }
  }

  function render(reset = false) {
    clearErrors();
    const values = Object.fromEntries(fields.map((name) => [names[name], document.querySelector(`#${name}`).value]));
    for (const field of ['discountRate','feeRate']) {
      values[field] = values[field] === '' ? '' : Number(values[field]) / 100;
    }
    try {
      const result = calculateProfit(values);
      document.querySelector('#profit-result').textContent = money.format(result.profit);
      document.querySelector('#margin-result').textContent = result.margin === null ? '—' : `${(result.margin * 100).toFixed(1)}%`;
      document.querySelector('#break-even-result').textContent = result.breakEvenUnits === null ? '—' : `${result.breakEvenUnits} ${liveMessage(locale, 5)}`;
      document.querySelector('#margin-explanation').textContent = result.margin === null ? t('Không xác định khi doanh thu bằng 0.') : '';
      document.querySelector('#break-even-explanation').textContent = result.breakEvenUnits === null ? t('Không thể hòa vốn với giá và chi phí này.') : '';
      const localizedSummary = `${liveMessage(locale, 0)} ${money.format(result.profit)} · ${liveMessage(locale, 1)} ${result.margin === null ? liveMessage(locale, 3) : `${(result.margin * 100).toFixed(1)}%`} · ${liveMessage(locale, 2)} ${result.breakEvenUnits === null ? liveMessage(locale, 4) : `${result.breakEvenUnits} ${liveMessage(locale, 5)}`}`;
      document.querySelectorAll('.group-result').forEach((node) => { node.textContent = localizedSummary; });
      status.textContent = t(reset ? 'Đã đặt lại số liệu mẫu.' : 'Kết quả đã cập nhật.');
    } catch (error) {
      if (error.name !== 'ValidationError') throw error;
      document.querySelector('#profit-result').textContent = '—';
      document.querySelector('#margin-result').textContent = '—';
      document.querySelector('#break-even-result').textContent = '—';
      document.querySelector('#margin-explanation').textContent = '';
      document.querySelector('#break-even-explanation').textContent = '';
      document.querySelectorAll('.group-result').forEach((node) => { node.textContent = t('Sửa trường được đánh dấu để xem kết quả.'); });
      const field = error.field;
      const input = document.querySelector(`#${field}`);
      input.setAttribute('aria-invalid', 'true');
      document.querySelector(`#${field}-error`).textContent = t(error.message);
      status.textContent = t('Sửa trường được đánh dấu để cập nhật kết quả.');
    }
  }

  form.addEventListener('input', () => render());
  document.querySelector('#reset-demo').addEventListener('click', () => {
    for (const [name, value] of Object.entries(DEFAULTS)) {
      document.querySelector(`#${name}`).value = name.endsWith('Rate') ? String(value * 100) : String(value);
    }
    render(true);
  });
  render();

}
