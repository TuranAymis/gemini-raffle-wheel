import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DRAW_PATHS, PATH_LOCALES } from './index';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const all = (text: string, pattern: RegExp) => [...text.matchAll(pattern)].map((match) => match[1]!);

const SITE = 'https://kurala.fun';
const sitemap = read('public/sitemap.xml');
const addresses = all(sitemap, /<loc>([^<]+)<\/loc>/g);

describe('the sitemap', () => {
  it('lists the wheel and the name draw in every language that has an address', () => {
    for (const locale of PATH_LOCALES) expect(addresses).toContain(`${SITE}/${locale}/`);
    for (const path of Object.values(DRAW_PATHS)) expect(addresses).toContain(`${SITE}${path}`);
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
