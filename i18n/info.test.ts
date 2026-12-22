import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { INFO_IDS } from './index';
import { CONTACT_EMAIL, INFO } from './info';

const root = new URL('../', import.meta.url);
const CODE = ['', 'ads/', 'components/', 'i18n/', 'theme/', 'tools/', 'utils/'].flatMap((folder) =>
  readdirSync(new URL(folder || '.', root))
    .filter((name) => /\.tsx?$/.test(name) && !/\.test\.|\.config\./.test(name))
    .map((name) => readFileSync(new URL(`${folder}${name}`, root), 'utf8')),
).join('\n');

describe('the privacy, about and contact texts', () => {
  it('have the same pieces in Turkish and English', () => {
    for (const id of INFO_IDS) {
      const shape = (locale: 'tr' | 'en') =>
        INFO[id][locale].blocks.map((block) => (block.kind === 'list' ? `list ${block.items.length}` : block.kind));
      expect(shape('en'), id).toEqual(shape('tr'));
    }
  });

  it('give the contact address on the contact and privacy pages', () => {
    expect(CONTACT_EMAIL).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
    for (const id of ['contact', 'privacy'] as const) {
      for (const locale of ['tr', 'en'] as const) expect(INFO[id][locale].blocks).toContainEqual({ kind: 'email' });
    }
  });
});

describe('what the privacy text says', () => {
  // A new entry here has to be added to the list of stored things in the privacy text (i18n/info.ts) first.
  it('covers everything the site keeps in the browser', () => {
    const keys = [...CODE.matchAll(/'((?:kurala|gemini)-[a-z-]+)'/g)].map((match) => match[1]!);
    // Ids of elements on the page, not of anything stored.
    const ids = ['kurala-cjk-font', 'kurala-tokens'];
    expect([...new Set(keys)].filter((key) => !ids.includes(key)).sort()).toEqual([
      'gemini-raffle-options',
      'kurala-consent',
      'kurala-draw',
      'kurala-history',
      'kurala-locale',
      'kurala-saved-wheels',
      'kurala-theme',
      'kurala-tip-done',
      'kurala-title',
    ]);
  });

  it('names both measurement tools: ours, and the one Cloudflare adds to the live pages', () => {
    for (const locale of ['tr', 'en'] as const) {
      const privacy = JSON.stringify(INFO.privacy[locale]);
      expect(privacy).toContain('Umami');
      expect(privacy).toContain('Cloudflare Web Analytics');
    }
  });

  it('is still true: no cookies and no requests of its own', () => {
    expect(CODE).not.toMatch(/document\.cookie|sessionStorage|indexedDB|\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
  });
});
