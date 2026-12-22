import React, { useState } from 'react';
import type { Locale } from '../i18n';
import type { MessageKey } from '../i18n/messages';
import type { Theme } from '../theme/tokens';
import { clampWhole } from '../utils/numbers';

export type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

/** A short message at the bottom of the page. With `restore` it offers to take the change back. */
export interface Notice {
  text: string;
  tone: 'ok' | 'error';
  restore?: () => void;
}

/** What the page gives every tool: its texts, the page's message line and the text that stands beside a tool with one column. */
export interface ToolProps {
  t: Translate;
  locale: Locale;
  theme: Theme;
  notify: (notice: Notice | null) => void;
  aside: React.ReactNode;
  /** The address of this page, without the protocol, as a result card shows it. */
  address: string;
}

export const fieldClass =
  'w-full rounded-control border border-line-control bg-surface px-md text-body-md text-ink placeholder:text-ink-secondary disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';
export const labelClass = 'mb-xs block text-label-md text-ink';
export const quietButtonClass =
  'min-h-[44px] rounded-control border border-line-control bg-surface px-md text-label-md text-ink hover:bg-primary/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';
export const primaryButtonClass =
  'min-h-[48px] w-full rounded-control bg-primary px-lg font-semibold text-ink-on-primary hover:bg-primary-hover disabled:opacity-60 motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-out motion-safe:active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';
export const cardClass = 'rounded-card border border-line-subtle bg-surface p-md md:p-lg md:shadow-1';
export const linkClass =
  'inline-flex min-h-[44px] items-center rounded-control text-label-md text-primary-hover underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';

interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

/** A whole number. The field may be empty while typing; leaving it puts a number within the limits back. */
export const NumberField: React.FC<NumberFieldProps> = ({ id, label, value, min, max, onChange }: NumberFieldProps) => {
  const [typed, setTyped] = useState<string | null>(null);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input
        id={id}
        type="number"
        // The number keypad of an iPhone has no minus sign.
        inputMode={min < 0 ? undefined : 'numeric'}
        min={min}
        max={max}
        value={typed ?? value}
        onChange={(event) => {
          setTyped(event.target.value);
          if (event.target.value !== '') onChange(clampWhole(Number(event.target.value), min, max));
        }}
        onBlur={() => setTyped(null)}
        className={`${fieldClass} min-h-[48px]`}
      />
    </div>
  );
};

interface ChoiceChipsProps<T extends string> {
  name: string;
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** One choice out of a few, as a row of buttons that wraps on a phone. */
export const ChoiceChips = <T extends string>({ name, label, options, value, onChange }: ChoiceChipsProps<T>) => (
  <>
    <legend className="sr-only">{label}</legend>
    <p aria-hidden="true" className={labelClass}>{label}</p>
    <div className="flex flex-wrap gap-xs">
      {options.map((option) => (
        <label key={option.value} className="relative">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <span className="flex min-h-[44px] items-center rounded-control border border-line-control bg-surface px-md text-label-md peer-checked:border-primary peer-checked:bg-primary peer-checked:text-ink-on-primary peer-disabled:opacity-60 peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface">
            {option.label}
          </span>
        </label>
      ))}
    </div>
  </>
);
