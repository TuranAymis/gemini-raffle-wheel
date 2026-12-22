import type { ListId, Locale, ToolId } from '../i18n';
import type { Guide, GuideText } from './types';

export type { Guide, GuideBlock, GuideText } from './types';
export type GuideId = ToolId | ListId | 'wheel';

const FILES = import.meta.glob<{ default: Guide }>(['./*.ts', '!./index.ts', '!./types.ts', '!./*.test.ts']);

/** The text of one page. Every page loads only its own. */
export const loadGuide = async (id: GuideId): Promise<Guide> => (await FILES[`./${id}.ts`]!()).default;

/** The text in a language, or null in the languages that have none. */
export const guideIn = (guide: Guide | null, locale: Locale): GuideText | null =>
  guide && (locale === 'tr' || locale === 'en') ? guide[locale] : null;
