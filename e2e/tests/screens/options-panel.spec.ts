import { expect, test } from '../../fixtures';
import { OptionsPanelPage } from '../../pages/OptionsPanelPage';
import { WheelPage } from '../../pages/WheelPage';

/**
 * Screenshots of the option panel for a visual check against the design (issue #7): the example list with its tip,
 * the panel after a CSV import, and the empty list with "Load examples", at 390 px and 1280 px in both themes.
 * Not part of the smoke or regression runs. Run with SCREENSHOT_DIR=<folder> npx playwright test screens.
 */

const DIR = process.env.SCREENSHOT_DIR;
const WIDTHS = { phone: { width: 390, height: 844 }, desktop: { width: 1280, height: 900 } } as const;

for (const [size, viewport] of Object.entries(WIDTHS)) {
  for (const theme of ['light', 'dark'] as const) {
    test(`screens: option panel, ${size}, ${theme}`, async ({ page }) => {
      test.skip(!DIR, 'Set SCREENSHOT_DIR to take the screenshots.');
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const wheel = new WheelPage(page);
      const options = new OptionsPanelPage(page);
      await wheel.useTheme(theme);
      await wheel.open();
      const panel = page.getByRole('region', { name: /^Options/ });
      const phone = size === 'phone';
      if (phone) await options.openOnPhone();

      const shot = async (name: string) => {
        await page.evaluate(() => Promise.allSettled(document.getAnimations().map((a) => a.finished)));
        const path = `${DIR}/${name}-${size}-${theme}.png`;
        // On a phone the sheet covers the screen: the screen is the picture. On a wide screen, the panel with the
        // page around it, so the message at the bottom shows as well.
        await page.screenshot({ path, animations: 'disabled', fullPage: !phone });
      };

      await expect(options.tip).toBeVisible();
      await shot('1-example-list');

      await options.importFile('names.csv', 'name\nPizza\nSushi\nPizza\nLionel Messi\n');
      await expect(options.importStatus).toBeVisible();
      if (phone) await options.importArea.scrollIntoViewIfNeeded();
      await shot('2-import');

      await options.removeExamplesFromTip();
      await page.getByRole('button', { name: 'Yes, clear', exact: true }).click();
      await expect(options.emptyTitle).toBeVisible();
      // The "List cleared" message would cover the empty state; it is shown in the import picture already.
      await page.getByRole('status').getByRole('button', { name: 'Close' }).click();
      await page.mouse.move(0, 0);
      if (phone) await panel.evaluate((element) => element.scrollTo(0, element.scrollHeight));
      await shot('3-empty-load-examples');
    });
  }
}
