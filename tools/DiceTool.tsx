import React, { useState } from 'react';
import { formatNumber } from '../i18n';
import { pickNumbers } from '../utils/numbers';
import { cardClass, labelClass, primaryButtonClass, type ToolProps } from './shared';

const COUNTS = [1, 2, 3, 4, 5, 6] as const;

/** Where the dots of each side are, on a 3 by 3 grid counted from the top left. */
const DOTS: Record<number, readonly number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

const Die: React.FC<{ value: number }> = ({ value }) => (
  <svg role="img" aria-label={String(value)} viewBox="0 0 90 90" className="h-20 w-20 md:h-24 md:w-24">
    <rect x="2" y="2" width="86" height="86" rx="16" className="fill-surface stroke-line-control" strokeWidth="3" />
    {DOTS[value]!.map((spot) => (
      <circle key={spot} cx={22 + (spot % 3) * 23} cy={22 + Math.floor(spot / 3) * 23} r="8" className="fill-primary" />
    ))}
  </svg>
);

/** One to six dice, thrown together. */
const DiceTool: React.FC<ToolProps> = ({ t, locale, aside }: ToolProps) => {
  const [count, setCount] = useState(2);
  const [roll, setRoll] = useState<{ values: number[]; id: number } | null>(null);

  return (
    <>
      <div className={`md:col-span-7 self-start space-y-lg ${cardClass}`}>
        <fieldset>
          <legend className={labelClass}>{t('dice.count')}</legend>
          <div className="grid grid-cols-6 gap-xs">
            {COUNTS.map((n) => (
              <label key={n} className="relative">
                <input
                  type="radio"
                  name="dice-count"
                  value={n}
                  checked={count === n}
                  onChange={() => {
                    setCount(n);
                    setRoll(null);
                  }}
                  className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
                <span className="flex min-h-[48px] items-center justify-center rounded-control border border-line-control bg-surface text-label-lg peer-checked:border-primary peer-checked:bg-primary peer-checked:text-ink-on-primary peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface">
                  {n}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div role="status" data-testid="tool-result" className="flex min-h-[8.5rem] flex-col items-center justify-center gap-md">
          {roll && (
            <>
              <div key={roll.id} className="flex flex-wrap justify-center gap-md motion-safe:animate-modal-in">
                {roll.values.map((value, index) => <Die key={index} value={value} />)}
              </div>
              {roll.values.length > 1 && (
                <p className="font-display text-headline-md">
                  {t('dice.total', { n: formatNumber(roll.values.reduce((sum, value) => sum + value, 0), locale) })}
                </p>
              )}
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => setRoll((last) => ({ values: pickNumbers(1, 6, count, false), id: (last?.id ?? 0) + 1 }))}
          className={primaryButtonClass}
        >
          {t('dice.roll')}
        </button>
      </div>
      <div className="md:col-span-5 mt-xl md:mt-0">{aside}</div>
    </>
  );
};

export default DiceTool;
