import { describe, expect, it } from 'vitest';
import { clockText, toMilliseconds } from './countdown';

describe('clockText', () => {
  it('shows minutes and seconds, and hours only when there are any', () => {
    expect(clockText(5_000)).toBe('0:05');
    expect(clockText(299_000)).toBe('4:59');
    expect(clockText(3_600_000)).toBe('1:00:00');
    expect(clockText(86_399_000)).toBe('23:59:59');
  });

  it('reaches 0:00 only when the time is up', () => {
    expect(clockText(1)).toBe('0:01');
    expect(clockText(0)).toBe('0:00');
    expect(clockText(-400)).toBe('0:00');
  });
});

it('toMilliseconds adds the three fields up', () => {
  expect(toMilliseconds({ hours: 1, minutes: 2, seconds: 3 })).toBe(3_723_000);
});
