import type { Page } from '@playwright/test';
import { expect, test } from '../../fixtures';
import { AD_DISTANCE } from '../../../ads/distance';
import { PAGE_IDS, isInfoPage, pagePath } from '../../../i18n';

const PATHS = (locale: 'tr' | 'en') => [`/${locale}/`, ...PAGE_IDS.filter((id) => !isInfoPage(id)).map((id) => pagePath(id, locale))];

/** Everything on the page to play with or press that is nearer to an ad than allowed, with its distance in pixels. */
const tooNear = (page: Page) =>
  page.evaluate((least) => {
    const ads = [...document.querySelectorAll('main section')].filter((one) => one.querySelector('a[href="https://dev-toolbox.site/"], a[href="https://ventoride.com/"]'));
    /** What can be seen of an element: a list may scroll inside its box. */
    const seen = (element: Element) => {
      const { left, right, top, bottom } = element.getBoundingClientRect();
      const box = { left, right, top, bottom };
      for (let up = element.parentElement; up; up = up.parentElement) {
        if (!/auto|scroll|hidden/.test(getComputedStyle(up).overflowY)) continue;
        const frame = up.getBoundingClientRect();
        box.top = Math.max(box.top, frame.top);
        box.bottom = Math.min(box.bottom, frame.bottom);
      }
      return box.right > box.left && box.bottom > box.top ? box : null;
    };
    const near: string[] = [];
    for (const element of document.querySelectorAll('main :is(a, button, input, select, textarea, canvas, [role="timer"], [role="status"], [data-testid="coin"])')) {
      const box = seen(element);
      if (!box || ads.some((ad) => ad.contains(element))) continue;
      for (const ad of ads) {
        const frame = ad.getBoundingClientRect();
        const across = Math.max(0, frame.left - box.right, box.left - frame.right);
        const down = Math.max(0, frame.top - box.bottom, box.top - frame.bottom);
        const distance = Math.round(Math.hypot(across, down));
        if (distance < least) near.push(`${distance} px: ${(element.getAttribute('aria-label') || element.textContent || element.tagName).trim().slice(0, 40)}`);
      }
    }
    return { ads: ads.length, near };
  }, AD_DISTANCE);

for (const [device, width, height] of [['a phone', 390, 844], ['a tablet', 820, 1180], ['a computer', 1280, 800]] as const) {
  test(`@regression ads keep their distance from the wheel, the tools and every button on ${device}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height });
    for (const path of PATHS(width === 820 ? 'en' : 'tr')) {
      await page.goto(path);
      await expect(page.getByRole('link', { name: /DevToolbox/ })).toBeVisible();
      expect(await tooNear(page), path).toEqual({ ads: 2, near: [] });
    }
  });
}

test('@regression the languages without texts of their own show one ad, just as far away', async ({ page }) => {
  test.setTimeout(120_000);
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ['/en/flip-a-coin/', '/en/movie-picker/', '/en/name-draw/', '/en/countdown-timer/']) {
      // A new page each time: a change of the fragment alone does not load it again.
      await page.goto('about:blank');
      await page.goto(`${path}#lang=de`);
      await expect(page.getByRole('link', { name: /Vento öffnen/ })).toBeVisible();
      expect(await tooNear(page), path).toEqual({ ads: 1, near: [] });
    }
  }
});

test('@regression the bar of the wheel is at the foot of a phone, and leaves with the wheel', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/tr/');
  const bar = page.getByRole('navigation').filter({ has: page.getByRole('button', { name: 'Geçmiş Sonuçlar' }) }).last();
  await expect(bar).toBeInViewport({ ratio: 1 });
  const box = (await bar.boundingBox())!;
  expect(Math.abs(box.y + box.height - 844)).toBeLessThanOrEqual(1);

  await page.getByRole('link', { name: /DevToolbox/ }).scrollIntoViewIfNeeded();
  await expect(bar).not.toBeInViewport();
});
