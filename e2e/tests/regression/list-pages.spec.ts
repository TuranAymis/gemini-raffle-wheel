import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../fixtures';
import { LIST_IDS, listTemplates, pagePath } from '../../../i18n';
import { MESSAGES } from '../../../i18n/messages';
import { TEMPLATES } from '../../../templates/data';
import { ToolPage } from '../../pages/ToolPage';

const optionsOf = (page: (typeof LIST_IDS)[number], locale: 'tr' | 'en') =>
  listTemplates(page).flatMap((id) => TEMPLATES.find((template) => template.id === id)!.options.map((option) => option[locale]));

test('@smoke @regression a ready-made list has its own page: spin it, read it, open it in the wheel', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const tool = new ToolPage(page);
  await tool.open('/en/movie-picker/');
  const movies = optionsOf('movies', 'en');
  await expect(page.locator('ol[aria-labelledby="list-options"] li')).toHaveText(movies);
  expect(movies).toContain(await tool.spin());

  await page.getByRole('link', { name: 'Edit this list in the wheel' }).click();
  await expect(page.getByRole('textbox', { name: 'Wheel title' })).toHaveValue('Movie picker');
  await expect(page.getByRole('region', { name: /^Options/ }).getByRole('listitem')).toHaveCount(movies.length);
});

test('@regression a page with two lists opens both of them in the wheel', async ({ page }) => {
  await page.goto('/en/would-you-rather/');
  await page.getByRole('link', { name: 'Edit this list in the wheel' }).click();
  await expect(page.getByRole('region', { name: /^Options/ }).getByRole('listitem')).toHaveCount(optionsOf('rather', 'en').length);
});

test('@regression every list page is served with its own heading, address and the whole list', async ({ request }) => {
  const map = await (await request.get('/sitemap.xml')).text();
  for (const id of LIST_IDS) {
    for (const locale of ['tr', 'en'] as const) {
      const path = pagePath(id, locale);
      const html = await (await request.get(path)).text();
      expect(html).toContain(`<html lang="${locale}"`);
      expect(html).toContain(`<link rel="canonical" href="https://kurala.fun${path}" />`);
      expect(html).toContain(`>${MESSAGES[`${id}.title`][locale]}</h1>`);
      // The list is the ordered list right under its own heading; the page's text has lists of its own.
      const list = html.split(`>${MESSAGES['list.options'][locale]}</h2>`)[1]!.split('</ol>')[0]!;
      expect(list.match(/<li>/g)).toHaveLength(optionsOf(id, locale).length);
      expect(map).toContain(`<loc>https://kurala.fun${path}</loc>`);
    }
  }
});

test('@regression the wheel links to every list page, and each opens', async ({ page }) => {
  await page.goto('/tr/');
  for (const id of LIST_IDS) {
    const name = MESSAGES[`${id}.title`].tr;
    await page.getByRole('navigation', { name: 'Hazır Şablonlar' }).getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${pagePath(id, 'tr')}$`));
    await expect(page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible();
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`@regression ${theme} theme: list pages have readable text and fit a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript((value) => localStorage.setItem('kurala-theme', value), theme);
    const tool = new ToolPage(page);
    // The longest list, the longest options and the shortest list.
    for (const path of ['/en/imdb-top-250/', '/en/would-you-rather/', '/en/truth-or-dare/']) {
      await tool.open(path);
      await tool.spin();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
      await page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));
      const { violations } = await new AxeBuilder({ page })
        .withRules(['color-contrast', 'label', 'button-name', 'link-name', 'heading-order', 'scrollable-region-focusable', 'list'])
        .analyze();
      expect(violations.flatMap(({ id, nodes }) => nodes.map((node) => `${path} ${id}: ${node.target.join(' ')}`))).toEqual([]);
    }
  });
}
