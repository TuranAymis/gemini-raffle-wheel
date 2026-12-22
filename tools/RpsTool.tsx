import React, { useState } from 'react';
import { formatNumber } from '../i18n';
import { randomBelow } from '../utils/draw';
import { MOVES, judge, type Move, type Round } from '../utils/rps';
import { cardClass, labelClass, quietButtonClass, type ToolProps } from './shared';

/** A stone, a sheet of paper and a pair of scissors, drawn in one style so they look the same on every device. */
const SHAPES: Record<Move, React.ReactNode> = {
  rock: <path d="M14 42c-4-8 0-19 8-24 9-6 22-5 28 2 6 8 6 20-1 26-8 6-30 6-35-4zM24 24l8-3M20 34l3 6" />,
  paper: <path d="M18 8h20l10 10v38H18zM38 8v10h10M25 28h16M25 36h16M25 44h10" />,
  scissors: <path d="M44 8 26 41M20 8l18 33M26 48a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM52 48a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />,
};

const Shape: React.FC<{ move: Move; className: string }> = ({ move, className }: { move: Move; className: string }) => (
  <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {SHAPES[move]}
  </svg>
);

const NO_SCORE: Record<Round, number> = { win: 0, lose: 0, draw: 0 };

/** Rock, paper, scissors against the computer. */
const RpsTool: React.FC<ToolProps> = ({ t, locale, aside }: ToolProps) => {
  const [round, setRound] = useState<{ mine: Move; other: Move; result: Round; id: number } | null>(null);
  const [score, setScore] = useState(NO_SCORE);

  const play = (mine: Move) => {
    // The computer's move does not depend on the visitor's.
    const other = MOVES[randomBelow(MOVES.length)]!;
    const result = judge(mine, other);
    setRound((last: { id: number } | null) => ({ mine, other, result, id: (last?.id ?? 0) + 1 }));
    setScore((current: Record<Round, number>) => ({ ...current, [result]: current[result] + 1 }));
  };

  const count = (result: Round) => formatNumber(score[result], locale);

  return (
    <>
      <div className={`md:col-span-7 self-start space-y-lg ${cardClass}`}>
        <div role="group" aria-labelledby="rps-choose">
          <p id="rps-choose" className={labelClass}>{t('rps.choose')}</p>
          <div className="grid grid-cols-3 gap-sm">
            {MOVES.map((move) => (
              <button
                key={move}
                type="button"
                onClick={() => play(move)}
                className="flex min-h-[7rem] flex-col items-center justify-center gap-xs rounded-card border border-line-control bg-surface p-sm text-label-lg text-ink hover:bg-primary/10 motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-out motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <Shape move={move} className="h-14 w-14 text-primary-hover" />
                {t(`rps.${move}`)}
              </button>
            ))}
          </div>
        </div>
        <div role="status" data-testid="tool-result" className="min-h-[11rem] rounded-card bg-tint p-md text-center text-ink-tint">
          {round && (
            <div key={round.id} className="space-y-sm motion-safe:animate-modal-in">
              <div className="grid grid-cols-2 gap-md">
                {([['you', round.mine], ['computer', round.other]] as const).map(([side, move]: readonly ['you' | 'computer', Move]) => (
                  <div key={side} className="flex flex-col items-center gap-xs">
                    <p className="text-label-md">{t(`rps.${side}`)}</p>
                    <Shape move={move} className="h-16 w-16" />
                    <p className="text-label-lg">{t(`rps.${move}`)}</p>
                  </div>
                ))}
              </div>
              <p data-testid="rps-outcome" className="font-display text-headline-md">{t(`rps.${round.result as Round}`)}</p>
            </div>
          )}
        </div>
        <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-sm">
          <p data-testid="rps-score" className="text-body-md text-ink-secondary">
            {t('rps.score', { w: count('win'), l: count('lose'), d: count('draw') })}
          </p>
          {round && (
            <button
              type="button"
              onClick={() => {
                setScore(NO_SCORE);
                setRound(null);
              }}
              className={quietButtonClass}
            >
              {t('rps.reset')}
            </button>
          )}
        </div>
      </div>
      <div className="md:col-span-5 mt-xl md:mt-0">{aside}</div>
    </>
  );
};

export default RpsTool;
