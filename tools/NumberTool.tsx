import React, { useState } from 'react';
import { formatNumber } from '../i18n';
import { MAX_COUNT, MAX_NUMBER, pickNumbers } from '../utils/numbers';
import { NumberField, cardClass, primaryButtonClass, quietButtonClass, type ToolProps } from './shared';

/** Random whole numbers from a range the visitor chooses. */
const NumberTool: React.FC<ToolProps> = ({ t, locale, notify, aside }: ToolProps) => {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [unique, setUnique] = useState(true);
  const [picked, setPicked] = useState<{ values: number[]; id: number } | null>(null);

  const pick = () => {
    if (min > max) {
      notify({ text: t('number.badRange'), tone: 'error' });
      return;
    }
    if (unique && count > max - min + 1) {
      notify({ text: t('number.tooFew', { n: formatNumber(max - min + 1, locale) }), tone: 'error' });
      return;
    }
    notify(null);
    setPicked((last) => ({ values: pickNumbers(min, max, count, unique), id: (last?.id ?? 0) + 1 }));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(picked!.values.join(', '));
      notify({ text: t('result.copied'), tone: 'ok' });
    } catch {
      notify({ text: t('number.copyFailed'), tone: 'error' });
    }
  };

  return (
    <>
      <form
        className={`md:col-span-7 self-start space-y-lg ${cardClass}`}
        onSubmit={(event) => {
          event.preventDefault();
          pick();
        }}
        // The page has its own messages for a range that does not work, in the visitor's language.
        noValidate
      >
        <div className="grid grid-cols-2 gap-md">
          <NumberField id="number-min" label={t('number.min')} value={min} min={-MAX_NUMBER} max={MAX_NUMBER} onChange={setMin} />
          <NumberField id="number-max" label={t('number.max')} value={max} min={-MAX_NUMBER} max={MAX_NUMBER} onChange={setMax} />
        </div>
        <NumberField id="number-count" label={t('number.count')} value={count} min={1} max={MAX_COUNT} onChange={setCount} />
        {count > 1 && (
          <label className="flex min-h-[44px] cursor-pointer items-center gap-sm text-body-md">
            <input
              type="checkbox"
              checked={unique}
              onChange={(event) => setUnique(event.target.checked)}
              className="h-5 w-5 accent-[rgb(var(--color-primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            {t('number.unique')}
          </label>
        )}
        <div role="status" data-testid="tool-result" className="flex min-h-[6rem] items-center justify-center">
          {picked && (
            <p
              key={picked.id}
              className={`flex flex-wrap justify-center gap-x-md gap-y-xs text-center font-display font-extrabold tabular-nums motion-safe:animate-modal-in ${
                picked.values.length === 1 ? 'break-all text-[3.5rem] leading-none md:text-[5rem]' : 'text-headline-lg'
              }`}
            >
              {/* The spaces keep the numbers apart for a screen reader and when the text is selected. */}
              {picked.values.map((value, index) => (
                <React.Fragment key={index}>
                  <span>{formatNumber(value, locale)}</span>{' '}
                </React.Fragment>
              ))}
            </p>
          )}
        </div>
        <button type="submit" className={primaryButtonClass}>{t('number.pick')}</button>
        {picked && <button type="button" onClick={() => void copy()} className={quietButtonClass}>{t('number.copy')}</button>}
      </form>
      <div className="md:col-span-5 mt-xl md:mt-0">{aside}</div>
    </>
  );
};

export default NumberTool;
