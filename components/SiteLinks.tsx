import React from 'react';
import { DRAW_PATHS, PATH_LOCALES } from '../i18n';
import { MESSAGES } from '../i18n/messages';

/** Every page that has an address of its own, each named in its own language. */
const LINKS = [
  ...PATH_LOCALES.map((code) => ({ code, href: `/${code}/`, label: MESSAGES['lang.name'][code] })),
  ...(['tr', 'en'] as const).map((code) => ({ code, href: DRAW_PATHS[code], label: MESSAGES['draw.title'][code] })),
];

/**
 * Plain links to the pages that have an address of their own. The language menu changes the language in place; search
 * engines only follow links, and without these no page leads to another.
 */
const SiteLinks: React.FC = () => (
  <nav aria-label="Kurala.fun" className="md:col-span-12 mt-lg flex flex-wrap justify-center gap-xs">
    {LINKS.map(({ code, href, label }) => (
      <a
        key={href}
        href={href}
        hrefLang={code}
        lang={code}
        aria-current={href === window.location.pathname ? 'page' : undefined}
        className="inline-flex min-h-[44px] items-center rounded-control px-md text-label-md text-ink-secondary underline-offset-2 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        {label}
      </a>
    ))}
  </nav>
);

export default SiteLinks;
