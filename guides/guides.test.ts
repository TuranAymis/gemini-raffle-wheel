import { describe, expect, it } from 'vitest';
import { LIST_IDS, TOOL_IDS } from '../i18n';
import { loadGuide, type GuideBlock, type GuideId, type GuideText } from './index';

const IDS: GuideId[] = ['wheel', ...TOOL_IDS, ...LIST_IDS];
const guides = await Promise.all(IDS.map(async (id) => ({ id, guide: await loadGuide(id) })));

const texts = (block: GuideBlock): string[] => (typeof block === 'string' ? [block] : 'steps' in block ? block.steps : block.list);
const all = ({ sections, faq }: GuideText): string[] => [
  ...sections.flatMap(({ title, body }) => [title, ...body.flatMap(texts)]),
  ...faq.flatMap(({ q, a }) => [q, a]),
];
const shape = ({ sections, faq }: GuideText) => [
  sections.map(({ body }) => body.map((block) => (typeof block === 'string' ? 'text' : `${Object.keys(block)[0]} ${texts(block).length}`))),
  faq.length,
];

describe('the texts of the pages', () => {
  it('have the same parts in Turkish and English', () => {
    for (const { id, guide } of guides) expect(shape(guide.en), id).toEqual(shape(guide.tr));
  });

  it('are long enough to be of use, with questions of their own', () => {
    for (const { id, guide } of guides) {
      for (const locale of ['tr', 'en'] as const) {
        expect(all(guide[locale]).join(' ').split(/\s+/).length, `${id} ${locale}`).toBeGreaterThan(180);
        expect(guide[locale].faq.length, id).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('are not copies of each other: no heading, sentence, question or answer is on two pages', () => {
    for (const locale of ['tr', 'en'] as const) {
      const found = guides.flatMap(({ guide }) => all(guide[locale]));
      expect(found.filter((text, i) => found.indexOf(text) !== i)).toEqual([]);
    }
  });

  it('close every bold part', () => {
    for (const { id, guide } of guides) {
      for (const text of [...all(guide.tr), ...all(guide.en)]) expect(text.split('**').length % 2, `${id}: ${text}`).toBe(1);
    }
  });
});
