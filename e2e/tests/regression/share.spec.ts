import AxeBuilder from '@axe-core/playwright';
import { encodeOptions } from '../../../utils/share';
import { expect, test } from '../../fixtures';
import { SharePage } from '../../pages/SharePage';
import { WheelPage } from '../../pages/WheelPage';

/** More names, and longer ones, than a link can carry. */
const LONG_LIST = Array.from({ length: 120 }, (_, i) => `Synthetic option ${i} ${'x'.repeat(40)}`);

test('@regression the chosen language is not part of the share link', async ({ page, baseURL }) => {
  const share = new SharePage(page);
  await share.useClipboard('allowed');
  const link = () => share.copiedLinks().then((links) => links.at(-1));
  const expected = new RegExp(`^${baseURL}/#list=[A-Za-z0-9_-]+$`);

  await page.goto('/');
  await page.getByRole('combobox').selectOption('de');
  await share.button('Teilen').click();
  expect(await link()).toMatch(expected);

  await page.goto('/tr/?ref=synthetic');
  await share.button('Paylaş').click();
  expect(await link()).toMatch(expected);
});

test('@regression a refused clipboard shows the link to copy by hand', async ({ page, baseURL }) => {
  const share = new SharePage(page);
  await share.useClipboard('refused');
  const wheel = new WheelPage(page);
  await wheel.open();
  await expect(share.linkField).toHaveCount(0);

  await share.button().click();
  await wheel.expectMessage("Couldn't copy. Copy the link from the box under the Share button.");
  await expect(share.copiedIcon).toHaveCount(0);
  await expect(share.linkField).not.toBeEditable();
  await expect(share.linkField).toHaveValue(new RegExp(`^${baseURL}/#list=`));

  // The link would open the old list, so it goes when the list changes.
  await wheel.addOption('Synthetic Ada');
  await expect(share.linkField).toHaveCount(0);
});

test('@regression a list too long for a link is said so in the panel', async ({ page }) => {
  const share = new SharePage(page);
  await share.useClipboard('allowed');
  await page.goto(`/#list=${encodeOptions(LONG_LIST)}`);

  await expect(share.tooLongLine).toBeVisible();
  await expect(share.button()).toBeEnabled();
  await share.button().click();
  await expect(page.getByRole('alert')).toContainText('too long for a link');
  expect(await share.copiedLinks()).toEqual([]);

  await page.getByRole('button', { name: 'Clear', exact: true }).click();
  await page.getByRole('button', { name: 'Yes, clear', exact: true }).click();
  await expect(share.tooLongLine).toHaveCount(0);
});

test('@regression on a phone the link notice and the link field fit the screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const share = new SharePage(page);
  await share.useClipboard('refused');
  await page.goto(`/#list=${encodeOptions(['Synthetic Ada', 'Synthetic Bo'])}`);
  await expect(share.openedNotice).toBeVisible();

  await page.getByRole('navigation').getByRole('button', { name: 'Options' }).click();
  await share.button().click();
  await expect(share.linkField).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

for (const theme of ['light', 'dark'] as const) {
  test(`@regression ${theme} theme: text contrast of the share messages`, async ({ page }) => {
    const share = new SharePage(page);
    await share.useClipboard('refused');
    await new WheelPage(page).useTheme(theme);
    await page.goto(`/#list=${encodeOptions(['Synthetic Ada', 'Synthetic Bo'])}`);
    await share.button().click();
    await expect(share.linkField).toBeVisible();
    const scan = async () =>
      (await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()).violations.flatMap((violation) =>
        violation.nodes.map((node) => `${node.target.join(' ')}: ${node.any[0]?.message}`),
      );
    expect(await scan()).toEqual([]);

    await page.goto(`/?again#list=${encodeOptions(LONG_LIST)}`);
    await expect(share.tooLongLine).toBeVisible();
    expect(await scan()).toEqual([]);
  });
}
