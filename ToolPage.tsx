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
import { AD_GAP } from './ads/distance';
import { Faq, GuideSection, GuideSections } from './components/PageGuide';
import { guideIn, type Guide } from './guides';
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

/** The tools with nothing of their own in the second column of a wide screen: the page's text stands there. */
const ONE_COLUMN: ReadonlySet<PageId> = new Set<ToolId>(['coin', 'number', 'dice', 'love', 'rps', 'countdown']);

/** The numbered texts of a page, or of `list` for the ready-made lists, as many as the dictionary has. */
function numbered(page: PageId | 'list', part: 'how' | 'q'): number[] {
  const found: number[] = [];
  while (`${page}.${part}${found.length + 1}` in MESSAGES) found.push(found.length + 1);
  return found;
}

/** A tool, a ready-made list or a text about the site, with an address of its own: the page around it is the same for all of them. */
const ToolPage: React.FC<{ page: PageId; guide: Guide | null }> = ({ page, guide }: { page: PageId; guide: Guide | null }) => {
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

  const text = isInfoPage(page) ? null : guideIn(guide, locale);
  // In the languages without a text of its own a ready-made list shows the questions all lists share.
  const shared = isListPage(page) ? (text ? null : 'list') : page;
  const questions = [
    ...(shared ? numbered(shared, 'q').map((n) => ({ q: t(`${shared}.q${n}` as MessageKey), a: t(`${shared}.a${n}` as MessageKey) })) : []),
    ...(text?.faq ?? []),
  ];
  const faq = (className: string) => <Faq title={t('draw.faqTitle')} items={questions} className={className} />;

  const oneColumn = ONE_COLUMN.has(page);
  const steps = numbered(page, 'how');
  const sections = text
    ? text.sections.slice(oneColumn ? 1 : 0)
    : steps.length > 0
      ? [{ title: t('draw.howTitle'), body: [{ steps: steps.map((n) => own(`how${n}`)) }] }]
      : [];

  const toolProps: ToolProps = {
    t,
    locale,
    theme,
    notify: setNotice,
    address: `${window.location.host}${pagePath(page, locale === 'tr' ? 'tr' : 'en')}`,
    aside: text ? <GuideSection section={text.sections[0]!} /> : faq(''),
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

            {sections.length > 0 && <GuideSections sections={sections} />}
            {text && (
              <div className="md:col-span-12 mt-xl md:mt-lg">
                <AdSlot key={`content-${consent}`} placement="content" t={t} consent={consent} />
              </div>
            )}

            {(text || !oneColumn) && faq('md:col-span-12 mt-xl md:mt-lg')}
            <div className={`md:col-span-12 ${text ? 'mt-xl md:mt-lg' : AD_GAP}`}>
              <AdSlot key={`foot-${consent}`} placement="footer" t={t} consent={consent} />
            </div>

            {/* Text again between the ad and the links below. */}
            <section aria-labelledby="privacy-heading" className="md:col-span-12 mt-xl md:mt-lg rounded-card bg-surface-muted p-lg">
              <h2 id="privacy-heading" className="font-display text-headline-sm mb-xs">{t('privacy.badge')}</h2>
              <p className="text-body-sm text-ink-secondary">{t('privacy.card')}</p>
            </section>

            <ToolLinks t={t} locale={locale} />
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
