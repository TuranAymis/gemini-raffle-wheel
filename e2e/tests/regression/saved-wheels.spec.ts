import { expect, test } from '../../fixtures';
import { SharePage } from '../../pages/SharePage';
import { WheelPage } from '../../pages/WheelPage';

/** "My wheels": wheels the user names and saves in this browser, then opens, shares or deletes from the lists window. */
test.describe('My wheels @regression', () => {
  test('a named wheel is saved, opened again with its title, shared and deleted', async ({ page, baseURL }) => {
    const share = new SharePage(page);
    await share.useClipboard('allowed');
    const wheel = new WheelPage(page);
    await wheel.open();
    const title = page.getByRole('textbox', { name: 'Wheel title' });

    // A wheel needs a name before it can be saved.
    await title.fill('');
    await page.getByRole('button', { name: 'Save the wheel', exact: true }).click();
    await wheel.expectMessage('Give the wheel a name to save it.');
    await expect(title).toBeFocused();

    await page.getByRole('button', { name: 'Clear', exact: true }).click();
    await page.getByRole('button', { name: 'Yes, clear', exact: true }).click();
    await wheel.addOption('Synthetic Ada');
    await wheel.addOption('Synthetic Bo');
    await title.fill('Synthetic lunch');
    await page.getByRole('button', { name: 'Save the wheel', exact: true }).click();
    await wheel.expectMessage('Synthetic lunch saved in My wheels.');

    // Saving again under the same name updates it.
    await wheel.addOption('Synthetic Cy');
    await page.getByRole('button', { name: 'Save the wheel', exact: true }).click();
    await wheel.expectMessage('Synthetic lunch updated in My wheels.');

    // It stays after a reload, and opens from the lists window with its title and options.
    await page.reload();
    await page.getByRole('button', { name: 'Clear', exact: true }).click();
    await page.getByRole('button', { name: 'Yes, clear', exact: true }).click();
    await title.fill('');
    await wheel.openFromNav('Ready-made lists');
    const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });
    await expect(dialog.getByRole('heading', { name: 'My wheels' })).toBeVisible();
    await dialog.getByRole('button', { name: /^Synthetic lunch/ }).click();
    await expect(title).toHaveValue('Synthetic lunch');
    await wheel.expectOption('Synthetic Cy');

    // Shared from the window, the link carries the title and the options.
    await wheel.openFromNav('Ready-made lists');
    await dialog.getByRole('button', { name: 'Share Synthetic lunch', exact: true }).click();
    const link = (await share.copiedLinks()).at(-1)!;
    expect(link).toMatch(new RegExp(`^${baseURL}/#list=[A-Za-z0-9_-]+&title=Synthetic%20lunch$`));

    // Deleting asks nothing, and the message can put it back.
    await dialog.getByRole('button', { name: 'Delete Synthetic lunch', exact: true }).click();
    await expect(dialog.getByRole('heading', { name: 'My wheels' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(dialog.getByRole('button', { name: /^Synthetic lunch/ })).toBeVisible();
  });
});
