import { test } from '../../fixtures';
import { WheelPage } from '../../pages/WheelPage';

test('@regression an empty name is refused with a message', async ({ page }) => {
  const wheel = new WheelPage(page);
  await wheel.open();
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await wheel.expectMessage('Please enter a name.');
});

test('@regression the same option cannot be added twice', async ({ page }) => {
  const wheel = new WheelPage(page);
  await wheel.open();
  await wheel.addOption('Pizza');
  await wheel.addOption('Pizza');
  await wheel.expectMessage('This option is already in the list.');
});
