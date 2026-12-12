import { encodeOptions } from '../../../utils/share';
import { expect, test } from '../../fixtures';
import { SharePage } from '../../pages/SharePage';
import { WheelPage } from '../../pages/WheelPage';

test('@smoke a copied share link opens the same wheel and says where it came from', async ({ page, context, baseURL }) => {
  const share = new SharePage(page);
  await share.useClipboard('allowed');
  const wheel = new WheelPage(page);
  await wheel.open();
  await expect(share.openedNotice).toHaveCount(0);
  await wheel.addOption('Synthetic Ada');

  await share.button().click();
  await wheel.expectMessage('Link copied! Share it with your friends.');
  await expect(share.copiedIcon).toBeVisible();
  await expect(share.button()).toBeVisible(); // the button keeps its name while it shows the check mark
  await expect(share.copiedIcon).toHaveCount(0);

  const [link] = await share.copiedLinks();
  expect(link.startsWith(`${baseURL}/#list=`)).toBe(true);

  const other = await context.newPage();
  await other.goto(link);
  await expect(new SharePage(other).openedNotice).toBeVisible();
  await new WheelPage(other).expectOption('Synthetic Ada');
});

test('@smoke the names in a shared link reach no request, analytics included', async ({ page }) => {
  const names = ['Synthetic Zelda Qx', 'Synthetic Quorra Zv'];
  const token = encodeOptions(names);
  const sent: string[] = [];
  page.on('request', (request) => {
    sent.push(`${request.url()} ${JSON.stringify(request.headers())} ${request.postData() ?? ''}`);
  });
  await page.clock.setFixedTime(new Date('2026-01-15T12:00:00Z'));
  await page.addInitScript(() => {
    Math.random = () => 0.42;
  });
  const share = new SharePage(page);
  await share.useClipboard('allowed');

  await page.goto(`/#list=${token}`);
  await new WheelPage(page).expectOption(names[0]!);
  await share.button().click();
  await new WheelPage(page).spin();
  await new WheelPage(page).expectResult();
  await page.waitForLoadState('networkidle');

  // The analytics script is asked for and told to leave the fragment, where the list is, out.
  expect(sent.some((request) => request.startsWith('https://cloud.umami.is/'))).toBe(true);
  await expect(page.locator('script[src^="https://cloud.umami.is/"]')).toHaveAttribute('data-exclude-hash', 'true');
  expect(new URL(page.url()).hash).toBe(`#list=${token}`);
  for (const secret of [token, ...names, ...names.map(encodeURIComponent)]) {
    expect(sent.filter((request) => request.includes(secret))).toEqual([]);
    expect(await page.title()).not.toContain(secret);
  }
});
