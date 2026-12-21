/** Longest address this app will create. Common browsers take far more; this keeps links easy to paste. */
export const MAX_SHARE_LENGTH = 6000;
const PARAM = 'list';
const TEMPLATE_PARAM = 'template';
const TITLE_PARAM = 'title';
/** Longest wheel title, like an option name. */
export const MAX_TITLE_LENGTH = 60;

/** A title as the wheel shows it: single spaces, trimmed, at most MAX_TITLE_LENGTH characters. */
export const cleanTitle = (raw: string): string => raw.replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE_LENGTH);

/** The `&title=` part of a link, or nothing for an empty title. */
const titlePart = (title?: string): string => {
  const clean = cleanTitle(title ?? '');
  return clean ? `&${TITLE_PARAM}=${encodeURIComponent(clean)}` : '';
};

const toBase64Url = (bytes: Uint8Array): string => {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromBase64Url = (text: string): Uint8Array => {
  const base64 = text.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
};

export const encodeOptions = (names: readonly string[]): string =>
  toBase64Url(new TextEncoder().encode(JSON.stringify(names)));

/** The names in an encoded token, or null when the token is not a list of names. */
export function decodeOptions(token: string): string[] | null {
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(fromBase64Url(token)));
    return Array.isArray(parsed) && parsed.every((item) => typeof item === 'string') ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * The address share links start from: always the root. The path (/tr/, /en/) would carry the sender's
 * language to the other person, and the query could carry anything.
 */
export const shareBase = (location: { origin: string }): string => `${location.origin}/`;

/** The address that opens the wheel with these names and title, or null when the list is too long to share. */
export function shareUrl(base: string, names: readonly string[], title?: string): string | null {
  const url = `${base}#${PARAM}=${encodeOptions(names)}${titlePart(title)}`;
  return url.length <= MAX_SHARE_LENGTH ? url : null;
}

/** The names carried by an address fragment, or null when the fragment has none. */
export function optionsFromHash(hash: string): string[] | null {
  const match = new RegExp(`(?:^#|&)${PARAM}=([A-Za-z0-9_-]+)`).exec(hash);
  return match ? decodeOptions(match[1]!) : null;
}

/**
 * The address that opens a ready-made list by its id. It stays short however long the list is, and the list
 * opens in the receiver's language.
 */
export const templateShareUrl = (base: string, id: string, title?: string): string =>
  `${base}#${TEMPLATE_PARAM}=${encodeURIComponent(id)}${titlePart(title)}`;

/** The ready-made list id carried by an address fragment, or null when the fragment has none. */
export function templateIdFromHash(hash: string): string | null {
  const match = new RegExp(`(?:^#|&)${TEMPLATE_PARAM}=([a-z0-9-]+)`).exec(hash);
  return match ? match[1]! : null;
}

/** The wheel title carried by an address fragment, or null when the fragment has none. */
export function titleFromHash(hash: string): string | null {
  const match = new RegExp(`(?:^#|&)${TITLE_PARAM}=([^&]*)`).exec(hash);
  if (!match) return null;
  try {
    return cleanTitle(decodeURIComponent(match[1]!)) || null;
  } catch {
    return null;
  }
}
