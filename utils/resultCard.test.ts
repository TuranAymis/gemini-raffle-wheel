import { describe, expect, it } from 'vitest';
import { fitText, wrapText } from './resultCard';

/** Every character is one unit wide. */
const measure = (text: string) => [...text].length;

describe('the text on the result card', () => {
  it('stays whole when it fits', () => {
    expect(fitText('Ayşe Yılmaz', 11, measure)).toBe('Ayşe Yılmaz');
  });

  it('is cut with "…", never inside a character', () => {
    expect(fitText('Ayşe Yılmaz', 6, measure)).toBe('Ayşe…');
    expect(fitText('🎉🎉🎉🎉', 3, measure)).toBe('🎉🎉…');
  });

  it('breaks a long title between words and cuts what is left on the last line', () => {
    expect(wrapText('Yılbaşı çekilişi', 20, 2, measure)).toEqual(['Yılbaşı çekilişi']);
    expect(wrapText('Yılbaşı çekilişi 2027', 16, 2, measure)).toEqual(['Yılbaşı çekilişi', '2027']);
    expect(wrapText('bir iki üç dört beş', 7, 2, measure)).toEqual(['bir iki', 'üç dör…']);
  });
});
