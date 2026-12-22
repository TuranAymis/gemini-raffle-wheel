import { describe, expect, it } from 'vitest';
import { MAX_ENTRIES, clampPlaces, drawPlaces, parseEntries, peopleOf, prepareEntries, randomBelow, type RandomSource } from './draw';

/** A source that hands out these numbers in order. */
const fixed = (...values: number[]): RandomSource => {
  let next = 0;
  return (into) => {
    into[0] = values[next++]!;
  };
};

describe('randomBelow', () => {
  it('draws again instead of favouring the small numbers', () => {
    // 2^32 is one more than a multiple of 3: the last value would give 0 an extra chance.
    expect(randomBelow(3, fixed(2 ** 32 - 1, 5))).toBe(2);
    expect(randomBelow(3, fixed(2 ** 32 - 2))).toBe(2);
  });

  it('stays inside its limits with the secure generator', () => {
    for (let i = 0; i < 1000; i++) {
      const value = randomBelow(7);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(7);
    }
  });

  it('refuses an empty range', () => {
    expect(() => randomBelow(0)).toThrow(RangeError);
  });
});

describe('the list', () => {
  it('has one name per line, tidied, without empty lines', () => {
    expect(parseEntries('  Ayşe   Yılmaz \r\n\r\nMehmet\nAli').names).toEqual(['Ayşe Yılmaz', 'Mehmet', 'Ali']);
  });

  it('does not take two long lines for one person', () => {
    const start = 'Ayşe Yılmaz, Kadıköy şubesi, yılbaşı kampanyası, katılım numarası';
    expect(prepareEntries(parseEntries(`${start} 1041\n${start} 1042`).names, true).distinct).toBe(2);
  });

  it('counts the names that do not fit', () => {
    const { names, overflow } = parseEntries(Array.from({ length: MAX_ENTRIES + 3 }, (_, i) => `n${i}`).join('\n'));
    expect(names).toHaveLength(MAX_ENTRIES);
    expect(overflow).toBe(3);
  });

  it('takes names that differ only in capital letters as one person, in Turkish and in English', () => {
    expect(peopleOf(['ışık', 'IŞIK', 'İpek', 'ipek', 'ISABEL', 'isabel'])).toEqual([0, 0, 2, 2, 4, 4]);
    expect(peopleOf(['Sıla', 'Sila'])).toEqual([0, 1]);
  });

  it('keeps the first line of a repeated name, or every line when repeats stay', () => {
    const list = ['Ayşe', 'Ali', 'AYŞE', 'ayşe'];
    expect(prepareEntries(list, true)).toMatchObject({ names: ['Ayşe', 'Ali'], distinct: 2, repeats: 2 });
    expect(prepareEntries(list, false)).toMatchObject({ names: list, distinct: 2, repeats: 2 });
  });
});

describe('drawPlaces', () => {
  const list = ['a', 'b', 'c', 'd', 'e', 'f'];

  it('fills the winners first, then the reserves, with different people', () => {
    const { winners, reserves } = drawPlaces(prepareEntries(list, true), 2, 3);
    expect(winners).toHaveLength(2);
    expect(reserves).toHaveLength(3);
    expect(new Set([...winners, ...reserves]).size).toBe(5);
  });

  it('can place everyone, and refuses more places than people', () => {
    const entries = prepareEntries(['a', 'A', 'b'], false);
    expect(drawPlaces(entries, 1, 1).winners).toHaveLength(1);
    expect(() => drawPlaces(entries, 2, 1)).toThrow(RangeError);
  });

  it('never gives two places to a repeated name', () => {
    const entries = prepareEntries(['a', 'A', 'a', 'a', 'b', 'c'], false);
    for (let i = 0; i < 200; i++) {
      const { winners, reserves } = drawPlaces(entries, 2, 1);
      expect(new Set([...winners, ...reserves].map((name) => name.toLowerCase())).size).toBe(3);
    }
  });

  it('gives every entry the same chance in every place', () => {
    const rounds = 24_000;
    const counts = [0, 1, 2].map(() => new Map(list.map((name) => [name, 0])));
    const entries = prepareEntries(list, true);
    for (let i = 0; i < rounds; i++) {
      const { winners, reserves } = drawPlaces(entries, 2, 1);
      [...winners, ...reserves].forEach((name, place) => counts[place]!.set(name, counts[place]!.get(name)! + 1));
    }
    // 4000 expected with a deviation of about 58: ten deviations never fail by chance.
    for (const place of counts) for (const count of place.values()) expect(Math.abs(count - rounds / 6)).toBeLessThan(580);
  });

  it('gives a repeated name a chance per line when repeats stay', () => {
    const entries = prepareEntries(['a', 'a', 'a', 'b'], false);
    let wins = 0;
    for (let i = 0; i < 8000; i++) if (drawPlaces(entries, 1, 0).winners[0] === 'a') wins++;
    // 6000 expected with a deviation of about 39.
    expect(Math.abs(wins - 6000)).toBeLessThan(390);
  });
});

describe('clampPlaces', () => {
  it('keeps the number of places within its limits', () => {
    expect(clampPlaces(3.9, 1)).toBe(3);
    expect(clampPlaces(0, 1)).toBe(1);
    expect(clampPlaces(999, 0)).toBe(50);
    expect(clampPlaces(Number.NaN, 0)).toBe(0);
  });
});
