import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';

const products = JSON.parse(await readFile(new URL('../content/fixtures/products.json', import.meta.url), 'utf8'));
const manifest = JSON.parse(await readFile(new URL('../content/media-sources.json', import.meta.url), 'utf8'));
const child = spawn(process.execPath, ['scripts/preview.mjs'], { env: { ...process.env, PORT:'0' }, stdio: ['ignore','pipe','pipe'] });
let stderr = '';
child.stderr.setEncoding('utf8');
child.stderr.on('data', (chunk) => { stderr += chunk; });
try {
  const address = await new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error('Preview server did not start')), 10000);
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      output += chunk;
      const match = output.match(/Preview: (http:\/\/127\.0\.0\.1:\d+)/);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    });
    child.once('error', (error) => { clearTimeout(timer); reject(error); });
    child.once('exit', (code) => { clearTimeout(timer); reject(new Error(`Preview exited ${code}: ${stderr}`)); });
  });
  const home = await fetch(`${address}/`);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /Shop Profit Calculator/);
  for (const product of products) {
    const response = await fetch(`${address}/products/${product.slug}/`);
    assert.equal(response.status, 200, product.slug);
    const html = await response.text();
    assert.ok(html.includes(product.name.replaceAll('&','&amp;')), `${product.slug}: missing title`);
  }
  for (const {file} of manifest) {
    const response = await fetch(`${address}/media/${file}`);
    assert.equal(response.status, 200, file);
    assert.match(response.headers.get('content-type'), file.endsWith('.png') ? /^image\/png/ : /^image\/jpeg/);
    assert.ok((await response.arrayBuffer()).byteLength > 0, `${file}: empty media`);
  }
  const missing = await fetch(`${address}/not-a-product/`);
  for (const module of ['product-page.mjs', 'product-demos.mjs', 'shop-profit-demo.mjs', 'shop-profit.mjs']) {
    const response = await fetch(`${address}/${module}`);
    assert.equal(response.status, 200, module);
    assert.match(response.headers.get('content-type'), /^text\/javascript/);
    assert.ok((await response.text()).length > 0, `${module}: empty browser module`);
  }
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /Không tìm thấy/);
  console.log(`HTTP smoke passed: home, ${products.length} direct routes, ${manifest.length} media, and 404.`);
} finally {
  child.kill();
  if (child.exitCode === null && child.signalCode === null) await once(child, 'exit');
}
