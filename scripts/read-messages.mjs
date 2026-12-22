// Reads the texts of every language from docs/tasarim/metin-sozlugu.md, the one place they are written.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'tasarim', 'metin-sozlugu.md');

export const LOCALES = ['en', 'tr', 'de', 'es', 'ja', 'zh-CN'];

const cellsOf = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());

/** Every key with its text per language: { "action.clear": { en: "Clear", tr: "Temizle", … }, … } */
export const messages = {};
let header = null;

for (const line of readFileSync(source, 'utf8').split('\n')) {
  if (!line.startsWith('|')) {
    header = null;
    continue;
  }
  const cells = cellsOf(line);
  if (cells[0] === 'key') {
    header = cells.slice(1);
    if (JSON.stringify(header) !== JSON.stringify(LOCALES)) {
      throw new Error(`Unexpected language columns: ${header.join(', ')}`);
    }
    continue;
  }
  if (!header || cells[0].startsWith('---')) continue;

  const [key, ...values] = cells;
  if (values.length !== LOCALES.length) throw new Error(`${key}: expected ${LOCALES.length} languages, got ${values.length}`);
  if (messages[key]) throw new Error(`Duplicate key: ${key}`);
  messages[key] = Object.fromEntries(LOCALES.map((locale, i) => [locale, values[i]]));
}
