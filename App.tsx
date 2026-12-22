
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Participant, WheelSegment, SegmentType } from './types';
import Wheel, { type WheelHandle } from './components/Wheel';
import confetti from 'canvas-confetti';
import { EXAMPLE_OPTIONS, MAX_OPTIONS, addOptions } from './utils/options';
import { UnsupportedFileError, namesFromFile } from './utils/importFile';
import {
  MAX_TITLE_LENGTH,
  cleanTitle,
  optionsFromHash,
  shareBase,
  shareUrl,
  templateIdFromHash,
  templateShareUrl,
  titleFromHash,
} from './utils/share';
import { loadOptions, loadTitle, saveOptions, saveTitle } from './utils/storage';
import { shareOrCopy } from './utils/nativeShare';
import { loadSavedWheels, removeWheel, saveWheel, storeSavedWheels, type SavedWheel } from './utils/savedWheels';
import { addToHistory, loadHistory, saveHistory, type HistoryEntry } from './utils/history';
import { WHEEL_PALETTE, assignSliceColors } from './components/wheelPalette';
import { applyLocale, formatNumber, isLocale, pageHref, saveLocale, startingLocale, translate, type Locale } from './i18n';
import { MESSAGES, type MessageKey } from './i18n/messages';
import { applyTheme, initialTheme, saveTheme, type Theme } from './theme/tokens';
import { CONFETTI_MS, prefersReducedMotion } from './utils/motion';
import TemplatesDialog, { type ApplyMode } from './components/TemplatesDialog';
import { optionsFor, templateById, templateMatching, type Template } from './templates/data';
import TopBar, { navClass } from './components/TopBar';
import OptionsPanel, { type ImportStatus } from './components/OptionsPanel';
import ResultDialog from './components/ResultDialog';
import HistoryDialog from './components/HistoryDialog';
import ConfirmDialog from './components/ConfirmDialog';
import BottomNav from './components/BottomNav';
import AdSlot from './components/AdSlot';
import { AD_GAP } from './ads/distance';
import { Faq, GuideSections } from './components/PageGuide';
import { guideIn, loadGuide, type Guide } from './guides';
import ConsentBanner from './components/ConsentBanner';
import SiteLinks from './components/SiteLinks';
import ToolLinks from './components/ToolLinks';
import Toast from './components/Toast';
import { applyUndo, type Undo } from './utils/undo';
import { ADSENSE_ENABLED } from './ads/config';
import { readConsent, writeConsent, type Consent } from './ads/consent';

type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

const TIP_KEY = 'kurala-tip-done';

let idCounter = 0;
const newId = () => `${Date.now().toString(36)}-${(idCounter++).toString(36)}`;

const scrollBehavior = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth');

const toParticipants = (names: readonly string[]): Participant[] =>
  names.map((name) => ({ id: newId(), name }));

/** The names a shared link carries: its own list, or a ready-made list by id in this language. Null without one. */
const linkedNames = (locale: Locale): string[] | null => {
  const listed = optionsFromHash(window.location.hash);
  if (listed) return listed;
  const template = templateById(templateIdFromHash(window.location.hash));
  return template ? optionsFor(template, locale) : null;
};

/**
 * The title the wheel starts with: a shared link's own title, else its ready-made list's name; without a link,
 * the title saved in this browser.
 */
const startingTitle = (locale: Locale): string => {
  const hash = window.location.hash;
  if (optionsFromHash(hash) || templateIdFromHash(hash)) {
    return titleFromHash(hash) ?? templateById(templateIdFromHash(hash))?.title[locale] ?? '';
  }
  return loadTitle() ?? '';
};

/** Where the list starts: the names in a shared link, else the list saved in this browser, else the examples. */
const startingNames = (locale: Locale): string[] => linkedNames(locale) ?? loadOptions() ?? EXAMPLE_OPTIONS;

const tipAlreadySeen = (): boolean => {
  try {
    return localStorage.getItem(TIP_KEY) === '1';
  } catch {
    return false;
  }
};

