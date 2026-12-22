import { describe, expect, it } from 'vitest';
import { ELLIPSIS, fitLabel, labelFontSize, labelInnerRadius, labelPlacement } from './wheelLabel';

// A fake measure: every character is 10 units wide.
const measure = (text: string) => text.length * 10;

describe('fitLabel', () => {
  it('returns a label that fits unchanged', () => {
    expect(fitLabel('Pizza', 50, measure)).toBe('Pizza');
    expect(fitLabel('Pizza', 60, measure)).toBe('Pizza');
  });

  it('ends a long label with the single ellipsis character, not three dots', () => {
    const out = fitLabel('Central Park Restaurant', 100, measure);
    expect(out.endsWith(ELLIPSIS)).toBe(true);
    expect(out.endsWith('..')).toBe(false);
    expect(out).toBe('Central P…');
    expect(measure(out)).toBeLessThanOrEqual(100);
  });

  it('cuts at the widest prefix that still fits, and drops a space that would sit before the ellipsis', () => {
    expect(fitLabel('Sushi Bar', 50, measure)).toBe('Sush…');
    expect(fitLabel('Ali Veli', 60, measure)).toBe('Ali V…');
    expect(fitLabel('Ali Veli', 50, measure)).toBe('Ali…');
  });

  it('never cuts a character in half: an emoji stays whole or goes', () => {
    expect(fitLabel('😀abc', 30, measure)).toBe('😀…');
    expect(fitLabel('😀abc', 20, measure)).toBe('…');
  });

  it('keeps only the ellipsis when nothing else fits, and returns nothing when not even that fits', () => {
    expect(fitLabel('Pizza', 10, measure)).toBe(ELLIPSIS);
    expect(fitLabel('Pizza', 5, measure)).toBe('');
  });

  it('never returns a label wider than the space it was given', () => {
    for (let width = 0; width <= 200; width += 7) {
      const out = fitLabel('Kurala ile çarkı döndür', width, measure);
      expect(measure(out), `width ${width}`).toBeLessThanOrEqual(width);
    }
  });
});

describe('labelPlacement', () => {
  const angles = Array.from({ length: 360 }, (_, i) => (i * Math.PI) / 180);

  it('reads left to right for every slice position', () => {
    for (const angle of angles) {
      const { rotation } = labelPlacement(angle, 100);
      expect(Math.cos(rotation), `angle ${angle}`).toBeGreaterThanOrEqual(-1e-12);
    }
  });

  it('keeps the text on its own slice, on the side of the slice middle', () => {
    for (const angle of angles) {
      const { rotation, anchor } = labelPlacement(angle, 100);
      const x = anchor * Math.cos(rotation);
      const y = anchor * Math.sin(rotation);
      const dot = x * Math.cos(angle) + y * Math.sin(angle);
      expect(dot, `angle ${angle}`).toBeGreaterThan(0);
    }
  });

  it('turns only the left-half labels, and aligns them to match', () => {
    expect(labelPlacement(0, 100)).toEqual({ rotation: 0, align: 'right', anchor: 100 });
    const flipped = labelPlacement(Math.PI, 100);
    expect(flipped.align).toBe('left');
    expect(flipped.anchor).toBe(-100);
    expect(flipped.rotation).toBeCloseTo(2 * Math.PI, 10);
  });
});

describe('labels on narrow slices', () => {
  it('get smaller with more slices, but never below 12', () => {
    expect([1, 20, 21, 30, 31, 250].map(labelFontSize)).toEqual([16, 16, 14, 14, 12, 12]);
  });

  it('stop where the slice is as wide as the letters, so they stay on their own slice', () => {
    for (let slices = 2; slices <= 60; slices++) {
      const angle = (2 * Math.PI) / slices;
      const size = labelFontSize(slices);
      const inner = labelInnerRadius(40, size, angle);
      expect(inner).toBeGreaterThanOrEqual(40);
      expect(inner * angle, `${slices} slices`).toBeGreaterThanOrEqual(size * 0.8 - 1e-9);
    }
  });
});
