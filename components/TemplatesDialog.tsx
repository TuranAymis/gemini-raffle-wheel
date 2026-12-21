import React from 'react';
import { CATEGORIES, TEMPLATES, type Template } from '../templates/data';
import type { Locale } from '../i18n';
import type { MessageKey } from '../i18n/messages';
import Modal from './Modal';
import type { SavedWheel } from '../utils/savedWheels';

type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

export type ApplyMode = 'add' | 'replace';

interface TemplatesDialogProps {
  locale: Locale;
  t: Translate;
  /** Whether the list already has options: decides if the user is asked how to add the template. */
  hasOptions: boolean;
  onApply: (template: Template, mode: ApplyMode) => void;
  /** Shares the link that opens this list. */
  onShare: (template: Template) => void;
  /** The wheels the user saved in this browser ("My wheels"), newest first. */
  savedWheels: readonly SavedWheel[];
  onOpenSaved: (wheel: SavedWheel, mode: ApplyMode) => void;
  onShareSaved: (wheel: SavedWheel) => void;
  onDeleteSaved: (wheel: SavedWheel) => void;
  onClose: () => void;
}

const shareIcon = (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
  </svg>
);

const smallButtonClass =
  'inline-flex min-h-[44px] items-center gap-xs rounded-control border border-line-control bg-surface px-md text-label-md text-ink hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';
const cardClass = 'flex flex-col rounded-card border border-line-subtle bg-surface-muted hover:border-primary';
const cardMainClass =
  'min-h-[44px] flex-1 rounded-card p-md pb-xs text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';

const [chooseClass, secondaryClass] = [
  'min-h-[44px] rounded-control bg-primary px-md font-semibold text-ink-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
  'min-h-[44px] rounded-control border border-line-control px-md font-semibold text-ink hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
];

/** The ready-made lists, grouped by category. Featured lists come first in each group. */
const TemplatesDialog: React.FC<TemplatesDialogProps> = ({
  locale,
  t,
  hasOptions,
  onApply,
  onShare,
  savedWheels,
  onOpenSaved,
  onShareSaved,
  onDeleteSaved,
  onClose,
}) => {
  // The list the user picked while the wheel already has options: they choose how to add it.
  const [chosen, setChosen] = React.useState<{ title: string; apply: (mode: ApplyMode) => void } | null>(null);

  const pickWith = (title: string, apply: (mode: ApplyMode) => void) => {
    if (hasOptions) setChosen({ title, apply });
    else apply('replace');
  };
  const pick = (template: Template) => pickWith(template.title[locale], (mode) => onApply(template, mode));

  return (
    <Modal title={t('templates.title')} onClose={onClose} closeLabel={t('common.closeButton')} width="max-w-2xl">
      {chosen ? (
        <div className="space-y-md">
          <p className="font-semibold text-headline-sm">{chosen.title}</p>
          <p className="text-body-md text-ink-secondary">{t('templates.howAdd')}</p>
          <div className="grid gap-sm sm:grid-cols-2">
            <button type="button" onClick={() => chosen.apply('add')} className={chooseClass}>
              {t('templates.addToList')}
            </button>
            <button type="button" onClick={() => chosen.apply('replace')} className={secondaryClass}>
              {t('templates.replace')}
            </button>
          </div>
          <button type="button" onClick={() => setChosen(null)} className="min-h-[44px] rounded-control px-sm text-ink-secondary hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
            {t('common.cancel')}
          </button>
        </div>
      ) : (
        <div className="space-y-lg">
          <p className="text-body-md text-ink-secondary">{t('templates.intro')}</p>
          {savedWheels.length > 0 && (
            <section aria-labelledby="category-saved">
              <h3 id="category-saved" className="mb-xs text-label-sm uppercase tracking-wider text-ink-secondary">
                {t('saved.title')}
              </h3>
              <div className="grid gap-sm sm:grid-cols-2">
                {savedWheels.map((wheel) => (
                  <div key={wheel.id} className={cardClass}>
                    <button
                      type="button"
                      data-saved-wheel={wheel.id}
                      onClick={() => pickWith(wheel.title, (mode) => onOpenSaved(wheel, mode))}
                      className={cardMainClass}
                    >
                      <span className="block font-semibold text-ink">{wheel.title}</span>
                      <span className="mt-sm block text-label-sm text-ink-secondary">{t('list.count', { n: wheel.options.length })}</span>
                    </button>
                    <div className="flex justify-end gap-xs px-sm pb-sm">
                      <button
                        type="button"
                        onClick={() => onDeleteSaved(wheel)}
                        aria-label={t('saved.deleteLabel', { name: wheel.title })}
                        className={smallButtonClass}
                      >
                        <span aria-hidden="true">{t('saved.delete')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onShareSaved(wheel)}
                        aria-label={t('templates.shareLabel', { name: wheel.title })}
                        className={smallButtonClass}
                      >
                        {shareIcon}
                        <span aria-hidden="true">{t('action.share')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
          {CATEGORIES.map((category) => {
            const templates = TEMPLATES.filter((tpl) => tpl.category === category.id).sort(
              (a, b) => Number(b.featured) - Number(a.featured)
            );
            if (templates.length === 0) return null;
            return (
              <section key={category.id} aria-labelledby={`category-${category.id}`}>
                <h3 id={`category-${category.id}`} className="mb-xs text-label-sm uppercase tracking-wider text-ink-secondary">
                  {category.label[locale]}
                </h3>
                <div className="grid gap-sm sm:grid-cols-2">
                  {templates.map((tpl) => (
                    // The card holds two buttons one under the other (a button cannot hold another one): the list
                    // itself, and a labelled Share button that stays in sight on phones and in the installed app.
                    <div key={tpl.id} className={cardClass}>
                      <button
                        type="button"
                        data-template={tpl.id}
                        onClick={() => pick(tpl)}
                        className={cardMainClass}
                      >
                        <span className="block font-semibold text-ink">{tpl.title[locale]}</span>
                        <span className="mt-xs block text-body-sm text-ink-secondary">{tpl.description[locale]}</span>
                        <span className="mt-sm block text-label-sm text-ink-secondary">{t('list.count', { n: tpl.options.length })}</span>
                      </button>
                      <div className="flex justify-end px-sm pb-sm">
                        <button
                          type="button"
                          onClick={() => onShare(tpl)}
                          aria-label={t('templates.shareLabel', { name: tpl.title[locale] })}
                          className={smallButtonClass}
                        >
                          {shareIcon}
                          <span aria-hidden="true">{t('action.share')}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </Modal>
  );
};

export default TemplatesDialog;
