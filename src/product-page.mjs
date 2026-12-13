import { tableToCsv, buildPrompt, validateLead } from './product-demos.mjs';

export function initProductPage(doc = document, clipboard = globalThis.navigator?.clipboard) {
  const get = (id) => doc.getElementById(id);
  function copy(button, output, status) {
    get(button).addEventListener('click', async () => {
      const value = get(output).value;
      if (!value) return;
      try {
        if (!clipboard?.writeText) throw new Error('Clipboard unavailable');
        await clipboard.writeText(value);
        get(status).textContent = 'Đã sao chép.';
      } catch {
        get(output).focus();
        get(output).select();
        get(status).textContent = 'Chưa sao chép được. Nội dung đã chọn; dùng Ctrl+C hoặc ⌘C để sao chép.';
      }
    });
  }
  if (get('csv-table')) {
    const update = () => {
      const rows = Array.from(get('csv-table').rows, (row) => Array.from(row.cells, (cell) => cell.textContent));
      const columns = Array.from(get('csv-columns').querySelectorAll('input:checked'), (input) => Number(input.value));
      get('csv-preview').value = tableToCsv(rows, columns);
      get('copy-csv').disabled = !columns.length;
      get('csv-status').textContent = columns.length ? `Đã chọn ${columns.length} cột. Ô công thức được bảo vệ bằng dấu nháy đơn.` : 'Chọn ít nhất một cột để tạo CSV.';
    };
    get('csv-columns').addEventListener('change', update);
    copy('copy-csv', 'csv-preview', 'csv-status');
    update();
  }
  if (get('playbook-form')) {
    const update = () => {
      get('prompt-preview').value = buildPrompt(Object.fromEntries(['name', 'facts', 'audience', 'tone'].map((name) => [name, get(`prompt-${name}`).value])));
      get('copy-prompt').disabled = !get('prompt-preview').value;
      get('prompt-status').textContent = get('prompt-preview').value ? 'Prompt đã cập nhật. Kiểm tra các khẳng định trước khi đăng bán.' : 'Nhập tên sản phẩm và thông tin đã biết để tạo prompt.';
    };
    get('playbook-form').addEventListener('submit', (event) => event.preventDefault());
    get('playbook-form').addEventListener('input', update);
    get('playbook-form').addEventListener('change', update);
    get('playbook-form').addEventListener('reset', () => queueMicrotask(update));
    copy('copy-prompt', 'prompt-preview', 'prompt-status');
    update();
  }
  if (get('lite-form')) {
    get('lite-submit').disabled = false;
    const clear = () => {
      for (const name of ['email', 'consent']) {
        get(`lite-${name}`).removeAttribute('aria-invalid');
        get(`lite-${name}-error`).textContent = '';
      }
      get('lite-status').textContent = '';
    };
    get('lite-form').addEventListener('input', clear);
    get('lite-form').addEventListener('submit', (event) => {
      event.preventDefault();
      clear();
      const error = validateLead(get('lite-email').value, get('lite-consent').checked);
      if (error) {
        get(`lite-${error.field}`).setAttribute('aria-invalid', 'true');
        get(`lite-${error.field}-error`).textContent = error.message;
        get('lite-status').textContent = error.message;
        get(`lite-${error.field}`).focus();
        return;
      }
      get('lite-status').textContent = 'Email hợp lệ. Đã hoàn tất bản demo; email chưa được gửi hay lưu và bạn chưa đăng ký nhận tin.';
    });
  }
}

if (typeof document !== 'undefined') initProductPage();
