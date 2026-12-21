const KEY = 'gemini-raffle-options';

/** The list saved in this browser, or null when nothing was saved yet (the first visit). */
export function loadOptions(): string[] | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every((item) => typeof item === 'string') ? parsed : null;
  } catch {
    return null;
  }
}

/** Saves the list in this browser. A blocked or full storage just means the list lasts for the visit. */
export function saveOptions(names: readonly string[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(names));
  } catch {
    // Storage can be blocked: nothing else depends on the save.
  }
}

const TITLE_KEY = 'kurala-title';

/** The wheel's title saved in this browser, or null when none was saved. */
export function loadTitle(): string | null {
  try {
    return localStorage.getItem(TITLE_KEY);
  } catch {
    return null;
  }
}

/** Saves the wheel's title in this browser; an empty title removes it. */
export function saveTitle(title: string): void {
  try {
    if (title) localStorage.setItem(TITLE_KEY, title);
    else localStorage.removeItem(TITLE_KEY);
  } catch {
    // Storage can be blocked: the title lasts for the visit.
  }
}
