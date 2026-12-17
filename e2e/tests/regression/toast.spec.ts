import { expect, test } from '../../fixtures';
import { OptionsPanelPage } from '../../pages/OptionsPanelPage';
import { SharePage } from '../../pages/SharePage';
import { ToastPage } from '../../pages/ToastPage';
import { WheelPage } from '../../pages/WheelPage';

/** Browser zoom makes the page's own viewport smaller and each of its pixels bigger; 200% is the phone layout. */
const SCREEN = { width: 1280, height: 800 };
const ZOOMS = [100, 125, 150, 200];

const MESSAGES = [
  { key: 'result.copied', text: 'Result copied.' },
  { key: 'share.copied', text: 'Link copied! Share it with your friends.' },
] as const;

for (const zoom of ZOOMS) {
  const scale = zoom / 100;

  test.describe(`at ${zoom}% zoom`, () => {
    test.use({
      viewport: { width: Math.round(SCREEN.width / scale), height: Math.round(SCREEN.height / scale) },
      deviceScaleFactor: scale,
    });

    for (const { key, text } of MESSAGES) {
      test(`@regression the ${key} message is sharp and nothing covers it`, async ({ page }, testInfo) => {
        test.slow(); // three browsers at once: Firefox can take most of the usual 30 seconds
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.clock.install();
        const share = new SharePage(page);
        await share.useClipboard('allowed');
        const wheel = new WheelPage(page);
        await wheel.useSilentAudioIfMissing();
        await wheel.open();
        expect(await page.evaluate(() => window.devicePixelRatio)).toBe(scale);

        // The message closes after four seconds: from here on the clock moves only when told to.
        await page.clock.pauseAt(Date.now() + 60_000);

        if (key === 'result.copied') {
          await wheel.spin();
          await page.clock.runFor(2_000);
          await wheel.expectResult();
          await wheel.copyResult();
        } else {
          const tab = page.getByRole('navigation').getByRole('button', { name: 'Options' });
          if (await tab.isVisible()) await new OptionsPanelPage(page).openOnPhone();
          await share.button().click();
        }

        const message = new ToastPage(page, text);
        await expect(message.toast).toBeVisible();
        await testInfo.attach('page', { body: await page.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
        const onScreen = await message.screenshot();
        const covered = await message.coveredPoints();
        const alone = await message.screenshotAlone();
        await testInfo.attach('on-screen', { body: onScreen, contentType: 'image/png' });
        await testInfo.attach('alone', { body: alone, contentType: 'image/png' });

        const clarity = await message.clarity(onScreen, alone);
        testInfo.annotations.push({ type: 'measured', description: `clarity ${clarity.toFixed(3)}, covered ${covered}/25` });
        expect.soft(clarity).toBeGreaterThan(0.95);
        expect(covered).toBe(0);
      });
    }
  });
}
