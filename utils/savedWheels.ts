/** A wheel the user saved by name in this browser ("My wheels"). */
export interface SavedWheel {
  id: string;
  title: string;
  options: string[];
  /** When it was last saved, in milliseconds since 1970. */
  savedAt: number;
}

const KEY = 'kurala-saved-wheels';
/** How many wheels "My wheels" keeps. */
export const MAX_SAVED_WHEELS = 50;

const isSavedWheel = (value: unknown): value is SavedWheel => {
  const w = value as SavedWheel;
  return (
    typeof w === 'object' &&
    w !== null &&
    typeof w.id === 'string' &&
    typeof w.title === 'string' &&
    typeof w.savedAt === 'number' &&
    Array.isArray(w.options) &&
    w.options.every((option) => typeof option === 'string')
  );
};

/** The wheels saved in this browser, newest first. Anything unreadable is left out. */
export function loadSavedWheels(): SavedWheel[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter(isSavedWheel) : [];
  } catch {
    return [];
  }
}

/** Saves the list in this browser. False when the browser refused (blocked or full storage). */
export function storeSavedWheels(wheels: readonly SavedWheel[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(wheels));
    return true;
  } catch {
    return false;
  }
}

const sameTitle = (a: string, b: string) => a.toLocaleLowerCase('tr-TR') === b.toLocaleLowerCase('tr-TR');

export type SaveResult =
  | { kind: 'added' | 'updated'; wheels: SavedWheel[] }
  | { kind: 'full'; wheels: SavedWheel[] };

/**
 * Saves a wheel by its title. A wheel with the same title (case aside) is replaced and moves to the top;
 * a new title is added on top, unless "My wheels" is full.
 */
export function saveWheel(
  wheels: readonly SavedWheel[],
  wheel: { title: string; options: readonly string[] },
  now: number,
  newId: () => string
): SaveResult {
  const existing = wheels.find((w) => sameTitle(w.title, wheel.title));
  if (!existing && wheels.length >= MAX_SAVED_WHEELS) return { kind: 'full', wheels: [...wheels] };
  const saved: SavedWheel = { id: existing?.id ?? newId(), title: wheel.title, options: [...wheel.options], savedAt: now };
  return {
    kind: existing ? 'updated' : 'added',
    wheels: [saved, ...wheels.filter((w) => w !== existing)],
  };
}

/** The list without the wheel with this id. */
export const removeWheel = (wheels: readonly SavedWheel[], id: string): SavedWheel[] => wheels.filter((w) => w.id !== id);
