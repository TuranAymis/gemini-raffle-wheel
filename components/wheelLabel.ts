/**
 * Slice label rules from docs/tasarim/tasarim-sistemi.md, section 3.3. Kept as plain functions so they can be
 * tested without a canvas: the caller passes the text measure (ctx.measureText) and the wheel geometry.
 */

export const ELLIPSIS = '…';

/**
 * The label, shortened with "…" when it does not fit in `maxWidth` (in the units `measure` returns).
 * A label that fits is returned whole. Returns '' when not even the ellipsis fits.
 */
export function fitLabel(label: string, maxWidth: number, measure: (text: string) => number): string {
  if (measure(label) <= maxWidth) return label;
  for (let end = label.length - 1; end > 0; end--) {
    const candidate = label.slice(0, end).trimEnd() + ELLIPSIS;
    if (measure(candidate) <= maxWidth) return candidate;
  }
  return measure(ELLIPSIS) <= maxWidth ? ELLIPSIS : '';
}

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
