import { cleanName } from './options';

/** The most entries one draw takes, and the most winners or reserves it picks. */
export const MAX_ENTRIES = 10_000;
export const MAX_PLACES = 50;
/** A line may hold more than a name, e.g. a ticket number. Cutting it short could make two people look like one. */
const MAX_LINE_LENGTH = 200;

/** Fills an array with random 32-bit numbers. The browser's secure generator by default; tests pass their own. */
export type RandomSource = (into: Uint32Array) => void;
const secureRandom: RandomSource = (into) => {
  crypto.getRandomValues(into);
};

const RANGE = 2 ** 32;

/**
 * A random whole number from 0 up to, but not including, `below`, each with exactly the same chance. A plain
 * remainder would favour the small numbers, so values from the uneven end of the range are drawn again.
 */
export function randomBelow(below: number, random: RandomSource = secureRandom): number {
  if (!Number.isInteger(below) || below < 1 || below > RANGE) throw new RangeError(`Cannot pick below ${below}`);
  const fair = RANGE - (RANGE % below);
  const value = new Uint32Array(1);
  do random(value);
  while (value[0]! >= fair);
  return value[0]! % below;
}

/** The same items in a random order, every order with the same chance. */
export function shuffled<T>(items: readonly T[], random?: RandomSource): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomBelow(i + 1, random);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** The names in a text with one name per line. Empty lines are skipped; names past MAX_ENTRIES are only counted. */
export function parseEntries(text: string): { names: string[]; overflow: number } {
  const names = text.split(/\r\n|\r|\n/).map((line) => cleanName(line, MAX_LINE_LENGTH)).filter((name) => name !== '');
  return { names: names.slice(0, MAX_ENTRIES), overflow: Math.max(0, names.length - MAX_ENTRIES) };
}

/**
 * Gives every name a number, the same one for names that differ only in capital letters. Both readings of the letter I
 * count, so "ISABEL" is "isabel" and "IŞIK" is "ışık"; "Sıla" and "Sila" stay two people.
 */
export function peopleOf(names: readonly string[]): number[] {
  const known = new Map<string, number>();
  return names.map((name, index) => {
    const turkish = `tr:${name.toLocaleLowerCase('tr-TR')}`;
    const plain = `en:${name.toLocaleLowerCase('en-US')}`;
    const person = known.get(turkish) ?? known.get(plain) ?? index;
    known.set(turkish, person);
    known.set(plain, person);
    return person;
  });
}

export interface Entries {
  /** The names that are in the draw, in the order of the list. */
  names: string[];
  /** Who each name belongs to; equal numbers are the same person. */
  people: number[];
  /** How many different people there are. */
  distinct: number;
  /** How many lines repeat an earlier name. They are left out of `names` when repeats are removed. */
  repeats: number;
}

/** Gets a list ready for the draw: with `removeRepeats` only the first line of each name stays. */
export function prepareEntries(list: readonly string[], removeRepeats: boolean): Entries {
  const people = peopleOf(list);
  const distinct = new Set(people).size;
  // A person's number is the line their name is first on.
  const keep = (_: unknown, index: number) => !removeRepeats || people[index] === index;
  return {
    names: list.filter(keep),
    people: people.filter(keep),
    distinct,
    repeats: list.length - distinct,
  };
}

/**
 * Picks winners, then reserves, one after another. Every entry left has the same chance at each step, and a person
 * already picked is passed over, so nobody takes two places.
 */
export function drawPlaces(
  entries: Pick<Entries, 'names' | 'people' | 'distinct'>,
  winners: number,
  reserves: number,
  random: RandomSource = secureRandom
): { winners: string[]; reserves: string[] } {
  const places = winners + reserves;
  if (places > entries.distinct) throw new RangeError('More places than people');
  const left = entries.names.map((_, index) => index);
  const taken = new Set<number>();
  const picked: string[] = [];
  while (picked.length < places) {
    const at = randomBelow(left.length, random);
    const entry = left[at]!;
    // The last entry fills the gap: the order of what is left does not matter for an even pick.
    left[at] = left[left.length - 1]!;
    left.pop();
    const person = entries.people[entry]!;
    if (taken.has(person)) continue;
    taken.add(person);
    picked.push(entries.names[entry]!);
  }
  return { winners: picked.slice(0, winners), reserves: picked.slice(winners) };
}

export interface DrawResult {
  title: string;
  winners: string[];
  reserves: string[];
  /** How many different people took part. */
  people: number;
  /** When it was drawn, in milliseconds since 1970. */
  at: number;
}

export interface DrawState {
  title: string;
  /** The list as typed, one name per line. */
  text: string;
  winners: number;
  reserves: number;
  removeRepeats: boolean;
  result: DrawResult | null;
}

export const EMPTY_DRAW: DrawState = { title: '', text: '', winners: 1, reserves: 1, removeRepeats: true, result: null };

/** A whole number within the limits, or the lowest one for anything that is not a number. */
export const clampPlaces = (value: number, min: number): number =>
  Number.isFinite(value) ? Math.min(MAX_PLACES, Math.max(min, Math.trunc(value))) : min;

const KEY = 'kurala-draw';

const isNames = (value: unknown): value is string[] => Array.isArray(value) && value.every((name) => typeof name === 'string');

const isResult = (value: unknown): value is DrawResult => {
  const result = value as DrawResult;
  return (
    typeof result === 'object' &&
    result !== null &&
    typeof result.title === 'string' &&
    isNames(result.winners) &&
    isNames(result.reserves) &&
    typeof result.people === 'number' &&
    typeof result.at === 'number'
  );
};

/** The draw left in this browser, with its last result. Anything unreadable falls back to an empty draw. */
export function loadDraw(): DrawState {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<DrawState> | null;
    if (typeof saved !== 'object' || saved === null) return EMPTY_DRAW;
    return {
      title: typeof saved.title === 'string' ? saved.title : '',
      text: typeof saved.text === 'string' ? saved.text : '',
      winners: clampPlaces(Number(saved.winners), 1),
      reserves: clampPlaces(Number(saved.reserves), 0),
      removeRepeats: saved.removeRepeats !== false,
      result: isResult(saved.result) ? saved.result : null,
    };
  } catch {
    return EMPTY_DRAW;
  }
}

/** Keeps the draw in this browser only. A blocked or full storage just means it lasts for the visit. */
export function saveDraw(state: DrawState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage can be blocked or full: nothing else depends on the save.
  }
}
