import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, test } from '../../fixtures';
import { OptionsPanelPage } from '../../pages/OptionsPanelPage';
import { WheelPage } from '../../pages/WheelPage';
import { xlsxOf } from '../../xlsx';
import { MESSAGES } from '../../../i18n/messages';

/**
 * The option panel against design 7.2 and 7.5: adding one option, CSV / text / Excel import, the example list and
 * its tip. Sideways scroll and text contrast are checked on the states this panel adds.
 */

const PHONE = { width: 390, height: 844 };
/** The first-visit list has ten examples, "Cristiano Ronaldo" among them. */
const EXAMPLE_COUNT = 10;

async function settle(page: Page) {
  await page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));
}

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

test.describe('adding one option', () => {
  test('@regression Enter adds the option, empties the field and shows it in the list', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await new WheelPage(page).open();
    await options.nameInput.fill('Lahmacun');
    await options.nameInput.press('Enter');
    await expect(options.option('Lahmacun')).toBeVisible();
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT + 1);
    await expect(options.nameInput).toHaveValue('');
  });

  test('@regression the length counter shows from 40 characters and the field stops at 60', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await new WheelPage(page).open();
    await options.nameInput.fill('a'.repeat(39));
    await expect(options.nameCounter).toHaveCount(0);
    await options.nameInput.fill('a'.repeat(42));
    await expect(options.nameCounter).toHaveText('42/60');
    await options.nameInput.pressSequentially('b'.repeat(30));
    await expect(options.nameInput).toHaveValue('a'.repeat(42) + 'b'.repeat(18));
    await expect(options.nameCounter).toHaveText('60/60');
  });
});

test.describe('import', () => {
  test.beforeEach(async ({ page }) => {
    await new WheelPage(page).open();
  });

  test('@regression a CSV file adds the new names, skips the header and counts the duplicates', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile('names.csv', 'name\nPizza\nSushi\npizza\nCristiano Ronaldo\n');
    const result = '2 new options added, 2 duplicates skipped.';
    await expect(options.importStatus).toHaveText(result);
    // The same words come as a message at the bottom of the screen.
    await expect(page.getByRole('status').filter({ hasText: result })).toBeVisible();
    await expect(options.option('Pizza')).toBeVisible();
    await expect(options.option('Sushi')).toBeVisible();
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT + 2);
  });

  test('@regression a semicolon CSV from Turkish Excel takes the first column', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile('liste.csv', 'Ad;Not\nİzmir;deniz\nKadıköy;vapur\n');
    await expect(options.importStatus).toHaveText('2 new options added, 0 duplicates skipped.');
    await expect(options.option('İzmir')).toBeVisible();
    await expect(options.option('Kadıköy')).toBeVisible();
  });

  test('@regression a .txt list is read like a CSV', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile('list.txt', 'Tea\nCoffee\n', 'text/plain');
    await expect(options.importStatus).toHaveText('2 new options added, 0 duplicates skipped.');
    await expect(options.option('Coffee')).toBeVisible();
  });

  test('@regression an Excel file adds the names in the first column of its first sheet', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile(
      'names.xlsx',
      xlsxOf(['Option', 'Ankara', 'Bursa', 'Lionel Messi']),
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    await expect(options.importStatus).toHaveText('2 new options added, 1 duplicates skipped.');
    await expect(options.option('Ankara')).toBeVisible();
    await expect(options.option('Bursa')).toBeVisible();
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT + 2);
  });

  test('@regression a file with only known names adds nothing and says so', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile('same.csv', 'Pelé\nRonaldinho\n');
    const text = 'No new options to add. All names are already in the list.';
    await expect(options.importStatus).toHaveText(text);
    await expect(page.getByRole('alert').filter({ hasText: text })).toBeVisible();
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT);
  });

  test('@regression another file type is refused with the supported types', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile('notes.pdf', '%PDF-1.4', 'application/pdf');
    await expect(options.importStatus).toHaveText('Supported files: .csv, .txt and .xlsx.');
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT);
  });

  test('@regression a broken Excel file is refused', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile('broken.xlsx', Buffer.from('not a zip'), 'application/octet-stream');
    await expect(options.importStatus).toHaveText('Could not read the file. Choose a CSV, TXT or XLSX file.');
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT);
  });

  test('@regression a file dropped on the import area is imported', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.dropFile('dropped.csv', 'Mango\nKiwi\n');
    await expect(options.importStatus).toHaveText('2 new options added, 0 duplicates skipped.');
    await expect(options.option('Kiwi')).toBeVisible();
  });

  test('@regression the status line goes away when the list changes afterwards', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.importFile('names.csv', 'Pizza\n');
    await expect(options.importStatus).toBeVisible();
    await options.remove('Pizza');
    await expect(options.importStatus).toHaveCount(0);
  });

  test('@regression the import button is reached with Tab and shows the focus ring', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.nameInput.focus();
    // Field, Add, then the import button.
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(options.importInput).toBeFocused();
    const ring = await options.importButton.evaluate((element) => getComputedStyle(element).boxShadow);
    expect(ring).not.toBe('none');
  });

  test('@regression the import accepts the file types of the design', async ({ page }) => {
    await expect(new OptionsPanelPage(page).importInput).toHaveAttribute('accept', '.csv,.txt,.xlsx');
  });
});

