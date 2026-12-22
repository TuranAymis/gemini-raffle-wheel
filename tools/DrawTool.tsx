import React, { useEffect, useMemo, useRef, useState } from 'react';
import { formatNumber } from '../i18n';
import { cleanTitle, MAX_TITLE_LENGTH } from '../utils/share';
import { IMPORT_ACCEPT, UnsupportedFileError, namesFromFile } from '../utils/importFile';
import { loadSavedWheels } from '../utils/savedWheels';
import { MAX_ENTRIES, MAX_PLACES, drawPlaces, loadDraw, parseEntries, prepareEntries, saveDraw, type DrawResult, type DrawState } from '../utils/draw';
import { prefersReducedMotion } from '../utils/motion';
import DrawResultCard from '../components/DrawResultCard';
import { NumberField, cardClass, fieldClass, labelClass, primaryButtonClass, quietButtonClass, type ToolProps } from './shared';

/** The name draw: a list of names in, winners and reserves out. Everything happens and stays in this browser. */
const DrawTool: React.FC<ToolProps> = ({ t, locale, notify, ad, address }: ToolProps) => {
  const [draw, setDraw] = useState<DrawState>(loadDraw);
  const change = (part: Partial<DrawState>) => setDraw((current) => ({ ...current, ...part }));
  const [savedWheels] = useState(loadSavedWheels);

  const namesRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  // Typing in a long list would otherwise save it on every key.
  useEffect(() => {
    const timer = window.setTimeout(() => saveDraw(draw), 250);
    return () => window.clearTimeout(timer);
  }, [draw]);

  const { entries, overflow } = useMemo(() => {
    const list = parseEntries(draw.text);
    return { entries: prepareEntries(list.names, draw.removeRepeats), overflow: list.overflow };
  }, [draw.text, draw.removeRepeats]);

  const count = (n: number) => formatNumber(n, locale);
  const places = draw.winners + draw.reserves;

  const showNotice = (text: string, tone: 'ok' | 'error' = 'ok', restore?: Partial<DrawState>) =>
    notify({ text, tone, restore: restore && (() => change(restore)) });

  const importFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const names = await namesFromFile(file);
      if (names.length === 0) {
        showNotice(t('draw.importEmpty'), 'error');
        return;
      }
      setDraw((current) => ({ ...current, text: [current.text.trimEnd(), ...names].filter((line) => line !== '').join('\n') }));
      showNotice(t('draw.imported', { n: count(names.length) }));
    } catch (error) {
      showNotice(t(error instanceof UnsupportedFileError ? 'import.unsupported' : 'import.error'), 'error');
    }
  };

  const takeSavedWheel = (id: string) => {
    const wheel = savedWheels.find((saved) => saved.id === id);
    if (!wheel) return;
    const before = { text: draw.text, title: draw.title };
    change({ text: wheel.options.join('\n'), title: wheel.title });
    showNotice(t('draw.loaded', { name: wheel.title }), 'ok', before.text.trim() ? before : undefined);
  };

  const clearList = () => {
    showNotice(t('toast.cleared'), 'ok', { text: draw.text });
    change({ text: '' });
  };

  const runDraw = () => {
    if (entries.names.length === 0 || entries.distinct < places) {
      showNotice(entries.names.length === 0 ? t('draw.needNames') : t('draw.notEnough', { n: places }), 'error');
      namesRef.current?.focus();
      return;
    }
    const title = cleanTitle(draw.title);
    const result: DrawResult = { ...drawPlaces(entries, draw.winners, draw.reserves), title, people: entries.distinct, at: Date.now() };
    const before = draw.result;
    const next = { ...draw, title, result };
    setDraw(next);
    saveDraw(next);
    if (before) showNotice(t('draw.redrawn'), 'ok', { result: before });
    else notify(null);
    // On phones the result is under the form.
    window.requestAnimationFrame(() => {
      resultRef.current?.focus({ preventScroll: true });
      resultRef.current?.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  };

  return (
    <>
      <form
        className={`md:col-span-7 self-start space-y-lg ${cardClass}`}
        onSubmit={(event) => {
          event.preventDefault();
          runDraw();
        }}
      >
        <div>
          <label htmlFor="draw-name" className={labelClass}>{t('draw.name')}</label>
          <input
            id="draw-name"
            type="text"
            value={draw.title}
            maxLength={MAX_TITLE_LENGTH}
            onChange={(event) => change({ title: event.target.value })}
            placeholder={t('draw.namePlaceholder')}
            className={`${fieldClass} min-h-[48px]`}
          />
        </div>

        <div className="space-y-sm">
          <div>
            <label htmlFor="draw-names" className={labelClass}>{t('draw.names')}</label>
            <textarea
              id="draw-names"
              ref={namesRef}
              rows={9}
              value={draw.text}
              onChange={(event) => change({ text: event.target.value })}
              aria-describedby="draw-names-hint draw-count"
              autoCapitalize="words"
              spellCheck={false}
              className={`${fieldClass} py-sm`}
            />
            <p id="draw-names-hint" className="text-label-sm text-ink-secondary">{t('draw.namesHint')}</p>
          </div>
          <div className="flex flex-wrap gap-sm">
            <input
              id="draw-import"
              type="file"
              accept={IMPORT_ACCEPT}
              onChange={(event) => {
                void importFile(event.target.files?.[0]);
                event.target.value = '';
              }}
              className="peer sr-only"
            />
            <label
              htmlFor="draw-import"
              className={`${quietButtonClass} inline-flex cursor-pointer items-center peer-focus-visible:ring-2 peer-focus-visible:ring-focus`}
            >
              {t('draw.import')}
            </label>
            {savedWheels.length > 0 && (
              <select
                aria-label={t('draw.loadSaved')}
                value=""
                onChange={(event) => takeSavedWheel(event.target.value)}
                className={`${quietButtonClass} max-w-full`}
              >
                <option value="" disabled>{t('draw.loadSaved')}</option>
                {savedWheels.map((wheel) => (
                  <option key={wheel.id} value={wheel.id}>{wheel.title}</option>
                ))}
              </select>
            )}
            {draw.text !== '' && (
              <button
                type="button"
                onClick={clearList}
                className="min-h-[44px] rounded-control px-md text-label-md text-error hover:bg-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {t('action.clear')}
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="flex min-h-[44px] cursor-pointer items-center gap-sm text-label-md text-ink">
            <input
              type="checkbox"
              checked={draw.removeRepeats}
              onChange={(event) => change({ removeRepeats: event.target.checked })}
              aria-describedby="draw-repeats-hint"
              className="h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            {t('draw.removeRepeats')}
          </label>
          <p id="draw-repeats-hint" className="text-label-sm text-ink-secondary">{t('draw.removeRepeatsHint')}</p>
        </div>

        <div id="draw-count" role="status" className="rounded-control bg-surface-muted px-md py-sm text-body-sm text-ink">
          <p className="font-semibold">{t('draw.count', { n: count(entries.distinct) })}</p>
          {entries.repeats > 0 && (
            <p className="text-ink-secondary">{t(draw.removeRepeats ? 'draw.repeatsRemoved' : 'draw.repeatsKept', { n: count(entries.repeats) })}</p>
          )}
          {overflow > 0 && <p className="text-warning">{t('import.overflow', { n: count(overflow), max: count(MAX_ENTRIES) })}</p>}
        </div>

        <div className="grid grid-cols-2 gap-md">
          <NumberField id="draw-winners" label={t('draw.winners')} value={draw.winners} min={1} max={MAX_PLACES} onChange={(winners) => change({ winners })} />
          <NumberField id="draw-reserves" label={t('draw.reserves')} value={draw.reserves} min={0} max={MAX_PLACES} onChange={(reserves) => change({ reserves })} />
        </div>

        <button
          type="submit"
          className={primaryButtonClass}
        >
          {t(draw.result ? 'draw.again' : 'draw.button')}
        </button>
      </form>

      <div className="md:col-span-5 mt-lg md:mt-0 space-y-lg">
        <DrawResultCard
          t={t}
          locale={locale}
          result={draw.result}
          headingRef={resultRef}
          address={address}
          onNotice={showNotice}
        />
        {ad}
      </div>
    </>
  );
};

export default DrawTool;
