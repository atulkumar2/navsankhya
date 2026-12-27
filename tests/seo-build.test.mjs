import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import config from '../astro.config.mjs';

const dist = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path, dist), 'utf8');
const preview = process.env.VERCEL_ENV === 'preview';
const site = new URL(config.site);
const htmlFiles = (directory = '') => readdirSync(new URL(directory, dist), { withFileTypes: true })
  .flatMap(entry => entry.isDirectory() ? htmlFiles(`${directory}${entry.name}/`) :
    entry.name.endsWith('.html') ? [`${directory}${entry.name}`] : []);

test('configured canonical origin is the production www host', () => {
  assert.equal(site.href, 'https://www.navsankhya.com/');
});

test('every built page uses its configured canonical URL and matching Open Graph URL', () => {
  const files = htmlFiles();
  assert.ok(files.length > 0, 'Build must contain HTML pages');
  for (const file of files) {
    const html = read(file);
    // Astro renders the /404/ route to the hosting platform's special 404.html file.
    const path = file === '404.html' ? '404/' : file.replace(/index\.html$/, '');
    const expected = new URL(path, site).href;
    const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/g)];
    const ogUrls = [...html.matchAll(/<meta\b[^>]*property="og:url"[^>]*content="([^"]+)"[^>]*>/g)];
    assert.deepEqual(canonicals.map(match => match[1]), [expected], file);
    assert.deepEqual(ogUrls.map(match => match[1]), [expected], file);
    assert.equal(/<meta name="robots" content="noindex, nofollow"/.test(html), preview, file);
  }
});

test('sitemap URLs match the configured host and generated page canonicals', () => {
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.ok(urls.length > 0);
  assert.equal(new Set(urls).size, urls.length);
  for (const value of urls) {
    const url = new URL(value);
    assert.equal(url.origin, site.origin, value);
    assert.equal(url.href, new URL(url.pathname, site).href, value);
    const html = read(`${url.pathname.slice(1)}index.html`);
    assert.ok(html.includes(`rel="canonical" href="${value}"`), value);
  }
});

test('robots advertises the configured sitemap while previews disallow crawling', () => {
  assert.equal(read('robots.txt'), preview ? 'User-agent: *\nDisallow: /\n' :
    `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site)}\n`);
});

const decode = value => value?.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, entity) => {
  if (entity.startsWith('#')) return String.fromCodePoint(entity[1].toLowerCase() === 'x' ?
    parseInt(entity.slice(2), 16) : Number(entity.slice(1)));
  return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[entity.toLowerCase()];
});
const meta = (html, key) => decode(html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1]);
const jsonLd = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(match => JSON.parse(match[1]));

test('pages have unique titles and descriptions and usable sharing images', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const file of htmlFiles()) {
    const html = read(file);
    const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1]);
    const description = meta(html, 'description');
    assert.ok(title?.trim(), file);
    assert.ok(description?.trim(), file);
    assert.ok(!titles.has(title), `Duplicate title: ${file}`);
    assert.ok(!descriptions.has(description), `Duplicate description: ${file}`);
    titles.add(title);
    descriptions.add(description);
    assert.equal(meta(html, 'og:title'), title, file);
    assert.equal(meta(html, 'twitter:title'), title, file);
    assert.equal(meta(html, 'og:description'), description, file);
    assert.equal(meta(html, 'twitter:description'), description, file);
    assert.equal(meta(html, 'twitter:card'), 'summary_large_image', file);
    const image = new URL(meta(html, 'og:image'));
    assert.equal(image.origin, site.origin, file);
    assert.equal(meta(html, 'twitter:image'), image.href, file);
    assert.ok(meta(html, 'og:image:alt')?.trim(), file);
    assert.ok(meta(html, 'twitter:image:alt')?.trim(), file);
    assert.ok(existsSync(new URL(image.pathname.slice(1), dist)), `Missing sharing image: ${file}`);
  }
});