type Confirm = 'clear' | 'examples' | 'historyClear';

const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>(() => startingLocale(window.location.pathname));
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const t: Translate = (key, vars) => translate(locale, key, vars);

  const [participants, setParticipants] = useState<Participant[]>(() =>
    toParticipants(addOptions([], startingNames(locale)).list)
  );
  const [title, setTitle] = useState(() => startingTitle(locale));
  const [newName, setNewName] = useState('');
  const [notice, setNotice] = useState<{
    text: string;
    tone: 'ok' | 'error';
    undo?: Undo;
    /** Another way back than undoing a list change, e.g. putting back a deleted saved wheel. */
    restore?: () => void;
  } | null>(null);
  const [savedWheels, setSavedWheels] = useState<SavedWheel[]>(loadSavedWheels);
  // The panel's own line about the last import (design 7.2): "Reading file…", then what happened.
  const [importStatus, setImportStatus] = useState<ImportStatus | null>(null);
  const [result, setResult] = useState<WheelSegment | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showTip, setShowTip] = useState(() => !tipAlreadySeen() && participants.length > 0);
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);
  const [historyError, setHistoryError] = useState(false);
  const [openedFromLink] = useState(() => linkedNames(locale) !== null);
  // A new number for every copied link (0: none), so copying again restarts the two seconds.
  const [linkCopied, setLinkCopied] = useState(0);
  // The link that could not be copied, shown for copying by hand.
  const [uncopiedLink, setUncopiedLink] = useState<string | null>(null);

  const [consent, setConsent] = useState<Consent | null>(readConsent);
  const answerConsent = (answer: Consent) => {
    writeConsent(answer);
    setConsent(answer);
  };

  // The page's own text, under the wheel. It is loaded after the wheel, which does not wait for it.
  const [guide, setGuide] = useState<Guide | null>(null);
  useEffect(() => {
    void loadGuide('wheel').then(setGuide);
  }, []);
  const text = guideIn(guide, locale);

  const wheelRef = useRef<WheelHandle>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    applyLocale(locale);
    saveLocale(locale);
  }, [locale]);

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  // The share button shows a check mark for two seconds after copying.
  useEffect(() => {
    if (!linkCopied) return;
    const timer = window.setTimeout(() => setLinkCopied(0), 2000);
    return () => window.clearTimeout(timer);
  }, [linkCopied]);

  useEffect(() => {
    saveTitle(cleanTitle(title));
  }, [title]);

  // A shared link's names are kept in this browser too, like any other change to the list.
  useEffect(() => {
    const shared = linkedNames(locale);
    if (shared) saveOptions(addOptions([], shared).list);
  }, []);

  // The slices, one per option, with their colors. The list dots use the same colors, so they always match the wheel.
  const wheel = useMemo(() => {
    const colors = assignSliceColors(
      participants.map(() => null),
      WHEEL_PALETTE[theme].slices
    );
    const colorById = new Map<string, string>();
    const segments: WheelSegment[] = participants.map((participant, i) => {
      colorById.set(participant.id, colors[i]);
      return { label: participant.name, type: SegmentType.PARTICIPANT, color: colors[i] };
    });
    return { segments, colorById };
  }, [participants, locale, theme]);

  // Confetti after a result, unless the result window is closed again or the system asks for less motion.
  useEffect(() => {
    if (result && !isSpinning && !prefersReducedMotion()) {
      const duration = CONFETTI_MS;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 35, spread: 360, ticks: 100, zIndex: 100 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) return;

        const particleCount = 60 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      // Particles outlive the last burst, so the canvas is cleared when the time is up.
      const stop = () => {
        clearInterval(interval);
        confetti.reset();
      };
      const timeout = setTimeout(stop, duration);

      return () => {
        clearTimeout(timeout);
        stop();
      };
    }
  }, [result, isSpinning]);

  const anyDialogOpen = templatesOpen || historyOpen || confirm !== null || result !== null || sheetOpen;

  // Space spins the wheel, unless the user is typing or a dialog is open.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== ' ' || anyDialogOpen) return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName)) return;
      event.preventDefault();
      wheelRef.current?.spin();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [anyDialogOpen]);

  const names = participants.map((p) => p.name);
  // A ready-made list, unchanged, shares by its id: the link stays short and opens in the receiver's language.
  // Any other list travels in the link itself. Null when it does not fit.
  // The title travels too, unless it is just the ready-made list's own name.
  const sameAsTemplate = templateMatching(names, locale);
  const wheelTitle = cleanTitle(title);
  const shareLink = sameAsTemplate
    ? templateShareUrl(
        shareBase(window.location),
        sameAsTemplate.id,
        wheelTitle === sameAsTemplate.title[locale] ? undefined : wheelTitle
      )
    : shareUrl(shareBase(window.location), names, wheelTitle);

  /** Every change to the list goes through here, so the list is always saved in this browser. */
  const commit = (next: Participant[]) => {
    setParticipants(next);
    // A line about an earlier import would describe a list that has changed since.
    setImportStatus(null);
    saveOptions(next.map((p) => p.name));
  };

  const showNotice = (text: string, tone: 'ok' | 'error' = 'ok', undo?: Undo) => setNotice({ text, tone, undo });

  const runUndo = (undo: Undo) => {
    commit(toParticipants(applyUndo(names, undo)));
    setNotice(null);
  };

  /** Appends the names that are new to the list and reports what happened to the others. */
  const appendNames = (incoming: string[]) => {
    const { list, added, duplicates, overflow } = addOptions(names, incoming);
    const fresh = list.slice(names.length).map((name) => ({ id: newId(), name }));
    commit([...participants, ...fresh]);
    return { added, duplicates, overflow };
  };

  const addOne = () => {
    const { added, duplicates, overflow } = appendNames([newName]);
    if (added > 0) {
      setNewName('');
      showNotice(t('option.added'));
    } else if (newName.trim() === '') {
      showNotice(t('input.empty'), 'error');
    } else if (duplicates > 0) {
      showNotice(t('input.duplicate'), 'error');
    } else if (overflow > 0) {
      showNotice(t('input.max', { n: MAX_OPTIONS }), 'error');
    }
  };

  const importFile = async (file: File | undefined) => {
    if (!file) return;
    /** The same words go in the message and in the panel's status line. */
    const report = (text: string, tone: 'ok' | 'error') => {
      showNotice(text, tone);
      setImportStatus({ text, tone });
    };
    setImportStatus({ text: t('import.reading'), tone: 'busy' });
    try {
      const { added, duplicates, overflow } = appendNames(await namesFromFile(file));
      if (added === 0) {
        report(t('import.noNew'), 'error');
        return;
      }
      const extra = overflow > 0 ? ` ${t('import.overflow', { n: overflow, max: MAX_OPTIONS })}` : '';
      report(`${t('import.result', { n: added, k: duplicates })}${extra}`, 'ok');
    } catch (error) {
      report(t(error instanceof UnsupportedFileError ? 'import.unsupported' : 'import.error'), 'error');
    }
  };

  /** Takes one option off the list and offers to put it back. */
  const removeParticipant = (id: string, message: MessageKey = 'toast.deleted') => {
    const index = participants.findIndex((p) => p.id === id);
    if (index < 0) return;
    commit(participants.filter((p) => p.id !== id));
    showNotice(t(message), 'ok', { kind: 'remove', name: participants[index]!.name, index });
  };

  const dismissTip = () => {
    setShowTip(false);
    try {
      localStorage.setItem(TIP_KEY, '1');
    } catch {
      // Storage can be blocked: the tip may show again on the next visit.
    }
  };

  const runConfirm = () => {
    if (confirm === 'clear') {
      commit([]);
      showNotice(t('toast.cleared'), 'ok', { kind: 'clear', names });
    } else if (confirm === 'examples') {
      commit(toParticipants(EXAMPLE_OPTIONS));
      showNotice(t('toast.examplesLoaded'));
    } else if (confirm === 'historyClear') {
      setHistory([]);
      saveHistory([]);
    }
    setConfirm(null);
  };

  const loadExamples = () => {
    if (participants.length > 0) setConfirm('examples');
    else runExamples();
  };

  const runExamples = () => {
    commit(toParticipants(EXAMPLE_OPTIONS));
    showNotice(t('toast.examplesLoaded'));
  };

  const shareWheel = async () => {
    if (!shareLink) {
      showNotice(t('share.tooLong'), 'error');
      return;
    }
    // On a phone or in the installed app the link goes to the share sheet; elsewhere it is copied.
    const outcome = await shareOrCopy(shareLink, wheelTitle || sameAsTemplate?.title[locale] || t('app.name'));
    if (outcome === 'copied') {
      setUncopiedLink(null);
      setLinkCopied((n) => n + 1);
      showNotice(t('share.copied'));
    } else if (outcome === 'failed') {
      setUncopiedLink(shareLink);
      showNotice(t('share.failed'), 'error');
    }
  };

  /** Keeps "My wheels" in this browser; tells the user when the browser refused. */
  const keepSavedWheels = (next: SavedWheel[]): boolean => {
    const stored = storeSavedWheels(next);
    if (stored) setSavedWheels(next);
    else showNotice(t('saved.storageFailed'), 'error');
    return stored;
  };

  /** Saves the wheel on screen in "My wheels" under its title. */
  const saveCurrentWheel = () => {
    if (!wheelTitle) {
      showNotice(t('saved.needsTitle'), 'error');
      titleRef.current?.focus();
      return;
    }
    const outcome = saveWheel(savedWheels, { title: wheelTitle, options: names }, Date.now(), newId);
    if (outcome.kind === 'full') {
      showNotice(t('saved.full', { n: outcome.wheels.length }), 'error');
      return;
    }
    if (keepSavedWheels(outcome.wheels)) {
      showNotice(t(outcome.kind === 'added' ? 'saved.saved' : 'saved.updated', { name: wheelTitle }));
    }
  };

  /** Opens a saved wheel from the lists window: its options, and its title when it replaces the list. */
  const openSavedWheel = (wheel: SavedWheel, mode: ApplyMode) => {
    if (mode === 'replace') {
      commit(toParticipants(addOptions([], wheel.options).list));
      setTitle(wheel.title);
      showNotice(t('templates.loaded', { name: wheel.title, n: wheel.options.length }));
    } else {
      const { added, duplicates, overflow } = appendNames(wheel.options);
      const extra = overflow > 0 ? ` ${t('import.overflow', { n: overflow, max: MAX_OPTIONS })}` : '';
      showNotice(`${t('import.result', { n: added, k: duplicates })}${extra}`, added > 0 ? 'ok' : 'error');
    }
    setTemplatesOpen(false);
  };

  const shareSavedWheel = async (wheel: SavedWheel) => {
    const template = templateMatching(wheel.options, locale);
    const link = template
      ? templateShareUrl(shareBase(window.location), template.id, wheel.title === template.title[locale] ? undefined : wheel.title)
      : shareUrl(shareBase(window.location), wheel.options, wheel.title);
    if (!link) {
      showNotice(t('share.tooLong'), 'error');
      return;
    }
    const outcome = await shareOrCopy(link, wheel.title);
    if (outcome === 'copied') showNotice(t('share.copied'));
    else if (outcome === 'failed') showNotice(t('templates.shareFailed', { link }), 'error');
  };

  /** Deletes a saved wheel; the message can put it back. */
  const deleteSavedWheel = (wheel: SavedWheel) => {
    const before = savedWheels;
    if (!keepSavedWheels(removeWheel(before, wheel.id))) return;
    setNotice({
      text: t('saved.deleted', { name: wheel.title }),
      tone: 'ok',
      restore: () => {
        keepSavedWheels(before);
        setNotice(null);
      },
    });
  };

  /** Shares the link that opens a ready-made list, from the ready-made lists window. */
  const shareTemplate = async (template: Template) => {
    const link = templateShareUrl(shareBase(window.location), template.id);
    const outcome = await shareOrCopy(link, template.title[locale]);
    if (outcome === 'copied') showNotice(t('share.copied'));
    else if (outcome === 'failed') showNotice(t('templates.shareFailed', { link }), 'error');
  };

  const handleResult = (segment: WheelSegment) => {
    setResult(segment);
    const slices = wheel.segments.length;
    const entry: HistoryEntry = {
      id: newId(),
      winner: segment.label,
      at: Date.now(),
      slices,
      chance: 100 / slices,
    };
    const next = addToHistory(history, entry);
    setHistory(next);
    setHistoryError(!saveHistory(next));
  };

  /** Adds a ready-made list to the current list, or replaces it. */
  const applyTemplate = (template: Template, mode: ApplyMode) => {
    const incoming = optionsFor(template, locale);
    const name = template.title[locale];
    const hint = template.requiresCustomization ? ` ${t('templates.customize')}` : '';
    if (mode === 'replace') {
      commit(toParticipants(addOptions([], incoming).list));
      setTitle(name);
      showNotice(`${t('templates.loaded', { name, n: incoming.length })}${hint}`);
    } else {
      const { added, duplicates, overflow } = appendNames(incoming);
      const extra = overflow > 0 ? ` ${t('import.overflow', { n: overflow, max: MAX_OPTIONS })}` : '';
      showNotice(`${t('import.result', { n: added, k: duplicates })}${extra}${hint}`, added > 0 ? 'ok' : 'error');
    }
    setTemplatesOpen(false);
  };

  // Result actions
  const winner = result?.label ?? '';
  const isParticipantResult = result?.type === SegmentType.PARTICIPANT;
  const sliceCount = wheel.segments.length;
  const spinAgain = () => {
    setResult(null);
    wheelRef.current?.spin();
  };
  const removeWinner = () => {
    const target = participants.find((p) => p.name === winner);
    if (target) removeParticipant(target.id, 'toast.removed');
    setResult(null);
  };
  const copyResult = async () => {
    const text = `${t('result.badge')}: ${winner}`;
    try {
      await navigator.clipboard.writeText(text);
      showNotice(t('result.copied'));
    } catch {
      window.prompt(t('result.copy'), text);
    }
  };

  const chanceText = (entry: HistoryEntry) =>
    t('history.chance', { n: entry.slices, pct: formatNumber(entry.chance, locale) });

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        t={t}
        locale={locale}
        onLocale={setLocale}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      >
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })} aria-current="page" className={navClass}>{t('nav.wheel')}</button>
        <a href={pageHref('draw', locale)} className={navClass}>{t('draw.nav')}</a>
        <button type="button" onClick={() => setTemplatesOpen(true)} className={navClass}>{t('templates.title')}</button>
        <button type="button" onClick={() => setHistoryOpen(true)} className={navClass}>{t('history.title')}</button>
      </TopBar>

      <main className="mx-auto w-full max-w-6xl flex-1 px-md py-lg md:px-lg md:py-xl md:grid md:grid-cols-12 md:gap-lg">
        {/* 77px: the top bar and the space under it. The bar of the wheel stays at the foot of the screen only as long as the wheel is in view, not over the texts and ads below. */}
        <div className="flex min-h-[calc(100dvh-77px)] flex-col md:contents">
        <section aria-labelledby="wheel-heading" className="md:col-span-7 flex flex-col items-center">
          <h1 id="wheel-heading" className="sr-only">{t('app.name')}</h1>
          {/* The wheel's title, written over it, and a Share button in sight on phones and in the installed app. */}
          <div className="mb-md flex w-full max-w-md flex-col items-center gap-sm">
            <input
              ref={titleRef}
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value.slice(0, MAX_TITLE_LENGTH))}
              onBlur={() => setTitle((current) => cleanTitle(current))}
              maxLength={MAX_TITLE_LENGTH}
              aria-label={t('wheel.title')}
              placeholder={t('wheel.titlePlaceholder')}
              className="min-h-[44px] w-full rounded-control border border-transparent bg-transparent px-sm text-center font-display text-headline-sm text-ink placeholder:text-ink-secondary hover:border-line-control focus-visible:border-line-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            <div className="flex items-center justify-center gap-sm">
            <button
              type="button"
              onClick={saveCurrentWheel}
              disabled={participants.length === 0}
              aria-label={t('wheel.save')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-xs rounded-control border border-line-control bg-surface px-md text-label-md text-ink hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-50"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
              </svg>
              <span aria-hidden="true">{t('action.save')}</span>
            </button>
            <button
              type="button"
              onClick={() => void shareWheel()}
              disabled={participants.length === 0}
              aria-label={t('wheel.share')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-xs rounded-control border border-line-control bg-surface px-md text-label-md text-ink hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-50"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
              </svg>
              <span aria-hidden="true">{t('action.share')}</span>
            </button>
            </div>
          </div>
          {openedFromLink && (
            <p className="mb-md rounded-card bg-tint px-md py-sm text-center text-body-sm text-ink-tint">{t('share.opened')}</p>
          )}

          <Wheel
            ref={wheelRef}
            segments={wheel.segments}
            onResult={handleResult}
            spinning={isSpinning}
            setSpinning={setIsSpinning}
            labels={{ spin: t('wheel.spin'), spinning: t('wheel.spinning') }}
            theme={theme}
          />

          {sliceCount === 0 ? (
            // On phones the option list, with its own empty message, is in a closed sheet.
            <p className="md:hidden mt-md text-center font-display text-headline-sm">{t('empty.title')}</p>
          ) : (
            <>
              <p className="mt-md text-center text-label-md text-ink-secondary" aria-live="polite">
                {`${t('wheel.fairness', { pct: formatNumber(100 / sliceCount, locale) })} · `}{isSpinning ? t('wheel.spinning') : t('wheel.ready')}
              </p>
              <p className="text-center text-label-sm text-ink-secondary">{t('wheel.hint')}</p>
            </>
          )}
          <a
            href={pageHref('draw', locale)}
            className="mt-sm inline-flex min-h-[44px] items-center rounded-control px-sm text-center text-label-md text-primary-hover underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {t('draw.fromWheel')} →
          </a>
        </section>

        {sheetOpen && (
          <div className="md:hidden fixed inset-0 z-30 bg-overlay/40" aria-hidden="true" onClick={() => setSheetOpen(false)} />
        )}

        <div className="md:col-span-5 mt-lg md:mt-0">
          <OptionsPanel
            ref={inputRef}
            t={t}
            participants={participants}
            colorById={wheel.colorById}
            newName={newName}
            onNewNameChange={setNewName}
            onAdd={addOne}
            onImport={(file) => void importFile(file)}
            importStatus={importStatus}
            onTemplates={() => setTemplatesOpen(true)}
            onExamples={loadExamples}
            onShare={() => void shareWheel()}
            onClear={() => setConfirm('clear')}
            onRemove={removeParticipant}
            showTip={showTip && participants.length > 0}
            onDismissTip={dismissTip}
            onRemoveExamples={() => setConfirm('clear')}
            sheetOpen={sheetOpen}
            onCloseSheet={() => setSheetOpen(false)}
            shareDisabled={participants.length === 0}
            shareCopied={linkCopied > 0}
            shareTooLong={shareLink === null}
            // A link for an older list is not shown: it would open the wrong options.
            uncopiedLink={uncopiedLink === shareLink ? uncopiedLink : null}
          />
        </div>

        <BottomNav
          t={t}
          onWheel={() => { setSheetOpen(false); window.scrollTo({ top: 0, behavior: scrollBehavior() }); }}
          onOptions={() => setSheetOpen(true)}
          onTemplates={() => setTemplatesOpen(true)}
          onHistory={() => setHistoryOpen(true)}
          active={sheetOpen ? 'options' : 'wheel'}
        />
        </div>

        {text && (
          <>
            <GuideSections sections={text.sections} />
            <div className="md:col-span-12 mt-xl md:mt-lg">
              <AdSlot key={`content-${consent}`} placement="content" t={t} consent={consent} />
            </div>
            <Faq title={t('draw.faqTitle')} items={text.faq} className="md:col-span-12 mt-xl md:mt-lg" />
          </>
        )}
        <div className={`md:col-span-12 ${text ? 'mt-xl md:mt-lg' : AD_GAP}`}>
          <AdSlot key={`foot-${consent}`} placement="footer" t={t} consent={consent} />
        </div>

        <section aria-labelledby="privacy-heading" className="md:col-span-12 mt-xl rounded-card bg-surface-muted p-lg">
          <h2 id="privacy-heading" className="font-display text-headline-sm mb-xs">{t('privacy.badge')}</h2>
          <p className="text-body-sm text-ink-secondary">{t('privacy.card')}</p>
          {historyError && <p className="mt-sm text-body-sm text-warning">{t('history.storageError')}</p>}
        </section>

        <ToolLinks t={t} locale={locale} />

        <SiteLinks t={t} locale={locale} />
      </main>

      {ADSENSE_ENABLED && consent === null && <ConsentBanner t={t} onAnswer={answerConsent} />}

      {notice && (
        <Toast
          message={notice}
          text={notice.text}
          tone={notice.tone}
          closeLabel={t('common.closeButton')}
          onClose={() => setNotice(null)}
          action={
            notice.undo
              ? { label: t('common.undo'), run: () => runUndo(notice.undo!) }
              : notice.restore && { label: t('common.undo'), run: notice.restore }
          }
        />
      )}

      {templatesOpen && (
        <TemplatesDialog
          locale={locale}
          t={t}
          hasOptions={participants.length > 0}
          onApply={applyTemplate}
          onShare={(template) => void shareTemplate(template)}
          savedWheels={savedWheels}
          onOpenSaved={openSavedWheel}
          onShareSaved={(wheel) => void shareSavedWheel(wheel)}
          onDeleteSaved={deleteSavedWheel}
          onClose={() => setTemplatesOpen(false)}
        />
      )}

      {historyOpen && (
        <HistoryDialog
          locale={locale}
          title={t('history.title')}
          count={t('history.count', { n: history.length })}
          limit={t('history.limit')}
          emptyTitle={t('history.emptyTitle')}
          emptyBody={t('history.emptyBody')}
          clearLabel={t('history.clear')}
          closeLabel={t('common.closeButton')}
          chanceText={chanceText}
          entries={history}
          onClear={() => setConfirm('historyClear')}
          onClose={() => setHistoryOpen(false)}
        />
      )}

      {result && !isSpinning && (
        <ResultDialog
          badge={t('result.badge')}
          title={t('result.title')}
          winner={winner}
          detail={t('result.detail', { n: sliceCount, pct: formatNumber(100 / sliceCount, locale) })}
          body={t('result.body')}
          spinAgain={t('result.spinAgain')}
          remove={isParticipantResult ? t('result.remove') : undefined}
          copy={t('result.copy')}
          closeLabel={t('common.closeButton')}
          onSpinAgain={spinAgain}
          onRemove={isParticipantResult ? removeWinner : undefined}
          onCopy={() => void copyResult()}
          onClose={() => setResult(null)}
          returnFocus={() => wheelRef.current?.focus()}
        />
      )}

      {confirm && (
        <ConfirmDialog
          title={confirm === 'clear' ? t('clear.title') : confirm === 'examples' ? t('examples.confirm') : t('history.clearTitle')}
          body={confirm === 'clear' ? t('clear.body') : confirm === 'examples' ? t('examples.body') : t('history.clearBody')}
          confirmLabel={confirm === 'clear' ? t('clear.confirm') : confirm === 'examples' ? t('action.loadExamples') : t('history.clearConfirm')}
          cancelLabel={t('common.cancel')}
          closeLabel={t('common.closeButton')}
          danger={confirm !== 'examples'}
          onConfirm={runConfirm}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
};

export default App;
