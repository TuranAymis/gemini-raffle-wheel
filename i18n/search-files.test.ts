import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { sitemap as buildSitemap } from '../scripts/sitemap.mjs';
import { PAGE_IDS, PATH_LOCALES, pagePath } from './index';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const all = (text: string, pattern: RegExp) => [...text.matchAll(pattern)].map((match) => match[1]!);

const SITE = 'https://kurala.fun';
// Built the way scripts/build-locale-pages.mjs does, from the same list of addresses.
const sitemap = buildSitemap(
  SITE,
  [{ tr: '/tr/', en: '/en/' }, ...PAGE_IDS.map((page) => ({ tr: pagePath(page, 'tr'), en: pagePath(page, 'en') }))],
  'en',
);
const addresses = all(sitemap, /<loc>([^<]+)<\/loc>/g);

describe('the sitemap', () => {
  it('lists the wheel and every tool in every language that has an address, each once', () => {
    for (const locale of PATH_LOCALES) expect(addresses).toContain(`${SITE}/${locale}/`);
    for (const page of PAGE_IDS) {
      for (const locale of ['tr', 'en'] as const) expect(addresses).toContain(`${SITE}${pagePath(page, locale)}`);
    }
    expect(new Set(addresses).size).toBe(addresses.length);
  });

  it('names only listed pages as other languages: an address with another canonical would be ignored', () => {
    const alternates = all(sitemap, /<xhtml:link [^>]*href="([^"]+)"/g);
    expect(alternates.length).toBeGreaterThan(0);
    for (const address of alternates) expect(addresses).toContain(address);
  });
});

describe('robots.txt', () => {
  const robots = read('public/robots.txt');

  it('lets search engines read every page and tells them where the sitemap is', () => {
    expect(robots).toMatch(/^User-agent: \*\nAllow: \/$/m);
    expect(robots).not.toMatch(/^Disallow:\s*\S/m);
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });
});
