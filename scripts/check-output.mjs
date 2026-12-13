import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const products = JSON.parse(await readFile(new URL('../content/fixtures/products.json', import.meta.url), 'utf8'));
const manifest = JSON.parse(await readFile(new URL('../content/media-sources.json', import.meta.url), 'utf8'));
assert.deepEqual((await readdir(path.join(root, 'media'))).sort(), manifest.map(({ file }) => file).sort(), 'media output differs from manifest');
assert.deepEqual((await readdir(path.join(root, 'products'))).sort(), products.map(({ slug }) => slug).sort(), 'product routes differ from catalog');
for (const route of ['index.html','404.html',...products.map(({ slug }) => `products/${slug}/index.html`)]) assert.ok((await stat(path.join(root, route))).isFile(), `missing route ${route}`);
const expected = new Set(['index.html','404.html','site.css','shop-profit.mjs','shop-profit-demo.mjs','product-page.mjs','product-demos.mjs','products','media','assets']);
assert.deepEqual((await readdir(root)).sort(), [...expected].sort());
assert.deepEqual((await readdir(path.join(root,'assets/fonts'))).sort(), ['OFL.txt','be-vietnam-pro-400-latin-ext.woff2','be-vietnam-pro-400-latin.woff2','be-vietnam-pro-700-latin-ext.woff2','be-vietnam-pro-700-latin.woff2']);
for (const product of products) {
  const html = await readFile(path.join(root,'products',product.slug,'index.html'),'utf8');
  assert.match(html, /<html lang="vi">/);
  assert.match(html, /<title>/);
  assert.match(html, /\/media\/hipe-studio\.png/, 'brand image missing');
}
assert.match(await readFile(path.join(root,'404.html'),'utf8'),/Không tìm thấy/);
console.log(`Verified ${products.length} direct product routes, 404, and output allowlist.`);
