import React from 'react';
import { PATH_LOCALES, type Locale } from '../i18n';
import { MESSAGES, type MessageKey } from '../i18n/messages';

type Translate = (key: MessageKey) => string;

/**
 * Plain links to the pages that have an address of their own (/en/ and /tr/). The language menu changes the language in
 * place; search engines only follow links, and without these no page leads to another.
 */
const SiteLinks: React.FC<{ t: Translate; locale: Locale }> = ({ t, locale }) => (
  <nav aria-label={t('nav.language')} className="md:col-span-12 mt-lg flex flex-wrap justify-center gap-xs">
    {PATH_LOCALES.map((code) => (
      <a
        key={code}
        href={`/${code}/`}
        hrefLang={code}
        lang={code}
        aria-current={code === locale ? 'page' : undefined}
        className="inline-flex min-h-[44px] items-center rounded-control px-md text-label-md text-ink-secondary underline-offset-2 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        {MESSAGES['lang.name'][code]}
      </a>
    ))}
  </nav>
);

export default SiteLinks;
