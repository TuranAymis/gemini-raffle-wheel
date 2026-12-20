import { encodeOptions } from '../../../utils/share';
import { expect, test } from '../../fixtures';
import { SharePage } from '../../pages/SharePage';
import { WheelPage } from '../../pages/WheelPage';

test('@smoke a copied share link opens the same wheel and says where it came from', async ({ page, baseURL }) => {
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

  // The other person has nothing saved: forget this browser's list, and load the link as a new page.
  const sentNames = await share.options.allTextContents();
  await page.evaluate(() => localStorage.clear());
  await page.goto('about:blank');
  await page.goto(link);
  await expect(share.openedNotice).toBeVisible();
  await expect(share.options).toHaveText(sentNames);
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
  // Records anything the app itself would hand to analytics.
  await page.addInitScript(() => {
    const calls: unknown[] = [];
    Object.assign(window, { umamiCalls: calls, umami: { track: (...args: unknown[]) => calls.push(args), identify: (...args: unknown[]) => calls.push(args) } });
  });
  const share = new SharePage(page);
  await share.useClipboard('allowed');

  await page.goto(`/#list=${token}`);
  await new WheelPage(page).expectOption(names[0]!);
  await share.button().click();
  await new WheelPage(page).spin();
  await new WheelPage(page).expectResult();
  await page.waitForLoadState('networkidle');

  // The real analytics script is not run here (no outside traffic). What it would report is checked instead:
  // it is told to leave the fragment, where the list is, out; the rest of the address, the title and the
  // referrer hold no names; and the app hands it nothing of its own.
  expect(sent.some((request) => request.startsWith('https://stats.ventoride.com/'))).toBe(true);
  await expect(page.locator('script[src^="https://stats.ventoride.com/"]')).toHaveAttribute('data-exclude-hash', 'true');
  expect(new URL(page.url()).hash).toBe(`#list=${token}`);
  const reported = await page.evaluate(() =>
    JSON.stringify([
      location.pathname,
      location.search,
      document.title,
      document.referrer,
      (window as unknown as { umamiCalls: unknown[] }).umamiCalls,
    ]),
  );
  for (const secret of [token, ...names, ...names.map(encodeURIComponent)]) {
    expect(sent.filter((request) => request.includes(secret))).toEqual([]);
    expect(reported).not.toContain(secret);
  }
});
