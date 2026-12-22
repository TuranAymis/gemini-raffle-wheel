import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, test } from '../../fixtures';
import { WheelPage } from '../../pages/WheelPage';

/**
 * Design regression checks (product analysis 2.7): no sideways scroll at 390 px, text contrast in both themes
 * on a phone, keyboard and Esc, and the reduced-motion preference beyond the spin covered in reduced-motion.spec.
 */

const PHONE = { width: 390, height: 844 };
const LOCALES = ['en', 'tr', 'de', 'es', 'ja', 'zh-CN'] as const;
const LONG_NAME = 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen';

/** The bottom navigation on phones, by position: wheel, options, ready-made lists, past results. */
const tab = (page: Page, index: number) => page.getByRole('navigation').filter({ has: page.getByRole('button') }).last().getByRole('button').nth(index);

async function settle(page: Page) {
  await page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));
}

/** How far the page can be scrolled sideways, in CSS pixels (0 when it fits). */
async function sidewaysScroll(page: Page): Promise<number> {
  await settle(page);
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

async function lowContrast(page: Page): Promise<string[]> {
  await settle(page);
  const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
  return violations.flatMap((violation) =>
    violation.nodes.map((node) => `${node.target.join(' ')}: ${node.any[0]?.message ?? violation.help}`),
  );
}

/** A short description of the focused element: its accessible label or text, and whether a dialog holds it. */
function focused(page: Page) {
  return page.evaluate(() => {
    const element = document.activeElement as HTMLElement | null;
    return {
      label: (element?.getAttribute('aria-label') ?? element?.textContent ?? '').trim(),
      inDialog: !!element?.closest('[role="dialog"]'),
      inSheet: !!element?.closest('section[aria-labelledby="options-heading"]'),
    };
  });
}

test.describe('at 390 px', () => {
  test.use({ viewport: PHONE });

  for (const locale of LOCALES) {
    test(`@regression ${locale}: no sideways scroll on the wheel, the sheet and the windows`, async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem('kurala-locale', value), locale);
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
      expect.soft(await sidewaysScroll(page), 'wheel screen').toBe(0);

      for (const [index, name] of [[1, 'options sheet'], [2, 'ready-made lists'], [3, 'past results']] as const) {
        await tab(page, index).click();
        expect.soft(await sidewaysScroll(page), name).toBe(0);
        await page.keyboard.press('Escape');
      }

      await tab(page, 1).click();
      const input = page.locator('section[aria-labelledby="options-heading"] input[type="text"]');
      await input.fill(LONG_NAME);
      await input.press('Enter');
      expect.soft(await sidewaysScroll(page), 'sheet with a long option').toBe(0);
      await page.keyboard.press('Escape');
      expect.soft(await sidewaysScroll(page), 'wheel screen with a long option').toBe(0);
    });
  }

  for (const theme of ['light', 'dark'] as const) {
    test(`@regression ${theme} theme: text contrast on the phone layout`, async ({ page }) => {
      const wheel = new WheelPage(page);
      await wheel.useTheme(theme);
      await wheel.open();
      expect.soft(await lowContrast(page), 'wheel screen').toEqual([]);
      for (const [index, name] of [[1, 'options sheet'], [2, 'ready-made lists'], [3, 'past results']] as const) {
        await tab(page, index).click();
        expect.soft(await lowContrast(page), name).toEqual([]);
        await page.keyboard.press('Escape');
      }
    });
  }

  test('@regression keyboard: the sheet takes the focus, keeps it and gives it back; Esc closes the top layer only', async ({ page }) => {
    await new WheelPage(page).open();
    const options = tab(page, 1);
    await options.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#options-heading')).toBeFocused();

    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab');
      expect((await focused(page)).inSheet, `Tab ${i + 1} stays in the sheet`).toBe(true);
    }

    // Ready-made lists opened from the sheet: Esc closes that window and leaves the sheet open.
    await page.locator('section[aria-labelledby="options-heading"]').getByRole('button', { name: 'Ready-made lists', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: 'Ready-made lists' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.locator('#options-heading')).toBeVisible();
    expect((await focused(page)).inSheet).toBe(true);

    await page.keyboard.press('Escape');
    await expect(page.locator('#options-heading')).toBeHidden();
    await expect(options).toBeFocused();
  });
});

test.describe('keyboard on a wide screen', () => {
  test('@regression a window takes the focus, keeps it on Tab and gives it back on Esc', async ({ page }) => {
    await new WheelPage(page).open();
    const opener = page.getByRole('navigation').first().getByRole('button', { name: 'Past results', exact: true });
    await opener.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: 'Past results' })).toBeVisible();
    expect((await focused(page)).inDialog).toBe(true);
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Shift+Tab');
      expect((await focused(page)).inDialog, `Shift+Tab ${i + 1} stays in the window`).toBe(true);
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      expect((await focused(page)).inDialog, `Tab ${i + 1} stays in the window`).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(opener).toBeFocused();
  });

  test('@regression the clear question: Cancel has the focus, Esc keeps the list and goes back to Clear', async ({ page }) => {
    const wheel = new WheelPage(page);
    await wheel.open();
    const rows = await page.getByRole('button', { name: 'Delete option' }).count();
    const clear = page.getByRole('button', { name: 'Clear', exact: true });
    await clear.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog').getByRole('button', { name: 'Cancel', exact: true })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Delete option' })).toHaveCount(rows);
    await expect(clear).toBeFocused();
  });

  test('@regression spin with Enter; the result takes the focus; Esc closes one window at a time', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const wheel = new WheelPage(page);
    await wheel.open();
    const spin = page.getByRole('button', { name: 'Spin', exact: true }).first();
    await spin.focus();
    await page.keyboard.press('Enter');
    await wheel.expectResult();
    expect((await focused(page)).inDialog).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(spin).toBeFocused();

    // Past results, then its own clear question on top: Esc closes the question only.
    await wheel.openFromNav('Past results');
    await page.getByRole('dialog', { name: 'Past results' }).getByRole('button', { name: 'Clear history', exact: true }).click();
    await expect(page.getByRole('dialog')).toHaveCount(2);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(1);
    await expect(page.getByRole('dialog', { name: 'Past results' })).toBeVisible();
    expect((await focused(page)).inDialog).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
});

test('@regression motion preference "reduce": windows, the sheet and messages appear without sliding', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await new WheelPage(page).open();
  /** Running animations that move something (a transform), as "animation name on element". */
  const sliding = () =>
    page.evaluate(() =>
      document.getAnimations().flatMap((animation) => {
        const effect = animation.effect as KeyframeEffect | null;
        const moves = effect?.getKeyframes().some((frame) => frame.transform && frame.transform !== 'none');
        return moves ? [`${(animation as CSSAnimation).animationName ?? 'transition'} on ${(effect?.target as Element | null)?.tagName}`] : [];
      }),
    );

  for (const [index, name] of [[1, 'options sheet'], [2, 'ready-made lists'], [3, 'past results']] as const) {
    await tab(page, index).click();
    expect.soft(await sliding(), name).toEqual([]);
    await page.keyboard.press('Escape');
  }
  await tab(page, 1).click();
  await page.locator('section[aria-labelledby="options-heading"]').getByRole('button', { name: 'Delete option' }).first().click();
  expect.soft(await sliding(), 'undo message').toEqual([]);
});
