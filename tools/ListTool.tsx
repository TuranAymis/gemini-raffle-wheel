import React, { useMemo, useState } from 'react';
import { listTemplates, type ListId } from '../i18n';
import { WHEEL_PALETTE, assignSliceColors } from '../components/wheelPalette';
import { optionsFor, templateById } from '../templates/data';
import { shareBase, shareUrl, templateShareUrl } from '../utils/share';
import ToolWheel, { ResultLine } from './ToolWheel';
import { cardClass, linkClass, type ToolProps } from './shared';

/** A ready-made list on its own page: the wheel, and every option to read. */
const ListTool: React.FC<ToolProps & { page: ListId }> = ({ page, t, locale, theme, ad }: ToolProps & { page: ListId }) => {
  const [spinning, setSpinning] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);

  const ids = listTemplates(page);
  const names = useMemo(
    () => listTemplates(page).flatMap((id) => optionsFor(templateById(id)!, locale)),
    [page, locale],
  );
  const slices = useMemo(() => {
    const colors = assignSliceColors(names.map(() => null), WHEEL_PALETTE[theme].slices);
    return names.map((label, index) => ({ label, color: colors[index]! }));
  }, [names, theme]);

  const long = names.length > 12;
  const title = t(`${page}.title`);
  const base = shareBase(window.location);
  // One list opens by its id, which stays short; two together carry their options.
  const wheelLink = ids.length === 1 ? templateShareUrl(base, ids[0]!, title) : (shareUrl(base, names, title) ?? '/');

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
        <ResultLine label={t('list.result')} value={chosen === null ? null : (names[chosen] ?? null)} />
        <section aria-labelledby="list-options" className={cardClass}>
          <h2 id="list-options" className="font-display text-headline-sm">
            {t('list.options')} <span className="text-ink-secondary">({names.length})</span>
          </h2>
          {/* A long list scrolls in its own box, which the keyboard can reach. */}
          <ol
            tabIndex={long ? 0 : undefined}
            aria-labelledby="list-options"
            className={`mt-sm list-decimal space-y-xs rounded-control pl-xl text-body-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${long ? 'max-h-72 overflow-y-auto' : ''}`}
          >
            {names.map((name, index) => <li key={index}>{name}</li>)}
          </ol>
          <a href={wheelLink} className={`mt-sm ${linkClass}`}>{t('cook.edit')} →</a>
        </section>
        {ad}
      </div>
    </>
  );
};

export default ListTool;
