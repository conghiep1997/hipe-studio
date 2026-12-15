import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { locales, localeNames, localePath, liveMessage } from '../src/i18n.mjs';
import { translations } from '../src/translations-extra.mjs';
import { english } from '../src/translations-en.mjs';
import { buildPrompt } from '../src/product-demos.mjs';
import { renderHome, renderProduct } from '../src/templates.mjs';

const products = JSON.parse(await readFile(new URL('../content/fixtures/products.json', import.meta.url), 'utf8'));
test('all ten locales have complete nonempty translation dictionaries and localized dynamic labels', () => {
  assert.equal(locales.length, 10);
  for (const locale of locales.filter((value) => !['en','vi'].includes(value))) {
    for (const key of Object.keys(english)) assert.ok(typeof translations[locale]?.[key] === 'string' && translations[locale][key].trim(), `${locale}: ${key}`);
    for (let i=0; i<7; i++) assert.ok(liveMessage(locale,i));
    const prompt = buildPrompt({name:'Product Ω',facts:'Known fact',audience:'',tone:'clear'}, locale);
    assert.ok(prompt.includes('Product Ω') && prompt.includes('Known fact'));
    assert.notEqual(prompt, buildPrompt({name:'Product Ω',facts:'Known fact',audience:'',tone:'clear'}, 'en'));
    const home=renderHome(products, locale);
    assert.ok(home.includes(`lang="${locale}"`));
    assert.ok(home.includes(`href="${localePath('/',locale)}" lang="${locale}" hreflang="${locale}" aria-current="page">${localeNames[locale]}`));
  }
});

// These phrases describe financial results and privacy; mistranslations change their meaning.
test('reviewed translations preserve brand and critical financial terms', () => {
  for (const locale of Object.keys(translations)) {
    assert.match(translations[locale]['Hipe Studio, trang chủ'], /Hipe Studio/);
    assert.match(translations[locale]['Về trang chủ Hipe Studio'], /Hipe Studio/);
  }
  assert.match(translations.hi['47.2% biên · hòa vốn 2 đơn vị'], /लागत वसूली/);
  assert.match(translations.ja['Thời gian dự phòng'], /資金/);
  assert.match(translations.ko['Thời gian dự phòng'], /자금/);
  assert.doesNotMatch(translations.ko['Số liệu chỉ nằm trong trang này. Vận chuyển là tổng khoản của cả lô, không phải chi phí cho từng đơn vị. Công thức trừ phí sàn, giá vốn và các khoản chi đã nhập.'], /전화번호/);
});

 test('rendered copy hides version identifiers in every locale', () => {
  for (const locale of locales) for (const product of products) {
    const html = renderProduct(product, locale);
    for (const [, text] of html.matchAll(/>([^<>]+)</g)) assert.doesNotMatch(text, /\b(?:v\d+(?:\.\d+)*|RC\d+)\b/i, `${locale} ${product.slug}`);
    assert.doesNotMatch(html, /आरसी\s*\d+/u, `${locale} ${product.slug}: translated release identifier`);
  }
});

test('review badges have complete localized status without version identifiers', () => {
  const lite = {en:'Lite delivery under review',vi:'Đang xác minh khả năng nhận Lite',es:'Entrega de Lite en revisión',pt:'Entrega do Lite em análise',fr:'Livraison Lite en cours de vérification',de:'Lite-Bereitstellung wird geprüft',ja:'Liteの受け取り方法を確認中',ko:'Lite 제공 여부 확인 중','zh-CN':'正在核实 Lite 的获取方式',hi:'Lite की उपलब्धता की जाँच जारी'};
  const review = {en:'In review',vi:'Bản duyệt',es:'En revisión',pt:'Em revisão',fr:'En cours de révision',de:'In Prüfung',ja:'レビュー中',ko:'검토 중','zh-CN':'审核中',hi:'समीक्षाधीन'};
  for (const locale of locales) {
    assert.ok(renderProduct(products[0], locale).includes(`>${lite[locale]}</span>`));
    assert.ok(renderProduct(products[1], locale).includes(`>${review[locale]}</span>`));
  }
});
