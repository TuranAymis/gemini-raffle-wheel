import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, test } from '../../fixtures';
import { WheelPage } from '../../pages/WheelPage';

/** Every element whose text falls below the WCAG contrast ratio, as "selector: what axe measured". */
async function lowContrast(page: Page): Promise<string[]> {
  // Windows fade in: measure the colors they settle on, not a frame on the way there.
  await page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));
  const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
  return violations.flatMap((violation) =>
    violation.nodes.map((node) => `${node.target.join(' ')}: ${node.any[0]?.message ?? violation.help}`),
  );
}

for (const theme of ['light', 'dark'] as const) {
  test(`@regression ${theme} theme: text contrast on the wheel screen and its windows`, async ({ page }) => {
    const wheel = new WheelPage(page);
    await wheel.useTheme(theme);
    await wheel.open();
    expect.soft(await lowContrast(page), 'wheel screen').toEqual([]);

    await wheel.openFromNav('Ready-made lists');
    expect.soft(await lowContrast(page), 'ready-made lists').toEqual([]);
    await wheel.closeDialog();

    await wheel.askToClear();
    expect.soft(await lowContrast(page), 'clear confirmation').toEqual([]);
    await wheel.closeDialog();

    await wheel.spin();
    await wheel.expectResult();
    expect.soft(await lowContrast(page), 'result').toEqual([]);
    await wheel.closeDialog();

    await wheel.openFromNav('Past results');
    expect.soft(await lowContrast(page), 'past results').toEqual([]);
  });

  test(`@regression ${theme} theme: text contrast on the empty state and its messages`, async ({ page }) => {
    const wheel = new WheelPage(page);
    await wheel.useTheme(theme);
    await wheel.open();
    await wheel.askToClear();
    await page.getByRole('button', { name: 'Yes, clear', exact: true }).click();
    await expect(page.getByTestId('empty-wheel')).toBeVisible();
    expect.soft(await lowContrast(page), 'empty state with the undo offer').toEqual([]);
    await page.getByRole('button', { name: 'Add', exact: true }).click();
    expect.soft(await lowContrast(page), 'error message').toEqual([]);
  });
}
