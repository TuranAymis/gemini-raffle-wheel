import { readFileSync } from 'node:fs';
import { expect, test } from '../e2e/fixtures'; // replaces the analytics script, so a check never counts as a visit
import { WheelPage } from '../e2e/pages/WheelPage';

const repoFile = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').trim();

test('the wheel opens without a script error, takes options and reaches a result', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const wheel = new WheelPage(page);
  await wheel.open();
  await wheel.addOption('Pizza');
  await wheel.addOption('Sushi');
  await wheel.expectOption('Sushi');
  await wheel.spin();
  await wheel.expectResult();
  expect(errors).toEqual([]);
});

test('every page in the site map opens, and the files it loads are there', async ({ request }) => {
  const map = await request.get('/sitemap.xml');
  expect(map.status(), 'sitemap.xml').toBe(200);
  const pages = [...(await map.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]!).pathname);
  expect(pages.length, 'pages in the site map').toBeGreaterThan(20);

  const broken: string[] = [];
  const files = new Set<string>();
  for (const path of pages) {
    const response = await request.get(path);
    const html = await response.text();
    if (response.status() !== 200) broken.push(`${path} -> ${response.status()}`);
    // A missing page falls back to another page's HTML on some hosts: the canonical address tells them apart.
    else if (!new RegExp(`<link rel="canonical" href="[^"]*${path}"`).test(html)) broken.push(`${path} -> another page`);
    for (const [, file] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) files.add(file!);
  }
  expect(files.size, 'scripts and styles').toBeGreaterThan(0);
  for (const file of files) {
    const response = await request.get(file);
    if (response.status() !== 200) broken.push(`${file} -> ${response.status()}`);
  }
  expect(broken).toEqual([]);
});

test('ads.txt and the site map line in robots.txt are the ones in the repository', async ({ request }) => {
  expect((await (await request.get('/ads.txt')).text()).trim()).toBe(repoFile('public/ads.txt'));
  // Cloudflare may add its own lines to robots.txt, so only ours is looked for.
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://kurala.fun/sitemap.xml');
});

test('the privacy page opens', async ({ page }) => {
  const info = JSON.parse(repoFile('i18n/pages.json')).info as Record<string, Record<string, string>>;
  await page.goto(info.privacy!.en!);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/privacy/i);
});
