import { expect, test } from '../../fixtures';
import { WheelPage } from '../../pages/WheelPage';
import { OptionsPanelPage } from '../../pages/OptionsPanelPage';

test('@smoke the wheel screen opens and makes no request to a third party', async ({ page }) => {
  const outside: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    const local = url.startsWith('http://localhost:');
    const data = url.startsWith('data:') || url.startsWith('blob:');
    if (!local && !data && !/^https:\/\/stats\.ventoride\.com\//.test(url)) outside.push(url);
  });

  const wheel = new WheelPage(page);
  await wheel.open();
  await expect(page.getByRole('button', { name: 'Spin', exact: true }).first()).toBeVisible();
  expect(outside).toEqual([]);
});

test('@smoke an added option is listed and a spin reaches a result', async ({ page }) => {
  const wheel = new WheelPage(page);
  await wheel.open();
  await wheel.addOption('Pizza');
  await wheel.addOption('Sushi');
  await wheel.expectOption('Pizza');
  await wheel.expectOption('Sushi');

  await wheel.spin();
  await wheel.expectResult();
});

test('@smoke a CSV file adds its names to the list', async ({ page }) => {
  const options = new OptionsPanelPage(page);
  await new WheelPage(page).open();
  await options.importFile('names.csv', 'Pizza\nSushi\n');
  await expect(options.importStatus).toHaveText('2 new options added, 0 duplicates skipped.');
  await expect(options.option('Sushi')).toBeVisible();
});
