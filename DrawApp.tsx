import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DRAW_PATHS, applyLocale, drawHref, formatNumber, saveLocale, startingDrawLocale, translate, wheelHref, type Locale } from './i18n';
import type { MessageKey } from './i18n/messages';
import { applyTheme, initialTheme, saveTheme, type Theme } from './theme/tokens';
import { cleanTitle, MAX_TITLE_LENGTH } from './utils/share';
import { IMPORT_ACCEPT, UnsupportedFileError, namesFromFile } from './utils/importFile';
import { loadSavedWheels } from './utils/savedWheels';
import { MAX_ENTRIES, MAX_PLACES, clampPlaces, drawPlaces, loadDraw, parseEntries, prepareEntries, saveDraw, type DrawResult, type DrawState } from './utils/draw';
import { prefersReducedMotion } from './utils/motion';
import TopBar, { navClass } from './components/TopBar';
import DrawResultCard from './components/DrawResultCard';
import AdSlot from './components/AdSlot';
import ConsentBanner from './components/ConsentBanner';
import SiteLinks from './components/SiteLinks';
import Toast from './components/Toast';
import { ADSENSE_ENABLED } from './ads/config';
import { readConsent, writeConsent, type Consent } from './ads/consent';

type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

const fieldClass =
  'w-full rounded-control border border-line-control bg-surface px-md text-body-md text-ink placeholder:text-ink-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';
const labelClass = 'mb-xs block text-label-md text-ink';
const quietButtonClass =
  'min-h-[44px] rounded-control border border-line-control bg-surface px-md text-label-md text-ink hover:bg-primary/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';

const QUESTIONS = [
  ['draw.q1', 'draw.a1'],
  ['draw.q2', 'draw.a2'],
  ['draw.q3', 'draw.a3'],
  ['draw.q4', 'draw.a4'],
] as const satisfies readonly (readonly [MessageKey, MessageKey])[];

/** A number of places. The field may be empty while typing; leaving it puts a number within the limits back. */
const PlacesField: React.FC<{ id: string; label: string; value: number; min: number; onChange: (value: number) => void }> = ({ id, label, value, min, onChange }) => {
  const [typed, setTyped] = useState<string | null>(null);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={MAX_PLACES}
        value={typed ?? value}
        onChange={(event) => {
          setTyped(event.target.value);
          if (event.target.value !== '') onChange(clampPlaces(Number(event.target.value), min));
        }}
        onBlur={() => setTyped(null)}
        className={`${fieldClass} min-h-[48px]`}
      />
    </div>
  );
};

