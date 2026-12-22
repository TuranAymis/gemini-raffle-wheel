import { MESSAGES, type MessageKey } from './messages';
import PAGE_FILE from './pages.json' with { type: 'json' };

export const LOCALES = ['en', 'tr', 'de', 'es', 'ja', 'zh-CN'] as const;
export type Locale = (typeof LOCALES)[number];

/** English is the default, and the fallback for any missing translation. */
export const DEFAULT_LOCALE: Locale = 'en';

const STORAGE_KEY = 'kurala-locale';
const CJK_FONT_ID = 'kurala-cjk-font';

/** Google Fonts family that carries the glyphs Plus Jakarta Sans and Inter lack, per language. */
const CJK_FONTS: Partial<Record<Locale, string>> = {
  ja: 'Noto+Sans+JP:wght@400;500;700',
  'zh-CN': 'Noto+Sans+SC:wght@400;500;700',
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value);

/** The language chosen before, or English on a first visit (the browser language is not used). */
export function savedLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Storage can be blocked: English is the fallback.
  }
  return DEFAULT_LOCALE;
}

/** Locales that have their own address: /tr/ and /en/ (built as static pages with their own title and text). */
export const PATH_LOCALES: readonly Locale[] = ['tr', 'en'];

/** The language of the address (/tr/… or /en/…), or null on any other address. */
export function localeFromPath(pathname: string): Locale | null {
  const match = /^\/(tr|en)(\/|$)/.exec(pathname);
  return match && (PATH_LOCALES as readonly string[]).includes(match[1]!) ? (match[1] as Locale) : null;
}

/** The language to start with: the one in the address when there is one, otherwise the one chosen before. */
export function startingLocale(pathname: string): Locale {
  return localeFromPath(pathname) ?? savedLocale();
}

/**
 * The pages with an address of their own, in each of the languages that have one: the tools, the ready-made lists
 * people search for, and the texts about the site. The build reads the same file.
 */
export type ToolId = keyof typeof PAGE_FILE.tools;
export type ListId = keyof typeof PAGE_FILE.lists;
export type InfoId = keyof typeof PAGE_FILE.info;
export type PageId = ToolId | ListId | InfoId;

const PAGES: Record<PageId, { tr: string; en: string }> = { ...PAGE_FILE.tools, ...PAGE_FILE.lists, ...PAGE_FILE.info };
export const TOOL_IDS = Object.keys(PAGE_FILE.tools) as ToolId[];
export const LIST_IDS = Object.keys(PAGE_FILE.lists) as ListId[];
export const INFO_IDS = Object.keys(PAGE_FILE.info) as InfoId[];
export const PAGE_IDS: readonly PageId[] = [...TOOL_IDS, ...LIST_IDS, ...INFO_IDS];

export const isListPage = (page: PageId): page is ListId => page in PAGE_FILE.lists;
export const isInfoPage = (page: PageId): page is InfoId => page in PAGE_FILE.info;

/** The ready-made lists (templates/data.ts) a list page shows, by id. */
export const listTemplates = (page: ListId): readonly string[] => PAGE_FILE.lists[page].templates;

export const pagePath = (page: PageId, locale: 'tr' | 'en'): string => PAGES[page][locale];

/** The page at this address, with or without the last slash, or null on any other address. */
export function pageAt(pathname: string): PageId | null {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return PAGE_IDS.find((page) => PAGES[page].tr === path || PAGES[page].en === path) ?? null;
}

/** The address of the wheel in a language. The languages without one use the root, which opens in the saved language. */
export const wheelHref = (locale: Locale): string => (PATH_LOCALES.includes(locale) ? `/${locale}/` : '/');

/**
 * The address of a page in a language. The languages without one open the English address and carry the choice in the
 * fragment, so moving between the pages does not change the language.
 */
export const pageHref = (page: PageId, locale: Locale): string =>
  locale === 'tr' || locale === 'en' ? PAGES[page][locale] : `${PAGES[page].en}#lang=${locale}`;

/** The language a page starts in: the one carried by the fragment, else the one of the address. */
export function startingPageLocale(pathname: string, hash: string): Locale {
  const carried = /^#lang=([A-Za-z-]+)$/.exec(hash)?.[1];
  return isLocale(carried) ? carried : startingLocale(pathname);
}

export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage can be blocked: the choice lasts for this visit only.
  }
}

/** The text for a key in a language, with {placeholders} filled in. Missing text falls back to English. */
export function translate(locale: Locale, key: MessageKey, vars: Record<string, string | number> = {}): string {
  const text = MESSAGES[key][locale] || MESSAGES[key][DEFAULT_LOCALE];
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}

/** A number as a percentage in the language's own format, e.g. 16.7 becomes "16.7" in English and "16,7" in German. */
export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
}

/** Sets the page language, and loads the CJK font for Japanese and Chinese (only when they are chosen). */
export function applyLocale(locale: Locale): void {
  document.documentElement.lang = locale;

  const family = CJK_FONTS[locale];
  let link = document.getElementById(CJK_FONT_ID) as HTMLLinkElement | null;
  if (!family) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.id = CJK_FONT_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  link.href = `https://fonts.googleapis.com/css2?family=${family}&display=swap`;
}
