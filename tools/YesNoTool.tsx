import React, { useMemo, useState } from 'react';
import { WHEEL_PALETTE } from '../components/wheelPalette';
import { MAX_TITLE_LENGTH } from '../utils/share';
import ToolWheel, { ResultLine } from './ToolWheel';
import { cardClass, fieldClass, labelClass, type ToolProps } from './shared';

/** Each answer has this many slices, in turn around the wheel, so all answers have the same chance. */
const ROUNDS = 3;
/** Green, pink and yellow in the wheel's palette. */
const COLOR = { yes: 2, no: 4, maybe: 3 } as const;
type Answer = keyof typeof COLOR;

/** A wheel that answers a question. The question stays on the page. */
const YesNoTool: React.FC<ToolProps> = ({ t, theme, ad }: ToolProps) => {
  const [question, setQuestion] = useState('');
  const [withMaybe, setWithMaybe] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [chosen, setChosen] = useState<Answer | null>(null);

  const answers: readonly Answer[] = useMemo(() => {
    const once = withMaybe ? (['yes', 'no', 'maybe'] as const) : (['yes', 'no'] as const);
    return Array.from({ length: ROUNDS }, () => once).flat();
  }, [withMaybe]);
  const slices = answers.map((answer) => ({ label: t(`yesno.${answer}`), color: WHEEL_PALETTE[theme].slices[COLOR[answer]] }));

  return (
    <>
      <div className="md:col-span-7">
        <ToolWheel
          t={t}
          theme={theme}
          slices={slices}
          spinning={spinning}
          setSpinning={(next) => {
            if (next) setChosen(null);
            setSpinning(next);
          }}
          onResult={(index) => setChosen(answers[index] ?? null)}
        />
      </div>
      <div className="md:col-span-5 mt-lg md:mt-0 space-y-lg">
        <ResultLine label={question.trim() || t('yesno.answer')} value={chosen && t(`yesno.${chosen as Answer}`)} />
        <div className={`space-y-md ${cardClass}`}>
          <div>
            <label htmlFor="yesno-question" className={labelClass}>{t('yesno.question')}</label>
            <input
              id="yesno-question"
              type="text"
              autoComplete="off"
              value={question}
              maxLength={MAX_TITLE_LENGTH * 2}
              onChange={(event) => {
                setQuestion(event.target.value);
                // An answer belongs to the question it was given for.
                setChosen(null);
              }}
              placeholder={t('yesno.placeholder')}
              className={`${fieldClass} min-h-[48px]`}
            />
          </div>
          <label className="flex min-h-[44px] cursor-pointer items-center gap-sm text-body-md">
            <input
              type="checkbox"
              checked={withMaybe}
              disabled={spinning}
              onChange={(event) => {
                setWithMaybe(event.target.checked);
                setChosen(null);
              }}
              className="h-5 w-5 accent-[rgb(var(--color-primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            {t('yesno.addMaybe')}
          </label>
        </div>
        {ad}
      </div>
    </>
  );
};

export default YesNoTool;
