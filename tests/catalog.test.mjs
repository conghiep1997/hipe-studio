import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const products = JSON.parse(await readFile(new URL('../content/fixtures/products.json', import.meta.url), 'utf8'));
const manifest = JSON.parse(await readFile(new URL('../content/media-sources.json', import.meta.url), 'utf8'));

test('all seven confirmed Payhip destinations are present in the catalog', () => {
  const destinations = {
    'shop-profit-calculator': 'Pt4gU',
    'product-listing-ai-playbook': 'WDjM8',
    'product-image-batch-kit': 'UDgIH',
    'n8n-content-research-pack': '56zlX',
    'indie-launch-directory': 'PZeoa',
    'commerce-outline-icons': 'zgDKE',
    'digital-download-starter': 'YGKk6',
  };
  for (const [slug, id] of Object.entries(destinations)) {
    const product = products.find((entry) => entry.slug === slug);
    assert.ok(product.storeLinks?.some(({ url }) => url === `https://payhip.com/b/${id}`), slug);
  }
  assert.equal(products.flatMap(({ storeLinks = [] }) => storeLinks).filter(({ url }) => new URL(url).hostname === 'payhip.com').length, 7);
  const csv = products.find(({ slug }) => slug === 'table-to-csv-extension');
  assert.equal(csv.stage, 'Concept');
  assert.ok(!csv.storeLinks?.some(({ url }) => url === 'https://payhip.com/b/LRxzE'));
});

test('catalog has eighteen unique product routes and correct review states', () => {
  assert.equal(products.length, 18);
  assert.equal(new Set(products.map(({ slug }) => slug)).size, 18);
  assert.equal(products[0].stage, 'Bản duyệt v1.0.0');
  assert.equal(products[1].stage, 'Bản duyệt RC5');
  const concepts = products.filter(({ group }) => group === 'Concept đang phát triển');
  assert.equal(concepts.length, 3);
  assert.equal(products.find(({ slug }) => slug === 'product-listing-ai-playbook').stage, 'Có sẵn trên Whop');
  assert.ok(concepts.every(({ stage }) => stage === 'Concept'));
  assert.ok(concepts.every(({ example, table }) => example?.length || table?.length));
  assert.equal(products.find(({ slug }) => slug === 'reelday-studio').stage, 'Ứng dụng cục bộ');
  for (const product of products) assert.ok(product.slug && product.name && product.summary && product.stage);
});

test('every referenced media file exists in the explicit share manifest', async () => {
  const fs = await import('node:fs/promises');
  const listed = new Set(manifest.map(({ file }) => file));
  assert.equal(listed.size, manifest.length, 'duplicate media manifest entry');
  assert.ok([...listed].every((file) => /^[a-z0-9-]+\.(png|jpg|mp4)$/.test(file)), 'unsafe media filename');
  const showcaseFiles = products.flatMap(({ showcaseMedia }) => showcaseMedia ? [...(showcaseMedia.video ? [showcaseMedia.video] : []), ...(showcaseMedia.poster ? [showcaseMedia.poster] : []), ...(showcaseMedia.images || []).map(({ file }) => file)] : []);
  const used = new Set([...products.flatMap(({ media = [] }) => media), ...showcaseFiles, ...manifest.filter(({ role }) => role === 'brand').map(({ file }) => file)]);
  assert.deepEqual([...used].filter((file) => !listed.has(file)), []);
  assert.deepEqual([...listed].filter((file) => !used.has(file)), []);
  for (const file of listed) {
    await fs.access(new URL(`../content/media/${file}`, import.meta.url));
    const source = manifest.find((entry) => entry.file === file);
    assert.ok(source.source && source.basis && source.sharing);
  }
});
import { renderHome, renderNotFound, renderProduct } from '../src/templates.mjs';

test('each product action points to its own visible demonstration', () => {
  for (const product of products) {
    const html = renderProduct(product);
    if (product.showcaseMedia && !product.cta && !product.demoKind) {
      assert.ok(html.includes('id="showcase-media"'), `${product.slug}: missing media section`);
      continue;
    }
    const expected = product.demoKind === 'shop-profit' ? 'demo' : product.slug === 'irregular-income-budget-2027' ? 'walkthrough' : product.slug === 'product-image-batch-kit' ? 'input-example' : product.slug === 'reelday-studio' ? 'reelday-flow' : 'example';
    assert.ok(html.includes(`href="#${expected}"`), `${product.slug}: missing action`);
    assert.ok(html.includes(`id="${expected}"`), `${product.slug}: missing target`);
  }
});


test('rendered pages use declared media and sized, labelled images', () => {
  const declared = new Set(manifest.map(({ file }) => file));
  const pages = [renderHome(products), renderNotFound(), ...products.map((product) => renderProduct(product))];
  for (const html of pages) {
    for (const match of html.matchAll(/<(?:img|a)\b[^>]*(?:src|href)="\/media\/([^"?#]+)"[^>]*>/g)) {
      assert.ok(declared.has(decodeURIComponent(match[1])), `undeclared media: ${match[1]}`);
    }
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /\balt="[^"]*"/, `image without alt: ${tag}`);
      assert.match(tag, /\bwidth="[1-9][0-9]*"/, `image without width: ${tag}`);
      assert.match(tag, /\bheight="[1-9][0-9]*"/, `image without height: ${tag}`);
    }
  }
});

test('product pages load demos without a misleading Lite signup', () => {
  for (const product of products) {
    const html = renderProduct(product);
    assert.match(html, /src="\/product-page\.mjs"/);
    assert.doesNotMatch(html, /id="lite-form"/);
    assert.equal((html.match(/id="example"/g) || []).length, product.example || product.table ? 1 : 0);
  }
  const csv = renderProduct(products.find(({ slug }) => slug === 'table-to-csv-extension'));
  assert.match(csv, /id="csv-table"/);
  assert.match(csv, /id="csv-columns"/);
  assert.match(csv, /id="csv-preview"[^>]*readonly/);
  assert.match(csv, /=1\+1/);
  const prompt = renderProduct(products.find(({ slug }) => slug === 'product-listing-ai-playbook'));
  assert.match(prompt, /id="playbook-form"/);
  assert.match(prompt, /id="prompt-preview"[^>]*readonly/);
});

test('reviewed catalog matches the available local product artifacts', () => {
  const indie = products.find(({ slug }) => slug === 'indie-launch-directory');
  assert.equal(indie.stage, 'Có sẵn');
  assert.deepEqual(indie.example.map(item => item.split(' — ')[0]), ['name','url','category','audience','price_status','submission_url','requirements','checked_at','source_url','notes']);
  assert.match(indie.body, /60/);
  const icons = products.find(({ slug }) => slug === 'commerce-outline-icons');
  const html = renderProduct(icons);
  assert.equal((html.match(/class="icon-samples"/g) || []).length, 1);
  assert.equal((html.match(/<svg\b/g) || []).length, 10);
  assert.doesNotMatch(html, /not been released|chưa phải gói icon phát hành/);
});

test('retired versioned artwork is not linked by any page', () => {
  const pages = [renderHome(products), ...products.map(product => renderProduct(product))];
  for (const html of pages) {
    assert.doesNotMatch(html, /\/media\/(?:image-batch-(?:lite|pro|output)|reelday-audition-v7)\.png/);
  }
});
