import { describe, expect, it } from 'vitest';
import {
  POINTER_FLICK_DEGREES,
  POINTER_FLICK_MS,
  SPIN_EASE,
  SPIN_EASE_REDUCED,
  cubicBezier,
  pointerFlick,
  sliceAtPointer,
  spinDuration,
  targetRotation,
} from './motion';

const TURN = 2 * Math.PI;

describe('spin duration', () => {
  it('is 1.5 s with reduced motion, whatever the random number', () => {
    expect(spinDuration(true, 0)).toBe(1500);
    expect(spinDuration(true, 0.99)).toBe(1500);
  });

  it('is between 4.0 and 5.0 s otherwise', () => {
    expect(spinDuration(false, 0)).toBe(4000);
    expect(spinDuration(false, 0.5)).toBe(4500);
    expect(spinDuration(false, 0.999)).toBeLessThan(5000);
  });
});

describe('easing', () => {
  it.each([SPIN_EASE, SPIN_EASE_REDUCED])('goes from 0 to 1 and never back (%s, %s, %s, %s)', (...curve) => {
    const ease = cubicBezier(...(curve as [number, number, number, number]));
    expect(ease(0)).toBe(0);
    expect(ease(1)).toBe(1);
    let last = 0;
    for (let i = 1; i <= 200; i++) {
      const value = ease(i / 200);
      expect(value).toBeGreaterThanOrEqual(last);
      last = value;
    }
  });

  it('covers most of the way early, leaving a long slow-down', () => {
    expect(cubicBezier(...SPIN_EASE)(0.25)).toBeGreaterThan(0.5);
  });
});

describe('target rotation', () => {
  it('adds five turns and a random angle', () => {
    expect(targetRotation(1, false, 0)).toBeCloseTo(1 + 5 * TURN);
    expect(targetRotation(1, false, 0.5)).toBeCloseTo(1 + 5.5 * TURN);
  });

  it('turns less with reduced motion', () => {
    expect(targetRotation(0, true, 0.5)).toBeCloseTo(2.5 * TURN);
  });
});

describe('slice at the pointer', () => {
  it('follows the wheel as it turns clockwise', () => {
    expect(sliceAtPointer(0, 4)).toBe(0);
    expect(sliceAtPointer(Math.PI / 4, 4)).toBe(3);
    expect(sliceAtPointer(Math.PI, 4)).toBe(2);
    expect(sliceAtPointer(TURN - Math.PI / 4, 4)).toBe(0);
    expect(sliceAtPointer(7 * TURN + Math.PI, 4)).toBe(2);
  });

  it('is always a slice of the wheel', () => {
    for (let count = 1; count <= 100; count += 3) {
      for (let rotation = 0; rotation < 40; rotation += 0.37) {
        const slice = sliceAtPointer(rotation, count);
        expect(slice).toBeGreaterThanOrEqual(0);
        expect(slice).toBeLessThan(count);
      }
    }
  });

  it('is 0 for an empty wheel', () => {
    expect(sliceAtPointer(3, 0)).toBe(0);
  });
});

describe('pointer flick', () => {
  it('is 8 degrees at the boundary and gone after 120 ms', () => {
    expect(pointerFlick(0, false)).toBe(POINTER_FLICK_DEGREES);
    expect(pointerFlick(60, false)).toBeGreaterThan(0);
    expect(pointerFlick(60, false)).toBeLessThan(POINTER_FLICK_DEGREES / 2);
    expect(pointerFlick(POINTER_FLICK_MS, false)).toBe(0);
  });

  it('is never there with reduced motion', () => {
    expect(pointerFlick(0, true)).toBe(0);
  });
});
