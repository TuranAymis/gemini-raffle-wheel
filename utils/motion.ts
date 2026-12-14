/**
 * Motion rules from the design system (section 6). Apart from `prefersReducedMotion`, the functions are pure,
 * so the rules are checked without a browser. The pointer is at 3 o'clock and the slices run clockwise from it.
 */

/** Spin easing: a strong slow-down at the end. */
export const SPIN_EASE = [0.17, 0.67, 0.12, 0.99] as const;
/** With reduced motion the slow-down is simpler. */
export const SPIN_EASE_REDUCED = [0.25, 0.1, 0.25, 1] as const;

/** Pointer flick at a slice boundary. */
export const POINTER_FLICK_DEGREES = 8;
export const POINTER_FLICK_MS = 120;

/** The confetti burst after a result. */
export const CONFETTI_MS = 1200;

/** A cubic-bezier easing curve (x1, y1, x2, y2): maps progress 0..1 to eased progress. */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number {
  const sample = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    // Find the curve parameter t for this x by bisection.
    let low = 0;
    let high = 1;
    for (let i = 0; i < 40; i++) {
      const middle = (low + high) / 2;
      if (sample(x1, x2, middle) < x) low = middle;
      else high = middle;
    }
    return sample(y1, y2, (low + high) / 2);
  };
}

/** How long one spin lasts: 4.0–5.0 s, or 1.5 s with reduced motion. `random` is a number from 0 to 1. */
export function spinDuration(reduced: boolean, random: number): number {
  return reduced ? 1500 : 4000 + random * 1000;
}

/**
 * The rotation a spin will stop at, chosen before the wheel moves: some full turns, then a random angle.
 * `random` is a number from 0 to 1.
 */
export function targetRotation(from: number, reduced: boolean, random: number): number {
  const turns = reduced ? 2 : 5;
  return from + (turns + random) * 2 * Math.PI;
}

/** The slice under the pointer for a wheel of `count` slices rotated by `rotation` radians. */
export function sliceAtPointer(rotation: number, count: number): number {
  if (count < 1) return 0;
  const full = 2 * Math.PI;
  const angle = (full - (rotation % full)) % full;
  return Math.floor((angle / full) * count) % count;
}

/** The pointer's extra angle, in degrees, `elapsed` ms after it crossed a slice boundary (ease-out). */
export function pointerFlick(elapsed: number, reduced: boolean): number {
  if (reduced || elapsed < 0 || elapsed >= POINTER_FLICK_MS) return 0;
  return POINTER_FLICK_DEGREES * (1 - elapsed / POINTER_FLICK_MS) ** 2;
}

/** True when the system asks for less motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
