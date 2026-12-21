import React, { forwardRef, useRef, useState } from 'react';
import type { Participant } from '../types';
import type { MessageKey } from '../i18n/messages';
import { IMPORT_ACCEPT } from '../utils/importFile';
import { MAX_OPTION_LENGTH } from '../utils/options';
import BoxIcon from './BoxIcon';
import { useFocusLayer } from './useFocusLayer';

type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

/** The panel's line about the last import: reading, done, or failed. */
export interface ImportStatus {
  text: string;
  tone: 'busy' | 'ok' | 'error';
}

/** The length counter shows from this many characters on (design 7.2: "42/60" only at 40+). */
const COUNTER_FROM = 40;

interface OptionsPanelProps {
  t: Translate;
  participants: Participant[];
  colorById: Map<string, string>;
  newName: string;
  onNewNameChange: (value: string) => void;
  onAdd: () => void;
  onImport: (file: File | undefined) => void;
  importStatus: ImportStatus | null;
  onTemplates: () => void;
  onExamples: () => void;
  onShare: () => void;
  onClear: () => void;
  onRemove: (id: string) => void;
  onDismissTip: () => void;
  /** The tip's "Remove examples": asks the same question as Clear. */
  onRemoveExamples: () => void;
  showTip: boolean;
  /** On phones the panel is a sheet that opens from the wheel screen. */
  sheetOpen: boolean;
  onCloseSheet: () => void;
  shareDisabled: boolean;
  /** The link was just copied: the share button shows a check mark. */
  shareCopied: boolean;
  shareTooLong: boolean;
  /** The share link to copy by hand, when the clipboard refused it. */
  uncopiedLink: string | null;
}

