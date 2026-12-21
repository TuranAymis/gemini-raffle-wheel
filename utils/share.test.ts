import { describe, expect, it } from 'vitest';
import {
  MAX_SHARE_LENGTH,
  decodeOptions,
  encodeOptions,
  optionsFromHash,
  shareBase,
  shareUrl,
  templateIdFromHash,
  templateShareUrl,
  titleFromHash,
} from './share';

describe('share links', () => {
  it('round-trip the names, Turkish letters and emoji included', () => {
    const names = ['Zlatan İbrahimović', 'Pelé 😀', 'Ayşe & "Mehmet"'];
    expect(decodeOptions(encodeOptions(names))).toEqual(names);
  });

  it('build an address that opens with the same names', () => {
    const url = shareUrl('https://example.test/', ['Messi', 'Ronaldo']);
    expect(url).not.toBeNull();
    expect(optionsFromHash(new URL(url!).hash)).toEqual(['Messi', 'Ronaldo']);
  });

  it('start at the root, without the language path, the query or an older list', () => {
    const current = new URL('https://example.test/tr/?ref=mail#list=abc');
    expect(shareUrl(shareBase(current), ['Messi'])).toBe(`https://example.test/#list=${encodeOptions(['Messi'])}`);
  });

  it('refuse a list too long for an address', () => {
    const names = Array.from({ length: 300 }, (_, i) => `Seçenek numarası ${i}`);
    expect(shareUrl('https://example.test/', names)).toBeNull();
    expect(MAX_SHARE_LENGTH).toBeGreaterThan(1000);
  });

  it('ignore fragments without a list, and tokens that are not lists of names', () => {
    expect(optionsFromHash('#foo=bar')).toBeNull();
    expect(optionsFromHash('')).toBeNull();
    expect(decodeOptions('!!!')).toBeNull();
    expect(decodeOptions('eyJhIjoxfQ')).toBeNull(); // {"a":1}: an object, not a list
  });

  it('find the list among other fragment parts', () => {
    const token = encodeOptions(['Messi']);
    expect(optionsFromHash(`#theme=dark&list=${token}`)).toEqual(['Messi']);
  });

  it('open a ready-made list by its id, with a short link', () => {
    const url = templateShareUrl('https://example.test/', 'imdb-top-250');
    expect(url).toBe('https://example.test/#template=imdb-top-250');
    expect(templateIdFromHash(new URL(url).hash)).toBe('imdb-top-250');
    expect(optionsFromHash(new URL(url).hash)).toBeNull();
  });

  it('find no ready-made list id in other fragments', () => {
    expect(templateIdFromHash('')).toBeNull();
    expect(templateIdFromHash('#list=abc')).toBeNull();
    expect(templateIdFromHash('#template=<script>')).toBeNull();
  });

  it('carry the wheel title next to the list or the ready-made list', () => {
    const listed = new URL(shareUrl('https://example.test/', ['Messi', 'Ronaldo'], '  Kim   kazanır? ')!);
    expect(optionsFromHash(listed.hash)).toEqual(['Messi', 'Ronaldo']);
    expect(titleFromHash(listed.hash)).toBe('Kim kazanır?');

    const template = new URL(templateShareUrl('https://example.test/', 'imdb-top-250', 'Cuma film gecesi & mısır'));
    expect(templateIdFromHash(template.hash)).toBe('imdb-top-250');
    expect(titleFromHash(template.hash)).toBe('Cuma film gecesi & mısır');
  });

  it('leave the title out when there is none, and clean a title read from a link', () => {
    expect(shareUrl('https://example.test/', ['Messi'], '   ')).toBe(`https://example.test/#list=${encodeOptions(['Messi'])}`);
    expect(templateShareUrl('https://example.test/', 'coco')).toBe('https://example.test/#template=coco');
    expect(titleFromHash('#list=abc')).toBeNull();
    expect(titleFromHash('#list=abc&title=%E0%A4%A')).toBeNull();
    expect(titleFromHash(`#template=coco&title=${'x'.repeat(80)}`)).toHaveLength(60);
  });
});
