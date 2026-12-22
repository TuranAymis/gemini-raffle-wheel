import { describe, expect, it } from 'vitest';
import {
  LOCALES,
  PAGE_IDS,
  localeFromPath,
  pageAt,
  pageHref,
  pagePath,
  startingLocale,
  startingPageLocale,
  wheelHref,
} from './index';

describe('the language in the address', () => {
  it('reads /tr/ and /en/, with or without a trailing part', () => {
    expect(localeFromPath('/tr/')).toBe('tr');
    expect(localeFromPath('/tr')).toBe('tr');
    expect(localeFromPath('/en/')).toBe('en');
    expect(localeFromPath('/en/anything')).toBe('en');
  });

  it('is null for the root and for other languages', () => {
    expect(localeFromPath('/')).toBeNull();
    expect(localeFromPath('/de/')).toBeNull();
    expect(localeFromPath('/entry')).toBeNull();
    expect(localeFromPath('/tr-x/')).toBeNull();
  });

  it('starts in the language of the address; without one, in English when nothing is saved', () => {
    expect(startingLocale('/tr/')).toBe('tr');
    expect(startingLocale('/en/')).toBe('en');
    // No storage in this test environment: the saved choice falls back to English.
    expect(startingLocale('/')).toBe('en');
  });
});

describe('the tools with their own address', () => {
  it('are found by their Turkish and English address, with or without the last slash', () => {
    for (const page of PAGE_IDS) {
      for (const locale of ['tr', 'en'] as const) {
        const path = pagePath(page, locale);
        expect(path).toMatch(new RegExp(`^/${locale}/[a-z0-9-]+/$`));
        expect(pageAt(path)).toBe(page);
        expect(pageAt(path.slice(0, -1))).toBe(page);
        expect(localeFromPath(path)).toBe(locale);
      }
    }
    expect(pageAt('/tr/')).toBeNull();
    expect(pageAt('/')).toBeNull();
  });

  it('have different addresses', () => {
    const paths = PAGE_IDS.flatMap((page) => [pagePath(page, 'tr'), pagePath(page, 'en')]);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('keep the language of the visitor when they come from another page', () => {
    for (const page of PAGE_IDS) {
      for (const locale of LOCALES) {
        const { pathname, hash } = new URL(pageHref(page, locale), 'https://kurala.fun');
        expect(pageAt(pathname)).toBe(page);
        expect(startingPageLocale(pathname, hash)).toBe(locale);
      }
    }
    expect(startingPageLocale('/tr/kura-cekme/', '#lang=xx')).toBe('tr');
  });

  it('lead back to the wheel in the same language', () => {
    expect(wheelHref('tr')).toBe('/tr/');
    expect(wheelHref('en')).toBe('/en/');
    expect(wheelHref('de')).toBe('/');
  });
});
