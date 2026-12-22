/**
 * Slice label rules from docs/tasarim/tasarim-sistemi.md, section 3.3. Kept as plain functions so they can be
 * tested without a canvas: the caller passes the text measure (ctx.measureText) and the wheel geometry.
 */

export const ELLIPSIS = '…';

/** User-perceived characters, so an emoji or accented letter is never cut in half. */
const graphemes = (text: string): string[] =>
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (part) => part.segment)
    : Array.from(text);

/**
 * The label, shortened with "…" when it does not fit in `maxWidth` (in the units `measure` returns).
 * A label that fits is returned whole. Cuts only between characters. Returns '' when not even the ellipsis fits.
 */
export function fitLabel(label: string, maxWidth: number, measure: (text: string) => number): string {
  if (measure(label) <= maxWidth) return label;
  const parts = graphemes(label);
  for (let end = parts.length - 1; end > 0; end--) {
    const candidate = parts.slice(0, end).join('').trimEnd() + ELLIPSIS;
    if (measure(candidate) <= maxWidth) return candidate;
  }
  return measure(ELLIPSIS) <= maxWidth ? ELLIPSIS : '';
}

/** The label size for a number of slices, in canvas pixels: from 16 down to 12, never smaller. */
export const labelFontSize = (slices: number): number => (slices > 30 ? 12 : slices > 20 ? 14 : 16);

/**
 * How near the center a label may reach: to the hub, or, on narrow slices, to where the slice is just as wide as the
 * letters are high. Closer in, the text would run over the neighbors.
 */
export const labelInnerRadius = (hubRadius: number, fontSize: number, sliceAngle: number): number =>
  Math.max(hubRadius, (fontSize * 0.8) / sliceAngle);

export interface LabelPlacement {
  /** Canvas rotation, in radians, applied before the text is drawn. */
  rotation: number;
  /** Text alignment at the anchor. */
  align: 'left' | 'right';
  /** Distance along the rotated x-axis where the text is anchored. Negative when the text is flipped. */
  anchor: number;
}

/**
 * Where and how a slice label is drawn. `midAngle` is the slice's middle, in radians from the 3 o'clock axis;
 * `distance` is how far from the center the label's outer edge sits. On the left half of the wheel the text would
 * read upside down, so it is turned 180° there and anchored on the other side of the axis: it still sits on its own
 * slice, and it reads left to right.
 */
export function labelPlacement(midAngle: number, distance: number): LabelPlacement {
  if (Math.cos(midAngle) < 0) {
    return { rotation: midAngle + Math.PI, align: 'left', anchor: -distance };
  }
  return { rotation: midAngle, align: 'right', anchor: distance };
}
