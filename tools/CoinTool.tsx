import React, { useEffect, useRef, useState } from 'react';
import { formatNumber } from '../i18n';
import { randomBelow } from '../utils/draw';
import { prefersReducedMotion } from '../utils/motion';
import { cardClass, primaryButtonClass, quietButtonClass, type ToolProps } from './shared';

type Side = 'heads' | 'tails';
const FLIP_MS = 900;

const faceClass =
  'absolute inset-0 flex items-center justify-center rounded-full border-[10px] border-double border-amber-700 bg-amber-300 px-md text-center font-display text-headline-md font-extrabold text-amber-950 [backface-visibility:hidden]';

/** A coin: every flip is a new, even choice between two sides. */
const CoinTool: React.FC<ToolProps> = ({ t, locale, aside }: ToolProps) => {
  const [side, setSide] = useState<Side | null>(null);
  const [flipping, setFlipping] = useState(false);
  const [turn, setTurn] = useState(0);
  const [score, setScore] = useState({ heads: 0, tails: 0 });
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flip = () => {
    if (flipping) return;
    const next: Side = randomBelow(2) === 0 ? 'heads' : 'tails';
    const land = () => {
      setSide(next);
      setScore((current) => ({ ...current, [next]: current[next] + 1 }));
      setFlipping(false);
    };
    // Heads faces up at every full turn, tails half a turn later.
    setTurn((current) => (Math.floor(current / 360) + 4) * 360 + (next === 'tails' ? 180 : 0));
    if (prefersReducedMotion()) {
      land();
      return;
    }
    setFlipping(true);
    timer.current = window.setTimeout(land, FLIP_MS);
  };

  const flips = score.heads + score.tails;

  return (
    <>
      <div className={`md:col-span-7 self-start space-y-lg ${cardClass}`}>
        <div className="flex justify-center py-md [perspective:900px]" aria-hidden="true">
          <div
            data-testid="coin"
            className="relative h-48 w-48 [transform-style:preserve-3d] motion-safe:transition-transform motion-safe:ease-out"
            style={{ transform: `rotateX(${turn}deg)`, transitionDuration: `${FLIP_MS}ms` }}
          >
            <span className={faceClass}>{t('coin.heads')}</span>
            <span className={`${faceClass} [transform:rotateX(180deg)]`}>{t('coin.tails')}</span>
          </div>
        </div>
        <p role="status" data-testid="tool-result" className="min-h-[2.5rem] text-center font-display text-headline-lg">
          {!flipping && side ? t(`coin.${side as Side}`) : ''}
        </p>
        <button type="button" onClick={flip} aria-disabled={flipping} className={primaryButtonClass}>{t('coin.flip')}</button>
        <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-sm">
          <p data-testid="coin-score" className="text-body-md text-ink-secondary">
            {t('coin.score', { h: formatNumber(score.heads, locale), n: formatNumber(score.tails, locale) })}
          </p>
          {flips > 0 && (
            <button type="button" onClick={() => setScore({ heads: 0, tails: 0 })} className={quietButtonClass}>{t('coin.reset')}</button>
          )}
        </div>
      </div>
      <div className="md:col-span-5 mt-xl md:mt-0">{aside}</div>
    </>
  );
};

export default CoinTool;
