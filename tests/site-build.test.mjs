import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
function listHTML(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listHTML(path) : entry.name.endsWith('.html') ? [path] : [];
  });
}
function readRoute(path) {
  return readFileSync(new URL(path.replace(/^\//, '') + 'index.html', dist), 'utf8');
}
const years = readdirSync(new URL('../src/content/year-in-review/', import.meta.url))
  .map(name => /^year-in-review-(\d{4})\.md$/.exec(name)?.[1])
  .filter(Boolean)
  .sort((a, b) => b.localeCompare(a));
const latestYear = years[0];

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)));

test('dependency and engine declarations agree with lockfile', () => {
  assert.deepEqual(manifest.dependencies, lock.packages[''].dependencies);
  assert.deepEqual(manifest.engines, lock.packages[''].engines);
});

test('primary pages and yearly reflection routes exist; no obsolete Writing route', () => {
  for (const path of ['/', '/projects/', ...years.map(year => `/${year}/`)]) assert.ok(readRoute(path));
  assert.equal(existsSync(new URL('writing/index.html', dist)), false);
  assert.ok(years.includes('2026'));
  for (const year of years) {
    const html = readRoute(`/${year}/`);
    assert.match(html, new RegExp(`<h1[^>]*>${year}</h1>`));
    assert.match(html, /class="year-review"/);
    assert.match(html, /<ol(?:\s[^>]*)?>/);
  }
});

test('generated pages have one primary heading, correct navigation, and valid local references', () => {
  const files = listHTML(fileURLToPath(dist));
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    assert.equal([...html.matchAll(/<h1\b/gi)].length, 1, file);
    const nav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
    assert.ok(nav.includes(`href="/${latestYear}/"`), file);
    for (const year of years.slice(1)) assert.ok(!nav.includes(`href="/${year}/"`), file);
    assert.doesNotMatch(nav, /Writing|\/writing\//, file);
    const route = relative(fileURLToPath(dist), file).split(sep)[0];
    const isOlderYear = years.slice(1).includes(route);
    assert.equal([...nav.matchAll(/aria-current="page"/g)].length, isOlderYear ? 0 : 1, file);
    for (const [, url] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
      const parsed = new URL(url, 'https://test.invalid');
      const target = new URL(parsed.pathname.slice(1), dist);
      assert.ok(existsSync(target), `${file}: ${url}`);
      if (statSync(target).isDirectory()) assert.ok(existsSync(new URL('index.html', target)), `${file}: ${url}`);
    }
  }
});

test('carousel indicators represent unique featured projects, and archive cards link to actual pages', () => {
  const home = readRoute('/');
  const archive = readRoute('/projects/');
  const indicatorCount = [...home.matchAll(/class="carousel-dot"/g)].length;
  const totalSlides = [...home.matchAll(/class="carousel-slide"/g)].length;
  const duplicated = [...home.matchAll(/data-copy="(?:before|after)"/g)].length;
  assert.equal(totalSlides - duplicated, indicatorCount);
  if (indicatorCount > 1) assert.equal(duplicated,indicatorCount*4);
  const links = [...archive.matchAll(/href="(\/projects\/[^"]+?\/)"/g)].map(match=>match[1]);
  assert.equal(new Set(links).size,links.length);
  for (const link of links) assert.ok(readRoute(link));
});
