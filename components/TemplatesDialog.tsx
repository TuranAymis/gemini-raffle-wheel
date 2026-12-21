import React from 'react';
import { CATEGORIES, TEMPLATES, type Template } from '../templates/data';
import type { Locale } from '../i18n';
import type { MessageKey } from '../i18n/messages';
import Modal from './Modal';

type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

export type ApplyMode = 'add' | 'replace';

interface TemplatesDialogProps {
  locale: Locale;
  t: Translate;
  /** Whether the list already has options: decides if the user is asked how to add the template. */
  hasOptions: boolean;
  onApply: (template: Template, mode: ApplyMode) => void;
  /** Copies the link that opens this list. */
  onShare: (template: Template) => void;
  onClose: () => void;
}

const [chooseClass, secondaryClass] = [
  'min-h-[44px] rounded-control bg-primary px-md font-semibold text-ink-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
  'min-h-[44px] rounded-control border border-line-control px-md font-semibold text-ink hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
];

/** The ready-made lists, grouped by category. Featured lists come first in each group. */
const TemplatesDialog: React.FC<TemplatesDialogProps> = ({ locale, t, hasOptions, onApply, onShare, onClose }) => {
  const [chosen, setChosen] = React.useState<Template | null>(null);

  const pick = (template: Template) => {
    if (hasOptions) setChosen(template);
    else onApply(template, 'replace');
  };

  return (
    <Modal title={t('templates.title')} onClose={onClose} closeLabel={t('common.closeButton')} width="max-w-2xl">
      {chosen ? (
        <div className="space-y-md">
          <p className="font-semibold text-headline-sm">{chosen.title[locale]}</p>
          <p className="text-body-md text-ink-secondary">{t('templates.howAdd')}</p>
          <div className="grid gap-sm sm:grid-cols-2">
            <button type="button" onClick={() => onApply(chosen, 'add')} className={chooseClass}>
              {t('templates.addToList')}
            </button>
            <button type="button" onClick={() => onApply(chosen, 'replace')} className={secondaryClass}>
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
                    // Two buttons side by side: a button cannot hold another one.
                    <div key={tpl.id} className="relative">
                      <button
                        type="button"
                        data-template={tpl.id}
                        onClick={() => pick(tpl)}
                        className="h-full min-h-[44px] w-full rounded-card border border-line-subtle bg-surface-muted p-md pr-[56px] text-left hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      >
                        <span className="block font-semibold text-ink">{tpl.title[locale]}</span>
                        <span className="mt-xs block text-body-sm text-ink-secondary">{tpl.description[locale]}</span>
                        <span className="mt-sm block text-label-sm text-ink-secondary">{t('list.count', { n: tpl.options.length })}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onShare(tpl)}
                        aria-label={t('templates.shareLabel', { name: tpl.title[locale] })}
                        title={t('action.share')}
                        className="absolute right-xs top-xs inline-flex h-[44px] w-[44px] items-center justify-center rounded-control text-ink-secondary hover:bg-primary/10 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      >
                        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="18" cy="5" r="3" />
                          <circle cx="6" cy="12" r="3" />
                          <circle cx="18" cy="19" r="3" />
                          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
                        </svg>
                      </button>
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