test('article structured data agrees with visible dates, canonicals, and sitemap lastmod', () => {
  let count = 0;
  for (const file of htmlFiles()) {
    const html = read(file);
    const isArticle = /^(it|non-it)\/[^/]+\/index\.html$/.test(file);
    const data = jsonLd(html);
    if (!isArticle) {
      assert.equal(meta(html, 'og:type'), 'website', file);
      continue;
    }
    count++;
    assert.equal(meta(html, 'og:type'), 'article', file);
    assert.equal(data.length, 1, file);
    const article = data[0];
    const source = readFileSync(new URL(`../src/content/articles/${file.replace('/index.html', '.md')}`, import.meta.url), 'utf8');
    const frontmatter = source.split('---')[1];
    const publishedAt = frontmatter.match(/^publishedAt:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
    const updatedAt = frontmatter.match(/^updatedAt:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
    assert.equal(article.datePublished, publishedAt, file);
    assert.equal(article.dateModified, updatedAt ?? publishedAt, file);
    assert.equal(article['@context'], 'https://schema.org', file);
    assert.equal(article['@type'], 'BlogPosting', file);
    const canonical = new URL(file.replace(/index\.html$/, ''), site).href;
    assert.equal(article.url, canonical, file);
    assert.equal(article.mainEntityOfPage['@id'], canonical, file);
    assert.equal(article.author.name, 'Atul Kumar', file);
    assert.equal(article.author.url, new URL('/resume/', site).href, file);
    assert.ok(article.headline?.trim(), file);
    assert.ok(article.description?.trim(), file);
    if (meta(html, 'og:image') === new URL('/images/social-default.png', site).href) {
      assert.equal(article.image, undefined, file);
    } else {
      assert.deepEqual(article.image, [meta(html, 'og:image')], file);
    }
    assert.equal(article.datePublished, html.match(/<time datetime="([^"]+)"/)?.[1], file);
    assert.equal(article.datePublished, meta(html, 'article:published_time'), file);
    assert.equal(article.dateModified, meta(html, 'article:modified_time'), file);
    assert.match(article.dateModified, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(article.dateModified >= article.datePublished, file);
    assert.ok(read('sitemap.xml').includes(`<loc>${canonical}</loc><lastmod>${article.dateModified}</lastmod>`), file);
  }
  assert.ok(count > 0);
  const website = jsonLd(read('index.html'))[0];
  assert.equal(website['@type'], 'WebSite');
  assert.equal(website.name, 'Navsankhya');
  assert.equal(website.url, site.href);
});

test('internal page links and local images resolve to built files', () => {
  for (const file of htmlFiles()) {
    const html = read(file);
    const base = new URL(file.replace(/index\.html$/, ''), site);
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g),
      ...html.matchAll(/<img\b[^>]*src="([^"]+)"/g)];
    for (const match of links) {
      const target = new URL(decode(match[1]), base);
      if (target.origin !== site.origin) continue;
      const path = decodeURIComponent(target.pathname).slice(1);
      assert.ok(existsSync(new URL(path.endsWith('/') || !path ? `${path}index.html` : path, dist)),
        `${file}: missing ${target.pathname}`);
    }
  }
});

test('Saraswati editions link to each other and identify the current language', () => {
  const editions = { hi: '/non-it/saraswati-bhi-ek-din-sookh-jaati-hai/', en: '/non-it/even-the-saraswati-runs-dry/' };
  for (const [lang, path] of Object.entries(editions)) {
    const html = read(path.slice(1) + 'index.html');
    assert.ok(html.includes(`<html lang="${lang}"`));
    const nav = html.match(/<nav class="languages"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
    assert.equal(nav.match(/aria-current="page"/g)?.length, 1);
    assert.ok(nav.includes(`href="${path}" aria-current="page"`));
    for (const [locale, url] of Object.entries(editions)) {
      assert.ok(nav.includes(`hreflang="${locale}" href="${url}"`));
      assert.ok(html.includes(`hreflang="${locale}" href="${new URL(url, site)}"`));
    }
  }
});

test('homepage counts both Saraswati editions as one card', () => {
  const home = read('index.html');
  const cards = home.match(/<article class="article-row"[^>]*>[\s\S]*?<\/article>/g) ?? [];
  const bilingual = cards.filter(card => card.includes('saraswati-bhi-ek-din') || card.includes('even-the-saraswati'));
  assert.equal(bilingual.length, 1);
  assert.ok(bilingual[0].includes('href="/non-it/even-the-saraswati-runs-dry/" hreflang="en"'));
  assert.ok(bilingual[0].includes('href="/non-it/saraswati-bhi-ek-din-sookh-jaati-hai/" hreflang="hi"'));
  assert.ok(home.includes(`>${cards.length} articles</span>`));
});
