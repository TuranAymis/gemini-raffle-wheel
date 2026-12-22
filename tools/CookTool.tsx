import React, { useMemo, useState } from 'react';
import { WHEEL_PALETTE, assignSliceColors } from '../components/wheelPalette';
import { shareBase, shareUrl } from '../utils/share';
import { DISHES, DISH_KINDS, type DishKind } from './dishes';
import ToolWheel, { ResultLine } from './ToolWheel';
import { ChoiceChips, cardClass, linkClass, type ToolProps } from './shared';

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
          <ChoiceChips<DishKind | 'all'>
            name="dish-kind"
            label={t('cook.kind')}
            options={(['all', ...DISH_KINDS] as const).map((option) => ({ value: option, label: t(`cook.${option}`) }))}
            value={kind}
            onChange={(next) => {
              setKind(next);
              setChosen(null);
            }}
          />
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