/** The name draw: a list of names in, winners and reserves out. Everything happens and stays in this browser. */
const DrawApp: React.FC = () => {
  const [locale, setLocale] = useState<Locale>(() => startingDrawLocale(window.location.pathname, window.location.hash));
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const t: Translate = (key, vars) => translate(locale, key, vars);

  const [draw, setDraw] = useState<DrawState>(loadDraw);
  const change = (part: Partial<DrawState>) => setDraw((current) => ({ ...current, ...part }));
  const [savedWheels] = useState(loadSavedWheels);
  const [notice, setNotice] = useState<{ text: string; tone: 'ok' | 'error'; restore?: () => void } | null>(null);

  const [consent, setConsent] = useState<Consent | null>(readConsent);
  const answerConsent = (answer: Consent) => {
    writeConsent(answer);
    setConsent(answer);
  };

  const namesRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    applyLocale(locale);
    saveLocale(locale);
  }, [locale]);

  /** The address follows the language, so reloading the page keeps it. */
  const changeLocale = (next: Locale) => {
    setLocale(next);
    window.history.replaceState(null, '', drawHref(next));
    document.title = `${translate(next, 'draw.title')} | ${translate(next, 'app.name')}`;
  };

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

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
    setNotice({
      text,
      tone,
      restore: restore && (() => {
        change(restore);
        setNotice(null);
      }),
    });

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
    else setNotice(null);
    // On phones the result is under the form.
    window.requestAnimationFrame(() => {
      resultRef.current?.focus({ preventScroll: true });
      resultRef.current?.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        t={t}
        locale={locale}
        onLocale={changeLocale}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      >
        <a href={wheelHref(locale)} className={navClass}>{t('nav.wheel')}</a>
        <a href={drawHref(locale)} aria-current="page" className={navClass}>{t('draw.nav')}</a>
      </TopBar>

      <main className="mx-auto w-full max-w-6xl flex-1 px-md py-lg md:px-lg md:py-xl md:grid md:grid-cols-12 md:gap-lg">
        <div className="md:col-span-12 mb-lg md:mb-0">
          <h1 className="font-display text-headline-lg">{t('draw.title')}</h1>
          <p className="mt-xs max-w-3xl text-body-lg text-ink-secondary">{t('draw.intro')}</p>
          <a
            href={wheelHref(locale)}
            className="inline-flex min-h-[44px] items-center rounded-control text-label-md text-primary-hover underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {t('draw.toWheel')} →
          </a>
        </div>

        <form
          className="md:col-span-7 self-start rounded-card border border-line-subtle bg-surface p-md md:p-lg md:shadow-1 space-y-lg"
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
            <PlacesField id="draw-winners" label={t('draw.winners')} value={draw.winners} min={1} onChange={(winners) => change({ winners })} />
            <PlacesField id="draw-reserves" label={t('draw.reserves')} value={draw.reserves} min={0} onChange={(reserves) => change({ reserves })} />
          </div>

          <button
            type="submit"
            className="min-h-[48px] w-full rounded-control bg-primary px-lg font-semibold text-ink-on-primary hover:bg-primary-hover motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-out motion-safe:active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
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
            address={`${window.location.host}${DRAW_PATHS[locale === 'tr' ? 'tr' : 'en']}`}
            onNotice={showNotice}
          />
          <AdSlot key={`side-${consent}`} placement="sidebar" t={t} consent={consent} />
        </div>

        <section aria-labelledby="draw-how" className="md:col-span-5 mt-xl md:mt-lg">
          <h2 id="draw-how" className="font-display text-headline-md mb-sm">{t('draw.howTitle')}</h2>
          <ol className="list-decimal space-y-sm pl-lg text-body-md text-ink-secondary">
            <li>{t('draw.how1')}</li>
            <li>{t('draw.how2')}</li>
            <li>{t('draw.how3')}</li>
          </ol>
        </section>

        <section aria-labelledby="draw-faq" className="md:col-span-7 mt-xl md:mt-lg">
          <h2 id="draw-faq" className="font-display text-headline-md mb-sm">{t('draw.faqTitle')}</h2>
          <div className="space-y-md">
            {QUESTIONS.map(([question, answer]) => (
              <div key={question}>
                <h3 className="font-semibold text-body-md">{t(question)}</h3>
                <p className="text-body-md text-ink-secondary">{t(answer)}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="md:col-span-12 mt-xl md:mt-lg">
          <AdSlot key={`foot-${consent}`} placement="footer" t={t} consent={consent} />
        </div>

        <section aria-labelledby="privacy-heading" className="md:col-span-12 mt-xl md:mt-lg rounded-card bg-surface-muted p-lg">
          <h2 id="privacy-heading" className="font-display text-headline-sm mb-xs">{t('privacy.badge')}</h2>
          <p className="text-body-sm text-ink-secondary">{t('privacy.card')}</p>
        </section>

        <SiteLinks />
      </main>

      {ADSENSE_ENABLED && consent === null && <ConsentBanner t={t} onAnswer={answerConsent} />}

      {notice && (
        <Toast
          message={notice}
          text={notice.text}
          tone={notice.tone}
          closeLabel={t('common.closeButton')}
          onClose={() => setNotice(null)}
          action={notice.restore && { label: t('common.undo'), run: notice.restore }}
        />
      )}
    </div>
  );
};

export default DrawApp;
