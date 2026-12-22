import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SEARCH_TEXTS } from '../scripts/search-texts.mjs';
import { sitemap as buildSitemap } from '../scripts/sitemap.mjs';
import { TEMPLATES } from '../templates/data';
import { LIST_IDS, PAGE_IDS, PATH_LOCALES, listTemplates, pagePath } from './index';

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

describe('the pages', () => {
  const texts = SEARCH_TEXTS as Record<string, Record<'tr' | 'en', { title: string; description: string; short: string }>>;

  it('each have their own title and description for search results, short enough to be shown', () => {
    const shown = PAGE_IDS.flatMap((page) => [texts[page]!.tr, texts[page]!.en]);
    expect(new Set(shown.map(({ title }) => title)).size).toBe(PAGE_IDS.length * 2);
    for (const { title, description, short } of shown) {
      expect(title).toMatch(/ \| Kurala$/);
      expect(title.length, title).toBeLessThanOrEqual(70);
      expect(description.length, description).toBeLessThanOrEqual(180);
      expect(short.length).toBeGreaterThan(0);
    }
  });

  it('show ready-made lists that exist and need no names filled in', () => {
    for (const page of LIST_IDS) {
      expect(listTemplates(page).length).toBeGreaterThan(0);
      for (const id of listTemplates(page)) {
        expect(TEMPLATES.find((template) => template.id === id)?.requiresCustomization, id).toBe(false);
      }
    }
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

describe('the AdSense account', () => {
  it('is the same in the head of every page and in ads.txt, and names it without loading a Google script', () => {
    const html = read('index.html');
    const head = html.slice(0, html.indexOf('</head>'));
    const [account, ...more] = all(head, /<meta name="google-adsense-account" content="ca-(pub-\d{16})" \/>/g);
    expect(account).toBeDefined();
    expect(more).toEqual([]);
    expect(read('public/ads.txt')).toContain(`google.com, ${account}, DIRECT, f08c47fec0942fa0`);
    expect(html).not.toMatch(/googlesyndication|doubleclick/);
  });
});
