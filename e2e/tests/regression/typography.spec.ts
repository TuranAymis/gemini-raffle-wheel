import { expect, test } from '../../fixtures';
import { WheelPage } from '../../pages/WheelPage';

/**
 * Title font (issue #3, product analysis 2.3): the brand title is drawn with the self-hosted Plus Jakarta Sans
 * at weight 800. The computed style only shows the declared stack, so the test also checks that the browser
 * loaded that face; without it the title would fall back to a system font with a synthesised weight.
 */
test.describe('title font @regression', () => {
  test('the brand title uses Plus Jakarta Sans 800 and the font file is loaded', async ({ page }) => {
    const wheel = new WheelPage(page);
    await wheel.open();

    const title = page.getByTestId('brand-title');
    await expect(title).toBeVisible();

    const style = await title.evaluate((element) => {
      const computed = getComputedStyle(element);
      return { family: computed.fontFamily, weight: computed.fontWeight };
    });
    expect(style.family.split(',')[0]!.trim().replace(/["']/g, '')).toBe('Plus Jakarta Sans');
    expect(style.weight).toBe('800');

    const loaded = await page.evaluate(async () => {
      await document.fonts.load('800 1em "Plus Jakarta Sans"', 'Kurala');
      await document.fonts.ready;
      return [...document.fonts].some(
        (face) => face.family.replace(/["']/g, '') === 'Plus Jakarta Sans' && face.weight === '800' && face.status === 'loaded',
      );
    });
    expect(loaded).toBe(true);
  });
});
