import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TOKENS, type Theme } from './tokens';
import { contrastRatio } from '../utils/contrast';

// docs/tasarim/tasarim-sistemi.md, section 5 and 8: an input sits on bg-surface, not on the muted background, and the
// control border (border-control) must reach 3:1 against the surface behind it. The muted dark surface (#273449) gives
// 2.64:1, so a control on it fails; these checks keep that from coming back.

const ROOT = join(__dirname, '..');
const SOURCES = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (name === 'node_modules' || name === 'dist' || name.startsWith('.')) return [];
    if (statSync(path).isDirectory()) return SOURCES(path);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });

describe('controls and their surfaces', () => {
  const files = [...SOURCES(join(ROOT, 'components')), join(ROOT, 'App.tsx')];

  it('no control draws its border on a muted surface', () => {
    const offenders = files.filter((file) => {
      const text = readFileSync(file, 'utf8');
      return Array.from(text.matchAll(/className=(?:"[^"]*"|\{`[^`]*`\})/g)).some(
        (match) => match[0].includes('border-line-control') && match[0].includes('bg-surface-muted'),
      );
    });
    expect(offenders.map((file) => file.slice(ROOT.length))).toEqual([]);
  });

  it('the Options panel close button and the file picker show the focus ring (their native outline is not the rule)', () => {
    const panel = readFileSync(join(ROOT, 'components', 'OptionsPanel.tsx'), 'utf8');
    const closeButton = panel.match(/aria-label=\{t\('common\.closeButton'\)\}\s+className="([^"]*)"/);
    expect(closeButton?.[1] ?? '').toContain('focus-visible:ring-2 focus-visible:ring-focus');
    // The native file input is hidden (its button speaks the browser's language); its label is the visible
    // button and shows the ring while the input has the keyboard focus.
    const picker = panel.match(/id="import-file"[\s\S]*?className="([^"]*)"/);
    expect(picker?.[1] ?? '').toContain('peer sr-only');
    const pickerLabel = panel.match(/htmlFor="import-file"\s+className="([^"]*)"/);
    expect(pickerLabel?.[1] ?? '').toContain('peer-focus-visible:ring-2 peer-focus-visible:ring-focus');
  });

  it('the house-ad call to action uses the hover colour, which passes on the muted ad background', () => {
    const adSlot = readFileSync(join(ROOT, 'components', 'AdSlot.tsx'), 'utf8');
    expect(adSlot).toContain('text-label-md text-primary-hover');
    expect(adSlot).not.toMatch(/text-label-md text-primary"/);
  });

  for (const theme of ['light', 'dark'] as Theme[]) {
    it(`${theme}: the call to action reaches 4.5:1 on the muted surface`, () => {
      expect(contrastRatio(TOKENS[theme]['primary-hover'], TOKENS[theme]['surface-muted'])).toBeGreaterThanOrEqual(4.5);
    });
  }
});
