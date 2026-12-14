import { describe, expect, it } from 'vitest';
import { MAX_OPTIONS } from './options';
import { applyUndo } from './undo';

describe('applyUndo', () => {
  it('brings a cleared list back', () => {
    expect(applyUndo([], { kind: 'clear', names: ['Ada', 'Bo'] })).toEqual(['Ada', 'Bo']);
  });

  it('keeps names added after a clear, without repeating any', () => {
    expect(applyUndo(['bo', 'Cy'], { kind: 'clear', names: ['Ada', 'Bo'] })).toEqual(['Ada', 'Bo', 'Cy']);
  });

  it('puts a removed name back where it was', () => {
    expect(applyUndo(['Ada', 'Cy'], { kind: 'remove', name: 'Bo', index: 1 })).toEqual(['Ada', 'Bo', 'Cy']);
  });

  it('appends when the list has become shorter than the old position', () => {
    expect(applyUndo(['Ada'], { kind: 'remove', name: 'Bo', index: 5 })).toEqual(['Ada', 'Bo']);
  });

  it('leaves the list alone when the name is already back', () => {
    expect(applyUndo(['Ada', 'Bo'], { kind: 'remove', name: 'Bo', index: 0 })).toEqual(['Ada', 'Bo']);
  });

  it('does not grow a full list', () => {
    const full = Array.from({ length: MAX_OPTIONS }, (_, i) => `n${i}`);
    expect(applyUndo(full, { kind: 'remove', name: 'Bo', index: 0 })).toEqual(full);
  });
});
