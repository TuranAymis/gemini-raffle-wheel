import React from 'react';
import { PAGE_IDS, pageHref, type Locale } from '../i18n';
import type { MessageKey } from '../i18n/messages';

interface ToolLinksProps {
  t: (key: MessageKey) => string;
  locale: Locale;
}

/** Links to the tools with an address of their own, in the visitor's language. */
const ToolLinks: React.FC<ToolLinksProps> = ({ t, locale }: ToolLinksProps) => (
  <nav aria-labelledby="tool-links" className="md:col-span-12 mt-xl md:mt-lg">
    <h2 id="tool-links" className="font-display text-headline-md mb-sm">{t('tools.title')}</h2>
    <ul className="grid grid-cols-2 gap-sm md:grid-cols-3">
      {PAGE_IDS.map((page) => {
        const href = pageHref(page, locale);
        return (
          <li key={page}>
            <a
              href={href}
              aria-current={href.split('#')[0] === window.location.pathname ? 'page' : undefined}
              className="flex h-full min-h-[56px] items-center rounded-card border border-line-subtle bg-surface px-md py-sm text-label-lg hover:bg-primary/10 aria-[current=page]:bg-tint aria-[current=page]:text-ink-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {t(`${page}.title`)}
            </a>
          </li>
        );
      })}
    </ul>
  </nav>
);

export default ToolLinks;
