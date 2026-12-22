import React, { useEffect, useState } from 'react';
import {
  applyLocale,
  isInfoPage,
  isListPage,
  pageHref,
  pagePath,
  saveLocale,
  startingPageLocale,
  translate,
  wheelHref,
  type Locale,
  type PageId,
  type ToolId,
} from './i18n';
import { MESSAGES, type MessageKey } from './i18n/messages';
import { applyTheme, initialTheme, saveTheme, type Theme } from './theme/tokens';
import TopBar, { navClass } from './components/TopBar';
import InfoArticle from './components/InfoArticle';
import AdSlot from './components/AdSlot';
import ConsentBanner from './components/ConsentBanner';
import SiteLinks from './components/SiteLinks';
import Toast from './components/Toast';
import ToolLinks from './components/ToolLinks';
import { ADSENSE_ENABLED } from './ads/config';
import { readConsent, writeConsent, type Consent } from './ads/consent';
import { linkClass, type Notice, type ToolProps, type Translate } from './tools/shared';
import CoinTool from './tools/CoinTool';
import CookTool from './tools/CookTool';
import CountdownTool from './tools/CountdownTool';
import DiceTool from './tools/DiceTool';
import DrawTool from './tools/DrawTool';
import ListTool from './tools/ListTool';
import LoveTool from './tools/LoveTool';
import NumberTool from './tools/NumberTool';
import RpsTool from './tools/RpsTool';
import YesNoTool from './tools/YesNoTool';

const TOOLS: Record<ToolId, React.FC<ToolProps>> = {
  draw: DrawTool,
  coin: CoinTool,
  cook: CookTool,
  number: NumberTool,
  dice: DiceTool,
  yesno: YesNoTool,
  love: LoveTool,
  rps: RpsTool,
  countdown: CountdownTool,
};

/** The numbered texts of a page, or of `list` for the ready-made lists, e.g. `draw.how1`, `draw.how2`, as many as the dictionary has. */
function numbered(page: PageId | 'list', part: 'how' | 'q'): number[] {
  const found: number[] = [];
  while (`${page}.${part}${found.length + 1}` in MESSAGES) found.push(found.length + 1);
  return found;
}

/** A tool, a ready-made list or a text about the site, with an address of its own: the page around it is the same for all of them. */
const ToolPage: React.FC<{ page: PageId }> = ({ page }: { page: PageId }) => {
  const [locale, setLocale] = useState<Locale>(() => startingPageLocale(window.location.pathname, window.location.hash));
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [notice, setNotice] = useState<Notice | null>(null);
  const t: Translate = (key, vars) => translate(locale, key, vars);
  const own = (name: string) => t(`${page}.${name}` as MessageKey);

  const [consent, setConsent] = useState<Consent | null>(readConsent);
  const answerConsent = (answer: Consent) => {
    writeConsent(answer);
    setConsent(answer);
  };

  useEffect(() => {
    applyLocale(locale);
    saveLocale(locale);
  }, [locale]);

  /** The address follows the language, so reloading the page keeps it. */
  const changeLocale = (next: Locale) => {
    setLocale(next);
    window.history.replaceState(null, '', pageHref(page, next));
    document.title = `${translate(next, `${page}.title`)} | ${translate(next, 'app.name')}`;
  };

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  // The ready-made lists share their questions.
  const faq = isListPage(page) ? 'list' : page;
  const steps = numbered(page, 'how');

  const toolProps: ToolProps = {
    t,
    locale,
    theme,
    notify: setNotice,
    address: `${window.location.host}${pagePath(page, locale === 'tr' ? 'tr' : 'en')}`,
    ad: <AdSlot key={`side-${consent}`} placement="sidebar" t={t} consent={consent} />,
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
        <a href={pageHref(page, locale)} aria-current="page" className={navClass}>{t(page === 'draw' ? 'draw.nav' : `${page}.title`)}</a>
      </TopBar>

      <main className="mx-auto w-full max-w-6xl flex-1 px-md py-lg md:px-lg md:py-xl md:grid md:grid-cols-12 md:gap-lg">
        <div className="md:col-span-12 mb-lg md:mb-0">
          <h1 className="font-display text-headline-lg">{own('title')}</h1>
          {!isInfoPage(page) && <p className="mt-xs max-w-3xl text-body-lg text-ink-secondary">{own('intro')}</p>}
          <a href={wheelHref(locale)} className={linkClass}>{t(page === 'draw' ? 'draw.toWheel' : 'tools.toWheel')} →</a>
        </div>

        {isInfoPage(page) ? (
          <InfoArticle page={page} locale={locale} />
        ) : (
          <>
            {isListPage(page) ? <ListTool page={page} {...toolProps} /> : React.createElement(TOOLS[page], toolProps)}

            {steps.length > 0 && (
              <section aria-labelledby="tool-how" className="md:col-span-5 mt-xl md:mt-lg">
                <h2 id="tool-how" className="font-display text-headline-md mb-sm">{t('draw.howTitle')}</h2>
                <ol className="list-decimal space-y-sm pl-lg text-body-md text-ink-secondary">
                  {steps.map((n) => <li key={n}>{own(`how${n}`)}</li>)}
                </ol>
              </section>
            )}

            <section aria-labelledby="tool-faq" className={`mt-xl md:mt-lg ${steps.length > 0 ? 'md:col-span-7' : 'md:col-span-12'}`}>
              <h2 id="tool-faq" className="font-display text-headline-md mb-sm">{t('draw.faqTitle')}</h2>
              <div className="max-w-3xl space-y-md">
                {numbered(faq, 'q').map((n) => (
                  <div key={n}>
                    <h3 className="font-semibold text-body-md">{t(`${faq}.q${n}` as MessageKey)}</h3>
                    <p className="text-body-md text-ink-secondary">{t(`${faq}.a${n}` as MessageKey)}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="md:col-span-12 mt-xl md:mt-lg">
              <AdSlot key={`foot-${consent}`} placement="footer" t={t} consent={consent} />
            </div>

            <ToolLinks t={t} locale={locale} />

            <section aria-labelledby="privacy-heading" className="md:col-span-12 mt-xl md:mt-lg rounded-card bg-surface-muted p-lg">
              <h2 id="privacy-heading" className="font-display text-headline-sm mb-xs">{t('privacy.badge')}</h2>
              <p className="text-body-sm text-ink-secondary">{t('privacy.card')}</p>
            </section>
          </>
        )}

        <SiteLinks t={t} locale={locale} page={page} />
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

export default ToolPage;
