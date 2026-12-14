import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = file => readFileSync(join('dist', file), 'utf8');
const site = new URL(process.env.SITE_URL || 'https://adrianmogielnicki.github.io');
const prefix = (process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '');
const base = new URL(prefix ? '/' + prefix + '/' : '/', site).href;
const sitemap = read('sitemap-0.xml');
const indexed = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
assert(read('robots.txt').includes('Sitemap: ' + base + 'sitemap-index.xml'));
assert(read('sitemap-index.xml').includes(base + 'sitemap-0.xml'));
assert(read('404.html').includes('noindex'));
const titles = new Set();
const descriptions = new Set();
for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('index.html')) continue;
  const path = file.replaceAll('\\', '/').slice(0, -'index.html'.length);
  const html = read(file);
  const lang = path.startsWith('pl/') ? 'pl' : 'en';
  const suffix = path.replace(/^pl\//, '');
  const check = (condition, label) => assert(condition, file + ' — ' + label);
  check(indexed.delete(base + path), 'missing from sitemap');
  check(html.includes('<html lang="' + lang + '"'), 'html lang');
  check(html.includes('name="robots" content="index, follow"'), 'robots');
  check(html.includes('rel="canonical" href="' + base + path + '"'), 'canonical');
  for (const locale of ['pl', 'en', 'x-default']) {
    const target = base + (locale === 'pl' ? 'pl/' : '') + suffix;
    check(html.includes('hreflang="' + locale + '" href="' + target + '"'), 'hreflang ' + locale);
  }
  for (const [pattern, values, label] of [
    [/<title>(.*?)<\/title>/, titles, 'title'],
    [/name="description" content="([^"]+)"/, descriptions, 'description'],
  ]) {
    const value = html.match(pattern)?.[1]?.trim();
    check(value && !values.has(value), 'missing or repeated ' + label + ' ' + value);
    values.add(value);
  }
  check((html.match(/<h1[ >]/g) || []).length === 1, 'H1');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  check(schemas.length && schemas.every(m => JSON.parse(m[1])['@type']), 'JSON-LD');
  check(html.includes('property="og:image" content="' + base + 'social/' + lang + '.png"'), 'Open Graph');
}
assert.equal(indexed.size, 0, 'Unexpected sitemap URLs: ' + [...indexed].join(', '));
for (const lang of ['en', 'pl']) {
  const img = readFileSync('dist/social/' + lang + '.png');
  assert.equal(img.readUInt32BE(16), 1200);
  assert.equal(img.readUInt32BE(20), 630);
}
for (const file of ['llms.txt', 'llms-full.txt']) {
  const data = read(file);
  for (const section of ['', 'pl/']) {
    assert(data.includes(base + section + 'docs/blynk-alternative/'), file);
  }
}
console.log('SEO checks passed for ' + titles.size + ' pages at ' + base);
