import { expect, test } from '../../fixtures';
import { OptionsPanelPage } from '../../pages/OptionsPanelPage';

test.beforeEach(async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
});

test('@regression a cleared list shows the empty state, also after a reload', async ({ page }) => {
  const options = new OptionsPanelPage(page);
  await options.clear();
  await expect(options.emptyTitle).toBeVisible();
  // The first-visit tip talks about the example list, which is gone now.
  await expect(page.getByText('Build your own list')).toHaveCount(0);
  await expect(page.getByTestId('empty-wheel')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Spin', exact: true })).toBeDisabled();
  await page.reload();
  await expect(options.emptyTitle).toBeVisible();
});

test('@regression undo brings a cleared list back', async ({ page }) => {
  const options = new OptionsPanelPage(page);
  await options.clear();
  await options.undo.click();
  await expect(options.optionNames).toHaveCount(10);
  await expect(page.getByTestId('empty-wheel')).toHaveCount(0);
});

test('@regression the undo offer closes after 5 seconds', async ({ page }) => {
  const options = new OptionsPanelPage(page);
  await options.clear();
  await options.leaveMessage();
  await page.clock.runFor(4000);
  await expect(options.undo).toBeVisible();
  await page.clock.runFor(2000);
  await expect(options.undo).toHaveCount(0);
});

test('@regression a repeated message gets its full time again', async ({ page }) => {
  const add = page.getByRole('button', { name: 'Add', exact: true });
  const message = page.getByText('Please enter a name.');
  await add.click();
  await page.clock.runFor(3000);
  await add.click();
  await page.mouse.move(0, 0);
  // The first message would be gone by now (6 seconds for an error); the second one is not.
  await page.clock.runFor(4000);
  await expect(message).toBeVisible();
  await page.clock.runFor(3000);
  await expect(message).toHaveCount(0);
});

test('@regression other changes on the page do not restart the undo offer', async ({ page }) => {
  const options = new OptionsPanelPage(page);
  await options.clear();
  await options.leaveMessage();
  await page.clock.runFor(3000);
  await page.getByRole('combobox').selectOption('tr');
  await expect(page.getByRole('button', { name: 'Geri al' })).toBeVisible();
  await page.clock.runFor(3000);
  await expect(page.getByRole('button', { name: 'Geri al' })).toHaveCount(0);
});

for (const hold of ['hover', 'focus'] as const) {
  test(`@regression the undo offer waits while it has ${hold}`, async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.clear();
    await options.leaveMessage();
    await options.undo[hold]();
    await page.clock.runFor(8000);
    await expect(options.undo).toBeVisible();
    await options.leaveMessage();
    await page.clock.runFor(2000);
    await expect(options.undo).toHaveCount(0);
  });
}

test('@regression a deleted option comes back to its old place', async ({ page }) => {
  const options = new OptionsPanelPage(page);
  const before = await options.optionNames.allTextContents();
  await options.remove('Zinedine Zidane');
  await expect(options.option('Zinedine Zidane')).toHaveCount(0);
  await options.undo.click();
  await expect(options.optionNames).toHaveText(before);
});

test('@regression a winner taken off the list can be put back', async ({ page }) => {
  const options = new OptionsPanelPage(page);
  await page.getByRole('button', { name: 'Spin', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Decided!' });
  // The wheel stops by animation frames, which run on the installed clock.
  await page.clock.runFor(10_000);
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Remove from list' }).click();
  await expect(options.optionNames).toHaveCount(9);
  await options.undo.click();
  await expect(options.optionNames).toHaveCount(10);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('@regression the empty wheel says so, and undo works with the sheet open', async ({ page }) => {
    const options = new OptionsPanelPage(page);
    await options.openOnPhone();
    await options.clear();
    await expect(options.emptyTitle).toBeVisible();
    await options.undo.click();
    await expect(options.optionNames).toHaveCount(10);
    await options.clear();
    await page.getByRole('region', { name: /^Options/ }).getByRole('button', { name: 'Close' }).click();
    await expect(page.getByTestId('empty-wheel')).toBeVisible();
    await expect(page.getByText('Your option list is empty', { exact: true }).locator('visible=true')).toHaveCount(1);
  });
});