/** The option list: add, import, actions and the list itself. */
const OptionsPanel = forwardRef<HTMLInputElement, OptionsPanelProps>(
  (
    { t, participants, colorById, newName, onNewNameChange, onAdd, onImport, importStatus, onTemplates, onExamples, onShare, onClear, onRemove, onDismissTip, onRemoveExamples, showTip, sheetOpen, onCloseSheet, shareDisabled, shareCopied, shareTooLong, uncopiedLink },
    inputRef
  ) => {
    const empty = participants.length === 0;
    // A file dragged over the import area (desktop): the area is outlined while it is there.
    const [dragging, setDragging] = useState(false);
    // Rows that have already been on screen. Only a row added after the page opened slides in.
    const shownRows = useRef(new Set(participants.map((participant) => participant.id)));
    // As a sheet on phones it behaves like a dialog: the focus starts on its title and goes back to the opener.
    const panelRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    useFocusLayer(panelRef, sheetOpen, onCloseSheet, { initialFocus: () => headingRef.current });
    const sheet = sheetOpen
      ? 'fixed inset-x-0 bottom-0 z-40 max-h-[88vh] overflow-y-auto rounded-t-card shadow-3'
      : 'hidden';
    return (
      <section
        ref={panelRef}
        aria-labelledby="options-heading"
        className={`${sheet} md:static md:block md:max-h-none md:overflow-visible md:rounded-card md:shadow-1 bg-surface text-ink border border-line-subtle p-lg space-y-lg`}
      >
        <div className="flex items-center justify-between gap-md">
          <h2 id="options-heading" ref={headingRef} tabIndex={-1} className="font-display text-headline-md focus:outline-none">
            {t('list.title')} <span className="rounded-full bg-tint text-ink-tint text-label-sm px-sm py-xs align-middle">{participants.length}</span>
          </h2>
          <button
            type="button"
            onClick={onCloseSheet}
            aria-label={t('common.closeButton')}
            className="md:hidden min-w-[44px] min-h-[44px] rounded-control bg-surface-muted text-ink-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            ✕
          </button>
        </div>

        {showTip && (
          <div className="rounded-card bg-tint text-ink-tint p-md">
            <p className="font-semibold mb-xs">{t('onboarding.title')}</p>
            <p className="text-body-sm mb-sm">{t('onboarding.body')}</p>
            <div className="flex flex-wrap gap-sm">
              <button
                type="button"
                onClick={onDismissTip}
                className="min-h-[44px] rounded-control bg-surface px-md font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {t('onboarding.gotIt')}
              </button>
              <button
                type="button"
                onClick={onRemoveExamples}
                className="min-h-[44px] rounded-control px-md font-semibold text-ink-tint underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {t('onboarding.removeExamples')}
              </button>
            </div>
          </div>
        )}

        <form
          className="space-y-xs"
          onSubmit={(event) => {
            event.preventDefault();
            onAdd();
          }}
        >
          <div className="flex gap-sm">
            <input
              ref={inputRef}
              type="text"
              maxLength={MAX_OPTION_LENGTH}
              value={newName}
              onChange={(event) => onNewNameChange(event.target.value)}
              placeholder={t('input.placeholder')}
              aria-label={t('action.addOption')}
              className="min-h-[48px] flex-1 min-w-0 rounded-control border border-line-control bg-surface px-md text-body-md text-ink placeholder:text-ink-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            <button
              type="submit"
              className="min-h-[48px] shrink-0 rounded-control bg-primary px-lg font-semibold text-ink-on-primary hover:bg-primary-hover motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-out motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {t('input.add')}
            </button>
          </div>
          {newName.length >= COUNTER_FROM && (
            <p data-testid="name-counter" className="text-right text-label-sm text-ink-secondary">
              {t('input.counter', { n: newName.length, max: MAX_OPTION_LENGTH })}
            </p>
          )}
        </form>

        <div
          data-testid="import-area"
          className={`space-y-xs rounded-control border border-dashed p-sm ${dragging ? 'border-primary bg-primary/10' : 'border-line-control'}`}
          onDragOver={(event) => {
            if (!event.dataTransfer.types.includes('Files')) return;
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            onImport(event.dataTransfer.files[0]);
          }}
        >
          {/* The browser's own file button speaks the browser's language, not the page's: it stays hidden and the
              label below is the button people see and click. */}
          <input
            id="import-file"
            type="file"
            accept={IMPORT_ACCEPT}
            onChange={(event) => {
              onImport(event.target.files?.[0]);
              event.target.value = '';
            }}
            className="peer sr-only"
          />
          <label
            htmlFor="import-file"
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-control border-[1.5px] border-line-control bg-surface px-md text-center text-label-md font-semibold text-ink hover:bg-primary/10 peer-focus-visible:ring-2 peer-focus-visible:ring-focus"
          >
            {t('import.button')}
          </label>
          <p className="text-label-sm text-ink-secondary">{t('import.hint')}</p>
          {/* Only "Reading file…" is announced here; the message at the bottom already announces the result. */}
          <p className="sr-only" role="status" data-testid="import-reading">
            {importStatus?.tone === 'busy' ? importStatus.text : ''}
          </p>
          {importStatus && (
            <p
              data-testid="import-status"
              className={`text-body-sm ${importStatus.tone === 'error' ? 'text-warning' : 'text-ink-secondary'}`}
            >
              {importStatus.text}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-xs">
          <ActionButton onClick={onTemplates}>{t('templates.title')}</ActionButton>
          <ActionButton onClick={onExamples}>{t('action.examples')}</ActionButton>
          <ActionButton onClick={onShare} disabled={shareDisabled}>
            <span className="relative inline-flex items-center justify-center">
              {/* The label stays in place, unseen, so the button keeps its name and width. */}
              <span className={shareCopied ? 'opacity-0' : undefined}>{t('action.share')}</span>
              {shareCopied && (
                <svg
                  aria-hidden="true"
                  data-testid="share-copied-icon"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute h-5 w-5 text-success"
                >
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" />
                </svg>
              )}
            </span>
          </ActionButton>
          {!empty && <ActionButton onClick={onClear} danger>{t('action.clear')}</ActionButton>}
        </div>

        {shareTooLong && <p className="text-body-sm text-warning">{t('share.tooLong')}</p>}

        {uncopiedLink && (
          <div className="space-y-xs">
            <label className="block text-label-md text-ink" htmlFor="share-link">{t('share.prompt')}</label>
            <input
              id="share-link"
              type="text"
              readOnly
              value={uncopiedLink}
              onFocus={(event) => event.target.select()}
              className="min-h-[44px] w-full rounded-control border border-line-control bg-surface px-md text-body-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
          </div>
        )}

        {empty ? (
          <div className="rounded-card border border-dashed border-line-control p-lg text-center">
            <div aria-hidden="true" className="mx-auto mb-sm flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-line-control text-ink-secondary">
              <BoxIcon className="h-6 w-6" />
            </div>
            <p className="font-display text-headline-sm mb-xs">{t('empty.title')}</p>
            <p className="text-body-lg text-ink-secondary mb-md">{t('empty.body')}</p>
            <div className="flex flex-wrap justify-center gap-sm">
              <button
                type="button"
                onClick={onExamples}
                className="min-h-[44px] rounded-control bg-primary px-md font-semibold text-ink-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {t('action.loadExamples')}
              </button>
              <button
                type="button"
                onClick={() => (inputRef as React.RefObject<HTMLInputElement>).current?.focus()}
                className="min-h-[44px] rounded-control border border-line-control px-md font-semibold text-ink hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {t('action.addOption')}
              </button>
            </div>
          </div>
        ) : (
          <ul className="space-y-xs max-h-[360px] overflow-y-auto pr-xs">
            {participants.map((participant) => (
              <li
                key={participant.id}
                onAnimationEnd={() => shownRows.current.add(participant.id)}
                className={`flex items-center justify-between gap-sm rounded-control bg-surface-muted px-md py-sm ${
                  shownRows.current.has(participant.id) ? '' : 'motion-safe:animate-row-in'
                }`}
              >
                <span className="flex min-w-0 items-center gap-sm">
                  <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: colorById.get(participant.id) }} />
                  <span className="truncate">{participant.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(participant.id)}
                  aria-label={t('list.delete')}
                  className="min-w-[44px] min-h-[44px] shrink-0 rounded-control text-ink-secondary hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }
);

const ActionButton: React.FC<{ onClick: () => void; disabled?: boolean; danger?: boolean; children: React.ReactNode }> = ({ onClick, disabled, danger, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`min-h-[44px] rounded-control px-md text-label-md motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-out motion-safe:active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
      danger ? 'text-error hover:bg-error/10' : 'text-ink hover:bg-primary/10'
    }`}
  >
    {children}
  </button>
);

OptionsPanel.displayName = 'OptionsPanel';
export default OptionsPanel;
