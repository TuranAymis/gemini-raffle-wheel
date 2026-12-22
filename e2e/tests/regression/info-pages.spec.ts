import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../fixtures';
import { INFO_IDS, pagePath } from '../../../i18n';
import { CONTACT_EMAIL, INFO } from '../../../i18n/info';
import { MESSAGES } from '../../../i18n/messages';

test('@smoke @regression privacy, about and contact are linked at the foot of the wheel, the tools and each other', async ({ page }) => {
  for (const start of ['/tr/', '/tr/yazi-tura/', '/tr/film-onerisi/', '/tr/gizlilik/']) {
    for (const id of INFO_IDS) {
      await page.goto(start);
      await page.getByRole('navigation', { name: 'Kurala.fun' }).getByRole('link', { name: MESSAGES[`${id}.title`].tr, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${pagePath(id, 'tr')}$`));
      await expect(page.locator('article')).toContainText(INFO[id].tr.intro);
    }
  }
});

test('@regression the contact address opens the mail program', async ({ page }) => {
  for (const path of ['/tr/iletisim/', '/en/contact/', '/tr/gizlilik/', '/en/privacy/']) {
    await page.goto(path);
    await expect(page.locator('article').getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  }
});

test('@regression the text follows the language; languages without one get the English text and keep their own menus', async ({ page }) => {
  await page.goto('/tr/hakkinda/');
  await page.getByRole('combobox').selectOption('en');
  await expect(page).toHaveURL(/\/en\/about\/$/);
  await expect(page.locator('article')).toContainText(INFO.about.en.intro);

  await page.getByRole('combobox').selectOption('de');
  await expect(page.locator('article')).toHaveAttribute('lang', 'en');
  await page.locator('article').getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kontakt');
});

test('@regression the built pages hold the whole text and are on the site map', async ({ request }) => {
  const map = await (await request.get('/sitemap.xml')).text();
  for (const id of INFO_IDS) {
    for (const locale of ['tr', 'en'] as const) {
      const path = pagePath(id, locale);
      const html = await (await request.get(path)).text();
      expect(html).toContain(`<link rel="canonical" href="https://kurala.fun${path}" />`);
      expect(html).toContain(`>${MESSAGES[`${id}.title`][locale]}</h1>`);
      for (const block of INFO[id][locale].blocks) if (block.kind === 'text') expect(html).toContain(block.text);
      expect(map).toContain(`<loc>https://kurala.fun${path}</loc>`);
    }
  }
});

test('@regression the site connects only where the privacy text says, and sets no cookies', async ({ page, context }) => {
  const hosts = new Set<string>();
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http')) hosts.add(url.hostname);
  });
  const own = new URL((await page.goto('/en/'))!.url()).hostname;
  for (const path of ['/en/name-draw/', '/en/movie-picker/', '/en/privacy/']) await page.goto(path);
  await page.waitForLoadState('networkidle');
  expect([...hosts].filter((host) => host !== own && host !== 'stats.ventoride.com')).toEqual([]);
  expect(await context.cookies()).toEqual([]);

  hosts.clear();
  await page.goto('/en/contact/#lang=ja');
  await expect(page.locator('#kurala-cjk-font')).toBeAttached();
  await page.waitForLoadState('networkidle');
  expect([...hosts].filter((host) => ![own, 'stats.ventoride.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(host))).toEqual([]);
});

for (const scheme of ['light', 'dark'] as const) {
  test(`@regression the text pages are accessible and fit a phone (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 390, height: 844 });
    for (const id of INFO_IDS) {
      await page.goto(pagePath(id, 'tr'));
      await expect(page.locator('article')).toBeVisible();
      expect((await new AxeBuilder({ page }).analyze()).violations.map((violation) => violation.id)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });
}
