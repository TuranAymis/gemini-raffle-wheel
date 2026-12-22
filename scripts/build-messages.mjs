// Builds i18n/messages.ts from docs/tasarim/metin-sozlugu.md, so the copy is written once.
// Run with: npm run i18n
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES, messages } from './read-messages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, 'i18n', 'messages.ts');

const body = Object.entries(messages)
  .map(([key, values]) => {
    const fields = LOCALES.map((locale) => `    ${JSON.stringify(locale)}: ${JSON.stringify(values[locale])},`);
    return `  ${JSON.stringify(key)}: {\n${fields.join('\n')}\n  },`;
  })
  .join('\n');

writeFileSync(
  target,
  `// Generated from docs/tasarim/metin-sozlugu.md by scripts/build-messages.mjs. Do not edit by hand.\n` +
    `export const MESSAGES = {\n${body}\n} as const;\n\n` +
    `export type MessageKey = keyof typeof MESSAGES;\n`
);
console.log(`Wrote ${Object.keys(messages).length} keys to i18n/messages.ts`);
