import { describe, expect, it } from 'vitest';
import { MAX_NUMBER, clampWhole, pickNumbers } from './numbers';

describe('pickNumbers', () => {
  it('stays in the range and reaches both ends of it', () => {
    const picked = pickNumbers(-2, 2, 1000, false);
    expect(new Set(picked)).toEqual(new Set([-2, -1, 0, 1, 2]));
  });

  it('gives different numbers when repeats are off, down to the whole range', () => {
    expect(pickNumbers(1, 100, 100, true).sort((a, b) => a - b)).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
  });

  it('throws a repeated number back instead of moving to its neighbor', () => {
    const values = [4, 4, 7];
    expect(pickNumbers(1, 10, 2, true, (into) => { into[0] = values.shift()!; })).toEqual([5, 8]);
  });

  it('takes the widest range', () => {
    const [value] = pickNumbers(-MAX_NUMBER, MAX_NUMBER, 1, false);
    expect(Math.abs(value!)).toBeLessThanOrEqual(MAX_NUMBER);
  });

  it('refuses a range that cannot give that many numbers', () => {
    expect(() => pickNumbers(5, 1, 1, false)).toThrow(RangeError);
    expect(() => pickNumbers(1, 3, 4, true)).toThrow(RangeError);
  });
});

describe('clampWhole', () => {
  it('keeps whole numbers within the limits', () => {
    expect(clampWhole(3.9, 1, 6)).toBe(3);
    expect(clampWhole(99, 1, 6)).toBe(6);
    expect(clampWhole(-4, 1, 6)).toBe(1);
    expect(clampWhole(NaN, 1, 6)).toBe(1);
  });
});
