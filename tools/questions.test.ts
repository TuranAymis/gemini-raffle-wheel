import { describe, expect, it } from 'vitest';
import { LOCALES } from '../i18n';
import { MESSAGES } from '../i18n/messages';
import { QUESTIONS, QUESTION_KINDS } from './questions';

describe('the questions for couples', () => {
  it('are different in every language, and every topic has the same number', () => {
    for (const locale of LOCALES) {
      const texts = QUESTIONS.map((question) => question.text[locale].trim());
      expect(texts.every(Boolean)).toBe(true);
      expect(new Set(texts).size, locale).toBe(QUESTIONS.length);
    }
    for (const kind of QUESTION_KINDS) expect(QUESTIONS.filter((question) => question.kind === kind)).toHaveLength(12);
  });

  it('are as many as the page says', () => {
    for (const locale of LOCALES) expect(MESSAGES['love.intro'][locale]).toContain(String(QUESTIONS.length));
  });
});