test.describe('example list', () => {
  test('@regression the first visit shows the examples with the tip; Got it is remembered', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await new WheelPage(page).open();
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT);
    await expect(options.option('Cristiano Ronaldo')).toBeVisible();
    await expect(options.tip).toBeVisible();
    await options.dismissTip();
    await expect(options.tip).toHaveCount(0);
    await page.reload();
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT);
    await expect(options.tip).toHaveCount(0);
  });

  test('@regression Remove examples asks the clear question; Load examples brings them back', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await new WheelPage(page).open();
    await options.removeExamplesFromTip();
    const question = page.getByRole('dialog', { name: 'Delete all options?' });
    await expect(question).toBeVisible();
    await question.getByRole('button', { name: 'Yes, clear', exact: true }).click();
    await expect(options.emptyTitle).toBeVisible();
    await options.loadExamples();
    await expect(options.optionNames).toHaveCount(EXAMPLE_COUNT);
    await expect(options.option('Diego Maradona')).toBeVisible();
  });
});

test.describe('at 390 px', () => {
  test.use({ viewport: PHONE });

  test('@regression no sideways scroll in the sheet with the tip, a long import and the status line', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await new WheelPage(page).open();
    await options.openOnPhone();
    await expect(options.tip).toBeVisible();
    expect.soft(await sidewaysScroll(page), 'sheet with the tip').toBe(0);
    await options.nameInput.fill('x'.repeat(50));
    expect.soft(await sidewaysScroll(page), 'sheet with the length counter').toBe(0);
    await options.importFile('long.csv', `${'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen'}\nAnother option\n`);
    await expect(options.importStatus).toBeVisible();
    expect.soft(await sidewaysScroll(page), 'sheet after an import').toBe(0);
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`@regression ${theme} theme: text contrast in the sheet after an import and a refused file`, async ({ page }) => {
      const wheel = new WheelPage(page);
      const options = new OptionsPanelPage(page);
      await wheel.useTheme(theme);
      await wheel.open();
      await options.openOnPhone();
      await options.nameInput.fill('y'.repeat(45));
      await options.importFile('names.csv', 'Pizza\nSushi\n');
      await expect(options.importStatus).toBeVisible();
      expect.soft(await lowContrast(page), 'after an import').toEqual([]);
      await options.importFile('same.csv', 'Pizza\n');
      await expect(options.importStatus).toHaveText(/^No new options/);
      expect.soft(await lowContrast(page), 'after a file with known names').toEqual([]);
    });
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`@regression ${theme} theme: text contrast on the wide panel after an import`, async ({ page }) => {
    const wheel = new WheelPage(page);
    const options = new OptionsPanelPage(page);
    await wheel.useTheme(theme);
    await wheel.open();
    await options.importFile('names.csv', 'Pizza\n');
    await expect(options.importStatus).toBeVisible();
    expect.soft(await lowContrast(page), 'after an import').toEqual([]);
  });
}

test.describe('other languages', () => {
  for (const locale of ['tr', 'de', 'es', 'ja', 'zh-CN'] as const) {
    test(`@regression ${locale}: the import control, its messages and the tip's remove button follow the page language`, async ({ page }) => {
      await new WheelPage(page).open();
      await page.getByRole('combobox').selectOption(locale);
      const panel = page.getByTestId('import-area');
      await expect(panel.locator('label[for="import-file"]')).toHaveText(MESSAGES['import.button'][locale]);
      await expect(page.getByRole('button', { name: MESSAGES['onboarding.removeExamples'][locale], exact: true })).toBeVisible();

      await page.locator('#import-file').setInputFiles({ name: 'names.csv', mimeType: 'text/csv', buffer: Buffer.from('Ankara\nBursa\n', 'utf8') });
      const result = MESSAGES['import.result'][locale].replace('{n}', '2').replace('{k}', '0');
      await expect(panel.getByTestId('import-status')).toHaveText(result);

      await page.locator('#import-file').setInputFiles({ name: 'broken.xlsx', mimeType: 'application/octet-stream', buffer: Buffer.from('not a zip', 'utf8') });
      await expect(panel.getByTestId('import-status')).toHaveText(MESSAGES['import.error'][locale]);
    });
  }
});
