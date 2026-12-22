import React, { useEffect, useState, type RefObject } from 'react';
import { formatNumber, type Locale } from '../i18n';
import type { MessageKey } from '../i18n/messages';
import type { DrawResult } from '../utils/draw';
import { canShareFile, shareOrDownload } from '../utils/nativeShare';
import { cardFile } from '../utils/resultCard';

type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

interface DrawResultCardProps {
  t: Translate;
  locale: Locale;
  result: DrawResult | null;
  headingRef: RefObject<HTMLHeadingElement | null>;
  /** The page's own address, written at the bottom of the card. */
  address: string;
  onNotice: (text: string, tone?: 'ok' | 'error') => void;
}

const buttonClass = 'min-h-[44px] rounded-control px-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';

const Places: React.FC<{ heading: string; names: string[]; main?: boolean }> = ({ heading, names, main }) => (
  <div>
    <h3 className="mb-xs text-label-md text-ink-secondary">{heading}</h3>
    <ol className="space-y-xs">
      {names.map((name, index) => (
        <li
          key={index}
          className={`flex items-baseline gap-sm rounded-control px-md py-sm ${main ? 'bg-tint text-ink-tint' : 'bg-surface-muted text-ink'}`}
        >
          <span className="w-6 shrink-0 text-label-md">{index + 1}</span>
          <span className={`min-w-0 break-words font-semibold ${main ? 'text-headline-sm' : ''}`}>{name}</span>
        </li>
      ))}
    </ol>
  </div>
);

/** The winners and reserves, and the picture of them that can be shared. The picture is made in this browser. */
const DrawResultCard: React.FC<DrawResultCardProps> = ({ t, locale, result, headingRef, address, onNotice }) => {
  // Made as soon as there is a result: a phone's share sheet opens only right after the tap.
  const [card, setCard] = useState<{ file: File; url: string } | null>(null);
  const [failed, setFailed] = useState(false);

  const title = result ? result.title || t('draw.result') : '';
  const date = result ? new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short' }).format(new Date(result.at)) : '';
  const people = result ? t('draw.count', { n: formatNumber(result.people, locale) }) : '';

  useEffect(() => {
    setCard(null);
    setFailed(false);
    if (!result) return;
    let cancelled = false;
    let url = '';
    cardFile(
      {
        brand: t('app.name'),
        title,
        details: [date, people],
        sections: [
          { heading: t('draw.winners'), names: result.winners },
          { heading: t('draw.reserves'), names: result.reserves },
        ],
        footer: address,
      },
      `kurala-${new Date(result.at).toISOString().slice(0, 10)}.png`
    )
      .then((file) => {
        if (cancelled) return;
        url = URL.createObjectURL(file);
        setCard({ file, url });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [result, locale]);

  const copyText = async () => {
    if (!result) return;
    const list = (heading: string, names: string[]) =>
      names.length > 0 ? ['', `${heading}:`, ...names.map((name, index) => `${index + 1}. ${name}`)] : [];
    const text = [
      title,
      date,
      people,
      ...list(t('draw.winners'), result.winners),
      ...list(t('draw.reserves'), result.reserves),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      onNotice(t('result.copied'));
    } catch {
      onNotice(t('draw.copyFailed'), 'error');
    }
  };

  return (
    <section aria-labelledby="draw-result" className="rounded-card border border-line-subtle bg-surface p-md md:p-lg md:shadow-1">
      <h2 id="draw-result" ref={headingRef} tabIndex={-1} className="scroll-mt-md font-display text-headline-md focus:outline-none">
        {t('draw.result')}
      </h2>

      {!result ? (
        <p className="mt-sm rounded-card border border-dashed border-line-control p-lg text-center text-body-md text-ink-secondary">{t('draw.resultEmpty')}</p>
      ) : (
        <div className="mt-xs space-y-md">
          <div>
            {result.title && <p className="break-words text-headline-sm">{result.title}</p>}
            <p className="text-body-sm text-ink-secondary">{date}</p>
            <p className="text-body-sm text-ink-secondary">{people}</p>
          </div>
          <div className="space-y-md" role="status" data-testid="draw-places">
            <Places heading={t('draw.winners')} names={result.winners} main />
            {result.reserves.length > 0 && <Places heading={t('draw.reserves')} names={result.reserves} />}
          </div>

          {card && (
            <img src={card.url} alt={t('draw.cardAlt')} className="mx-auto max-h-80 rounded-control border border-line-subtle" />
          )}
          {failed && <p className="text-body-sm text-warning">{t('draw.cardFailed')}</p>}
          <div className="grid gap-sm">
            {!failed && (
              <button
                type="button"
                disabled={!card}
                onClick={() => card && void shareOrDownload(card.file, title)}
                className={`${buttonClass} bg-primary text-ink-on-primary hover:bg-primary-hover disabled:opacity-50`}
              >
                {t(card && canShareFile(card.file) ? 'draw.shareCard' : 'draw.downloadCard')}
              </button>
            )}
            <button type="button" onClick={() => void copyText()} className={`${buttonClass} border border-line-control text-ink hover:bg-primary/10`}>
              {t('draw.copyText')}
            </button>
          </div>
          <p className="text-label-sm text-ink-secondary">{t('draw.cardNote')}</p>
        </div>
      )}
    </section>
  );
};

export default DrawResultCard;
