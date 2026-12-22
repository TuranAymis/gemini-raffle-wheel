import { describe, expect, it } from 'vitest';
import { LOCALES } from '../i18n';
import { MAX_OPTION_LENGTH, MAX_OPTIONS } from '../utils/options';
import { shareUrl } from '../utils/share';
import { DISHES, DISH_KINDS } from './dishes';

describe('the dishes', () => {
  it('give every kind the same number of dishes, so no kind comes up more often', () => {
    const counts = DISH_KINDS.map((kind) => DISHES.filter((dish) => dish.kind === kind).length);
    expect(new Set(counts)).toEqual(new Set([6]));
  });

  it('have different names that fit the wheel, and a list that opens there, in every language', () => {
    for (const locale of LOCALES) {
      const names = DISHES.map((dish) => dish.name[locale]);
      expect(new Set(names).size).toBe(names.length);
      for (const name of names) expect(name.length).toBeLessThanOrEqual(MAX_OPTION_LENGTH);
      expect(names.length).toBeLessThanOrEqual(MAX_OPTIONS);
      expect(shareUrl('https://kurala.fun/', names, 'x')).not.toBeNull();
    }
  });
});
