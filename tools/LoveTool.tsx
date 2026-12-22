import React, { useState } from 'react';
import { formatNumber } from '../i18n';
import { shuffled } from '../utils/draw';
import { QUESTIONS, QUESTION_KINDS, type Question, type QuestionKind } from './questions';
import { ChoiceChips, cardClass, primaryButtonClass, type ToolProps } from './shared';

type Kind = QuestionKind | 'all';
const ofKind = (kind: Kind): readonly Question[] => (kind === 'all' ? QUESTIONS : QUESTIONS.filter((one) => one.kind === kind));

/** Questions for two, one at a time. None comes back before all of them were shown. */
const LoveTool: React.FC<ToolProps> = ({ t, locale, aside }: ToolProps) => {
  const [kind, setKind] = useState<Kind>('all');
  const [deck, setDeck] = useState<{ cards: Question[]; at: number } | null>(null);

  const next = () =>
    setDeck((current: { cards: Question[]; at: number } | null) => {
      if (current && current.at + 1 < current.cards.length) return { ...current, at: current.at + 1 };
      const cards = shuffled(ofKind(kind));
      // The last question of one round does not open the next.
      if (current && cards[0] === current.cards[current.at]) cards.push(cards.shift()!);
      return { cards, at: 0 };
    });

  const question: Question | undefined = deck?.cards[deck.at];

  return (
    <>
      <div className={`md:col-span-7 self-start space-y-lg ${cardClass}`}>
        <fieldset>
          <ChoiceChips<Kind>
            name="question-kind"
            label={t('love.kind')}
            options={(['all', ...QUESTION_KINDS] as const).map((option) => ({ value: option, label: t(`love.${option}`) }))}
            value={kind}
            onChange={(chosen) => {
              setKind(chosen);
              setDeck(null);
            }}
          />
        </fieldset>
        <div role="status" data-testid="tool-result" className="flex min-h-[9rem] flex-col items-center justify-center gap-sm rounded-card bg-tint p-lg text-center text-ink-tint">
          {question && (
            <>
              <p key={question.text.en} className="font-display text-headline-md motion-safe:animate-modal-in">{question.text[locale]}</p>
              <p className="text-label-md">
                {t('love.count', { n: formatNumber(deck!.at + 1, locale), total: formatNumber(deck!.cards.length, locale) })}
              </p>
            </>
          )}
        </div>
        <button type="button" onClick={next} className={primaryButtonClass}>{t('love.next')}</button>
      </div>
      <div className="md:col-span-5 mt-xl md:mt-0">{aside}</div>

      <section aria-labelledby="love-list" className="md:col-span-12 mt-xl md:mt-lg">
        <h2 id="love-list" className="font-display text-headline-md mb-sm">{t('love.list')}</h2>
        <div className="grid gap-lg md:grid-cols-2">
          {QUESTION_KINDS.map((group) => (
            <div key={group}>
              <h3 className="font-display text-headline-sm mb-xs">{t(`love.${group}`)}</h3>
              <ol className="list-decimal space-y-xs pl-xl text-body-md text-ink-secondary">
                {ofKind(group).map((one) => <li key={one.text.en}>{one.text[locale]}</li>)}
              </ol>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default LoveTool;
