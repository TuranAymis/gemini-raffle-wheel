import React, { useEffect, useRef, useState } from 'react';
import { audioManager } from '../utils/audio';
import { clockText, toMilliseconds, type Duration } from '../utils/countdown';
import { NumberField, cardClass, labelClass, primaryButtonClass, quietButtonClass, type ToolProps } from './shared';

const QUICK_MINUTES = [1, 3, 5, 10, 15, 30] as const;

/** `endsAt` is a clock time: the page may be asleep in the background, and the time left still comes out right. */
type Timer = { state: 'set' } | { state: 'running'; endsAt: number } | { state: 'paused'; left: number } | { state: 'done' };

/** A countdown that says when the time is up. */
const CountdownTool: React.FC<ToolProps> = ({ t, notify, aside }: ToolProps) => {
  const [duration, setDuration] = useState<Duration>({ hours: 0, minutes: 5, seconds: 0 });
  const [timer, setTimer] = useState<Timer>({ state: 'set' });
  const [now, setNow] = useState(() => Date.now());
  const pageTitle = useRef('');

  const current = timer as Timer;
  const running = current.state === 'running';
  const endsAt = current.state === 'running' ? current.endsAt : 0;
  const left =
    current.state === 'running' ? endsAt - now : current.state === 'paused' ? current.left : current.state === 'done' ? 0 : toMilliseconds(duration);
  const clock = clockText(left);

  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const time = Date.now();
      setNow(time);
      if (time < endsAt) return;
      setTimer({ state: 'done' });
      audioManager.playWin();
    };
    const interval = window.setInterval(tick, 200);
    // Coming back to the page shows the right time at once.
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running, endsAt]);

  // The time left is in the title of the tab while it runs; the page's own title comes back afterwards.
  useEffect(() => {
    if (!running) return;
    pageTitle.current = document.title;
    return () => {
      document.title = pageTitle.current;
    };
  }, [running]);
  useEffect(() => {
    if (running) document.title = `${clock} · ${t('countdown.title')}`;
  }, [running, clock, t]);

  const start = (milliseconds: number) => {
    if (milliseconds <= 0) {
      notify({ text: t('countdown.zero'), tone: 'error' });
      return;
    }
    notify(null);
    audioManager.prepare();
    const time = Date.now();
    setNow(time);
    setTimer({ state: 'running', endsAt: time + milliseconds });
  };

  const change = (part: Partial<Duration>) => {
    setDuration((before: Duration) => ({ ...before, ...part }));
    setTimer({ state: 'set' });
  };

  const settable = current.state === 'set' || current.state === 'done';

  return (
    <>
      <div className={`md:col-span-7 self-start space-y-lg ${cardClass}`}>
        <div className="space-y-sm text-center">
          <p
            role="timer"
            aria-label={t('countdown.left')}
            data-testid="countdown-clock"
            className="font-display text-[4rem] font-extrabold leading-none tabular-nums md:text-[6rem]"
          >
            {clock}
          </p>
          <p role="status" data-testid="tool-result" className="min-h-[2rem] font-display text-headline-md text-primary-hover">
            {current.state === 'done' ? t('countdown.done') : ''}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-sm">
          {running ? (
            <button
              type="button"
              onClick={() => setTimer({ state: 'paused', left: Math.max(1, endsAt - Date.now()) })}
              className={primaryButtonClass}
            >
              {t('countdown.pause')}
            </button>
          ) : (
            <button type="button" onClick={() => start(current.state === 'paused' ? left : toMilliseconds(duration))} className={primaryButtonClass}>
              {t(current.state === 'paused' ? 'countdown.resume' : 'countdown.start')}
            </button>
          )}
          <button type="button" onClick={() => setTimer({ state: 'set' })} disabled={current.state === 'set'} className={quietButtonClass}>
            {t('countdown.reset')}
          </button>
        </div>
        {/* A running or paused countdown keeps its time: reset it to set another. */}
        <fieldset disabled={!settable} className="space-y-md">
          <legend className="sr-only">{t('countdown.title')}</legend>
          <div role="group" aria-labelledby="countdown-quick">
            <p id="countdown-quick" className={labelClass}>{t('countdown.quick')}</p>
            <div className="flex flex-wrap gap-xs">
              {QUICK_MINUTES.map((minutes) => (
                <button key={minutes} type="button" onClick={() => change({ hours: 0, minutes, seconds: 0 })} className={quietButtonClass}>
                  {t('countdown.preset', { n: minutes })}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-sm">
            <NumberField id="countdown-hours" label={t('countdown.hours')} value={duration.hours} min={0} max={23} onChange={(hours) => change({ hours })} />
            <NumberField id="countdown-minutes" label={t('countdown.minutes')} value={duration.minutes} min={0} max={59} onChange={(minutes) => change({ minutes })} />
            <NumberField id="countdown-seconds" label={t('countdown.seconds')} value={duration.seconds} min={0} max={59} onChange={(seconds) => change({ seconds })} />
          </div>
        </fieldset>
      </div>
      <div className="md:col-span-5 mt-xl md:mt-0">{aside}</div>
    </>
  );
};

export default CountdownTool;
