import { describe, expect, it } from 'vitest';
import { DRAW_PATHS, LOCALES, drawHref, isDrawPath, localeFromPath, startingDrawLocale, startingLocale, wheelHref } from './index';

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

describe('the name draw page', () => {
  it('has its own address in Turkish and English, with or without the last slash', () => {
    expect(isDrawPath('/tr/kura-cekme/')).toBe(true);
    expect(isDrawPath('/en/name-draw')).toBe(true);
    expect(isDrawPath('/tr/')).toBe(false);
    expect(isDrawPath('/')).toBe(false);
    expect(localeFromPath(DRAW_PATHS.tr)).toBe('tr');
    expect(localeFromPath(DRAW_PATHS.en)).toBe('en');
  });

  it('keeps the language of the visitor when they come from the wheel', () => {
    for (const locale of LOCALES) {
      const { pathname, hash } = new URL(drawHref(locale), 'https://kurala.fun');
      expect(isDrawPath(pathname)).toBe(true);
      expect(startingDrawLocale(pathname, hash)).toBe(locale);
    }
    expect(startingDrawLocale('/tr/kura-cekme/', '#lang=xx')).toBe('tr');
  });

  it('leads back to the wheel in the same language', () => {
    expect(wheelHref('tr')).toBe('/tr/');
    expect(wheelHref('en')).toBe('/en/');
    expect(wheelHref('de')).toBe('/');
  });
});
