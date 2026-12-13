import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHome, renderNotFound, renderProduct } from '../src/templates.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const products = JSON.parse(await readFile(path.join(root, 'content/fixtures/products.json'), 'utf8'));
const media = JSON.parse(await readFile(path.join(root, 'content/media-sources.json'), 'utf8'));
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await writeFile(path.join(dist, 'index.html'), renderHome(products));
await writeFile(path.join(dist, '404.html'), renderNotFound());
for (const product of products) {
  const folder = path.join(dist, 'products', product.slug);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, 'index.html'), renderProduct(product));
}
await mkdir(path.join(dist, 'media'), { recursive: true });
for (const entry of media) await cp(path.join(root, 'content/media', entry.file), path.join(dist, 'media', entry.file));
await cp(path.join(root, 'src/site.css'), path.join(dist, 'site.css'));
await cp(path.join(root, 'src/shop-profit.mjs'), path.join(dist, 'shop-profit.mjs'));
await cp(path.join(root, 'src/shop-profit-demo.mjs'), path.join(dist, 'shop-profit-demo.mjs'));
await mkdir(path.join(dist, 'assets/fonts'), { recursive:true });
for (const file of ['OFL.txt','be-vietnam-pro-400-latin-ext.woff2','be-vietnam-pro-400-latin.woff2','be-vietnam-pro-700-latin-ext.woff2','be-vietnam-pro-700-latin.woff2']) {
  await cp(path.join(root, 'assets/fonts', file), path.join(dist, 'assets/fonts', file));
}
console.log(`Built ${products.length} product routes and ${media.length} selected images into dist/.`);

for (const file of ['product-page.mjs', 'product-demos.mjs']) await cp(path.join(root, 'src', file), path.join(dist, file));
