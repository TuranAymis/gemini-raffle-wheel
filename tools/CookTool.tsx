import React, { useMemo, useState } from 'react';
import { WHEEL_PALETTE, assignSliceColors } from '../components/wheelPalette';
import { shareBase, shareUrl } from '../utils/share';
import { DISHES, DISH_KINDS, type DishKind } from './dishes';
import ToolWheel, { ResultLine } from './ToolWheel';
import { cardClass, labelClass, linkClass, type ToolProps } from './shared';

/** A dinner idea from a ready list of dishes, all of them or one kind. */
const CookTool: React.FC<ToolProps> = ({ t, locale, theme, ad }: ToolProps) => {
  const [kind, setKind] = useState<DishKind | 'all'>('all');
  const [spinning, setSpinning] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);

  const dishes = useMemo(() => DISHES.filter((dish) => kind === 'all' || dish.kind === kind), [kind]);
  const slices = useMemo(() => {
    const colors = assignSliceColors(dishes.map(() => null), WHEEL_PALETTE[theme].slices);
    return dishes.map((dish, index) => ({ label: dish.name[locale], color: colors[index]! }));
  }, [dishes, locale, theme]);

  const names = dishes.map((dish) => dish.name[locale]);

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
          onResult={setChosen}
        />
      </div>
      <div className="md:col-span-5 mt-lg md:mt-0 space-y-lg">
        <ResultLine label={t('cook.result')} value={chosen === null ? null : (names[chosen] ?? null)} />
        <fieldset disabled={spinning} className={cardClass}>
          <legend className="sr-only">{t('cook.kind')}</legend>
          <p aria-hidden="true" className={labelClass}>{t('cook.kind')}</p>
          <div className="flex flex-wrap gap-xs">
            {(['all', ...DISH_KINDS] as const).map((option) => (
              <label key={option} className="relative">
                <input
                  type="radio"
                  name="dish-kind"
                  value={option}
                  checked={kind === option}
                  onChange={() => {
                    setKind(option);
                    setChosen(null);
                  }}
                  className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
                <span className="flex min-h-[44px] items-center rounded-control border border-line-control bg-surface px-md text-label-md peer-checked:border-primary peer-checked:bg-primary peer-checked:text-ink-on-primary peer-disabled:opacity-60 peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface">
                  {t(`cook.${option}`)}
                </span>
              </label>
            ))}
          </div>
          <a href={shareUrl(shareBase(window.location), names, t('cook.title')) ?? '/'} className={`mt-sm ${linkClass}`}>
            {t('cook.edit')} →
          </a>
        </fieldset>
        {ad}
      </div>
    </>
  );
};

export default CookTool;
