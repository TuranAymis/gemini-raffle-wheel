import { devices } from '@playwright/test';
import { expect, test } from '../../fixtures';
import { DrawPage } from '../../pages/DrawPage';
import { SharePage } from '../../pages/SharePage';

/**
 * Kurala installed on a phone's home screen (PWA, display-mode: standalone) has no address bar to copy a link
 * from, so the Share buttons are the only way to share. They must be in sight and open the phone's share sheet.
 */
const { defaultBrowserType: _iphoneBrowser, ...iPhone } = devices['iPhone 13'];
const { defaultBrowserType: _pixelBrowser, ...pixel } = devices['Pixel 7'];

for (const [phone, profile] of [
  ['iPhone', iPhone],
  ['Android', pixel],
] as const) {
  test.describe(`installed app on ${phone} @regression`, () => {
    test.use(profile);

    test('every ready-made list shows a Share button that opens the share sheet', async ({ page, baseURL }) => {
      const share = new SharePage(page);
      await share.useInstalledApp();
      await page.goto('/');
      await page.getByRole('navigation').getByRole('button', { name: 'Ready-made lists' }).click();
      const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });

      // One labelled Share button per list.
      const lists = await dialog.locator('section [data-template]').count();
      await expect(dialog.getByRole('button', { name: /^Share / })).toHaveCount(lists);

      const button = dialog.getByRole('button', { name: 'Share IMDb Top 250 Movies', exact: true });
      await button.scrollIntoViewIfNeeded();
      await expect(button).toBeInViewport();
      await expect(button).toHaveText('Share');
      const box = (await button.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);

      await button.click();
      expect(await share.sharedLinks()).toEqual([{ title: 'IMDb Top 250 Movies', url: `${baseURL}/#template=imdb-top-250` }]);
      // The share sheet did the work: no "copied" message.
      await expect(page.getByText('Link copied! Share it with your friends.', { exact: true })).toHaveCount(0);
    });

    test('the Share button of the list opens the share sheet too', async ({ page, baseURL }) => {
      const share = new SharePage(page);
      await share.useInstalledApp();
      await page.goto('/#template=imdb-top-250');
      await page.getByRole('navigation').getByRole('button', { name: 'Options' }).click();

      const button = share.button();
      await expect(button).toBeInViewport();
      await button.click();
      expect(await share.sharedLinks()).toEqual([{ title: 'IMDb Top 250 Movies', url: `${baseURL}/#template=imdb-top-250` }]);
    });

    test('closing the share sheet without sharing shows no error', async ({ page }) => {
      const share = new SharePage(page);
      await share.useInstalledApp('closed');
      await page.goto('/');
      await page.getByRole('navigation').getByRole('button', { name: 'Ready-made lists' }).click();
      const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });
      await dialog.getByRole('button', { name: 'Share Movie Night', exact: true }).click();
      await expect(page.getByRole('alert')).toHaveCount(0);
    });

    test('the wheel screen shows its title, Save and Share without opening the options', async ({ page, baseURL }) => {
      const share = new SharePage(page);
      await share.useInstalledApp();
      await page.goto('/#template=imdb-top-250');

      await expect(page.getByRole('textbox', { name: 'Wheel title' })).toHaveValue('IMDb Top 250 Movies');
      const button = page.getByRole('button', { name: 'Share the wheel', exact: true });
      await expect(button).toBeInViewport();
      await expect(button).toHaveText('Share');
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await expect(page.getByRole('button', { name: 'Save the wheel', exact: true })).toBeInViewport();

      await button.click();
      expect(await share.sharedLinks()).toEqual([{ title: 'IMDb Top 250 Movies', url: `${baseURL}/#template=imdb-top-250` }]);
    });

    test('the result card of a name draw goes to the share sheet as a picture', async ({ page }) => {
      const share = new SharePage(page);
      await share.useInstalledApp();
      const draw = new DrawPage(page);
      await draw.open();
      await page.getByLabel('Name of the draw').fill('Team');
      await draw.names.fill('Pat\nSam\nKim');
      await draw.draw();
      await expect(draw.card).toBeVisible();
      await page.getByRole('button', { name: 'Share the result card' }).click();
      expect(await share.sharedFiles()).toEqual([{ title: 'Team', type: 'image/png', signature: 'PNG' }]);
    });
  });
}
