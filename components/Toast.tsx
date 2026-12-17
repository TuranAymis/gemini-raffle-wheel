import React, { useEffect, useRef } from 'react';

export interface ToastProps {
  /** A new value for every message shown, also when the text repeats: it starts the timer again. */
  message: object;
  text: string;
  tone: 'ok' | 'error';
  closeLabel: string;
  onClose: () => void;
  /** An offer to take the change back. */
  action?: { label: string; run: () => void };
}

const DELAY = { ok: 4000, error: 6000, action: 5000 };

/**
 * A short message at the bottom of the screen. It closes by itself, but not while the pointer is over it or the
 * keyboard focus is inside it: someone is still reading it or reaching for its button. It is above the windows (z-50),
 * whose backdrop would otherwise blur it and take its clicks.
 */
const Toast: React.FC<ToastProps> = ({ message, text, tone, closeLabel, onClose, action }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const delay = action ? DELAY.action : DELAY[tone];

  useEffect(() => {
    let timer = window.setTimeout(function close() {
      if (ref.current?.matches(':hover, :focus-within')) timer = window.setTimeout(close, 1000);
      else onCloseRef.current();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [message, delay]);

  return (
    <div
      ref={ref}
      role={tone === 'error' ? 'alert' : 'status'}
      className={`fixed bottom-24 md:bottom-md right-md left-md md:left-auto md:w-[380px] z-[60] rounded-card bg-surface shadow-3 border-l-4 px-md py-sm text-body-sm ${
        tone === 'error' ? 'border-error' : 'border-success'
      }`}
    >
      <div className="flex items-start gap-sm">
        {/* The shape tells success from error, so color is not the only signal. */}
        <svg
          aria-hidden="true"
          data-testid={`toast-icon-${tone}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-5 w-5 shrink-0 ${tone === 'error' ? 'text-error' : 'text-success'}`}
        >
          <circle cx="10" cy="10" r="8" />
          <path d={tone === 'error' ? 'M10 6v5M10 14h.01' : 'm6.5 10.5 2.5 2.5 4.5-5'} />
        </svg>
        <span className="min-w-0 flex-1">{text}</span>
        {action && (
          <button
            type="button"
            onClick={action.run}
            className="min-w-[44px] min-h-[44px] -my-sm shrink-0 rounded-control px-sm font-semibold text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {action.label}
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="min-w-[44px] min-h-[44px] -my-sm -mr-sm shrink-0 rounded-control text-ink-secondary hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default Toast;
