import React from 'react';
import { INFO_IDS, PATH_LOCALES, pageHref, pagePath, wheelHref, type Locale, type PageId } from '../i18n';
import { MESSAGES, type MessageKey } from '../i18n/messages';

interface SiteLinksProps {
  t: (key: MessageKey) => string;
  locale: Locale;
  page?: PageId;
}

const linkClass =
  'inline-flex min-h-[44px] items-center rounded-control px-md text-label-md text-ink-secondary underline-offset-2 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';

const current = (href: string) => (href.split('#')[0] === window.location.pathname ? 'page' : undefined);

/**
 * The foot of every page: the privacy, about and contact pages, and plain links to this page in the languages that have
 * an address of their own, each named in its own language. The language menu changes the language in place; search
 * engines only follow links.
 */
const SiteLinks: React.FC<SiteLinksProps> = ({ t, locale, page }: SiteLinksProps) => (
  <nav aria-label="Kurala.fun" className="md:col-span-12 mt-lg">
    <div className="flex flex-wrap justify-center gap-xs">
      {INFO_IDS.map((id) => {
        const href = pageHref(id, locale);
        return <a key={id} href={href} aria-current={current(href)} className={linkClass}>{t(`${id}.title`)}</a>;
      })}
    </div>
    <div className="flex flex-wrap justify-center gap-xs">
      {PATH_LOCALES.map((code) => {
        const href = page && (code === 'tr' || code === 'en') ? pagePath(page, code) : wheelHref(code);
        return (
          <a key={href} href={href} hrefLang={code} lang={code} aria-current={current(href)} className={linkClass}>
            {page ? `${MESSAGES['lang.name'][code]}: ${MESSAGES[`${page}.title`][code]}` : MESSAGES['lang.name'][code]}
          </a>
        );
      })}
    </div>
  </nav>
);

export default SiteLinks;
