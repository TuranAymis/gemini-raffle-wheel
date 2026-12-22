import { randomBelow, type RandomSource } from './draw';

/** The furthest a range reaches on either side of zero, and the most numbers one pick gives. */
export const MAX_NUMBER = 1_000_000_000;
export const MAX_COUNT = 100;

/** A whole number within the limits; anything that is not a number becomes the smallest one allowed. */
export const clampWhole = (value: number, min: number, max: number): number =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, Math.trunc(value))) : min;

/**
 * Random whole numbers from `min` to `max`, both included, in the order they were picked. Every number has the same
 * chance. Without repeats, a number that is already picked is thrown back; the range has to hold enough numbers.
 */
export function pickNumbers(min: number, max: number, count: number, unique: boolean, random?: RandomSource): number[] {
  const size = max - min + 1;
  if (size < 1 || (unique && count > size)) throw new RangeError(`Cannot pick ${count} from ${min} to ${max}`);
  const picked: number[] = [];
  const seen = new Set<number>();
  while (picked.length < count) {
    const value = min + randomBelow(size, random);
    if (unique && seen.has(value)) continue;
    seen.add(value);
    picked.push(value);
  }
  return picked;
}
