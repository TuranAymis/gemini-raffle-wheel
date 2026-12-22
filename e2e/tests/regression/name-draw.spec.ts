import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { expect, test } from '../../fixtures';
import { DrawPage } from '../../pages/DrawPage';

const NAMES = ['Ayşe Yılmaz', 'Mehmet Kaya', 'Zeynep Demir', 'Ali Çelik', 'Elif Şahin', 'Can Öztürk'];

test('@smoke @regression a draw picks winners and reserves and keeps every name in the browser', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(`${request.method()} ${request.url()} ${request.postData() ?? ''}`));

  const draw = new DrawPage(page);
  await draw.open();
  await draw.names.fill(NAMES.join('\n'));
  await draw.setPlaces(2, 2);
  await draw.draw();

  const drawn = await draw.drawn();
  expect(drawn).toHaveLength(4);
  expect(new Set(drawn).size).toBe(4);
  for (const name of drawn) expect(NAMES).toContain(name);

  // The card is a PNG made on the page; downloading it asks no server for anything.
  await expect(draw.card).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download the result card' }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^kurala-\d{4}-\d{2}-\d{2}\.png$/);
  expect(readFileSync(await download.path()).subarray(1, 4).toString()).toBe('PNG');

  const sent = requests.filter((request) => !request.includes(' blob:')).map(decodeURIComponent);
  for (const name of NAMES) for (const request of sent) expect(request).not.toContain(name.split(' ')[0]);
  expect(sent.filter((request) => !request.startsWith('GET http://localhost:') && !request.includes('stats.ventoride.com'))).toEqual([]);
  expect(page.url()).not.toContain('%');
});

test('@regression repeated names are removed, or count as extra chances', async ({ page }) => {
  const draw = new DrawPage(page);
  await draw.open();
  await draw.names.fill('Pat\nPAT\npat\nSam');
  await expect(draw.count).toContainText('People in the draw: 2');
  await expect(draw.count).toContainText('Repeated lines removed: 2');

  await page.getByRole('checkbox', { name: 'Remove repeated names' }).uncheck();
  await expect(draw.count).toContainText('Extra chances from repeated lines: 2');

  // Two people cannot fill three places, repeats or not.
  await draw.setPlaces(2, 1);
  await draw.draw();
  await expect(page.getByRole('alert')).toContainText('at least 3 different names');
  await expect(draw.places).toHaveCount(0);
});

test('@regression a file adds its names, and the list and result are still there after a reload', async ({ page }) => {
  const draw = new DrawPage(page);
  await draw.open();
  await draw.names.fill('Sam');
  await draw.importFile('names.csv', 'Name;Note\nPat;x\nKim;y\n');
  await expect(draw.names).toHaveValue('Sam\nPat\nKim');
  await draw.draw();
  const before = await draw.drawn();
  expect(before).toHaveLength(2);

  await page.reload();
  await expect(draw.names).toHaveValue('Sam\nPat\nKim');
  expect(await draw.drawn()).toEqual(before);
});

test('@regression a new draw can be taken back to the earlier result', async ({ page }) => {
  const draw = new DrawPage(page);
  await draw.open();
  await draw.names.fill(Array.from({ length: 300 }, (_, i) => `Person ${i}`).join('\n'));
  await draw.setPlaces(5, 5);
  await draw.draw();
  const first = await draw.drawn();
  await draw.draw();
  await expect.poll(() => draw.drawn()).not.toEqual(first);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect.poll(() => draw.drawn()).toEqual(first);
});

test('@regression a wheel from My wheels becomes the list', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem('kurala-saved-wheels', JSON.stringify([{ id: 'w1', title: 'Team', options: ['Pat', 'Sam', 'Kim'], savedAt: 1 }])),
  );
  const draw = new DrawPage(page);
  await draw.open();
  await page.getByLabel('Take the list from My wheels').selectOption({ label: 'Team' });
  await expect(draw.names).toHaveValue('Pat\nSam\nKim');
  await expect(page.getByLabel('Name of the draw')).toHaveValue('Team');
});

test('@regression the wheel and the name draw lead to each other in the same language', async ({ page }) => {
  await page.goto('/tr/');
  await page.getByRole('link', { name: 'Kura Çek', exact: true }).click();
  await expect(page).toHaveURL(/\/tr\/kura-cekme\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Kura Çekme' })).toBeVisible();

  await page.getByLabel('Dil', { exact: true }).selectOption('de');
  await expect(page).toHaveURL(/\/en\/name-draw\/#lang=de$/);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: 'Namen auslosen' })).toBeVisible();
  await page.getByRole('link', { name: 'Rad', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Drehen', exact: true }).first()).toBeVisible();
});

for (const theme of ['light', 'dark'] as const) {
  test(`@regression ${theme} theme: the name draw has readable text and fits a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript((value) => localStorage.setItem('kurala-theme', value), theme);
    const draw = new DrawPage(page);
    await draw.open();
    await draw.names.fill([...NAMES, 'AYŞE YILMAZ', 'W'.repeat(60)].join('\n'));
    await draw.setPlaces(4, 3);
    await draw.draw();
    await expect(draw.card).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    await page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));
    const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast', 'label', 'button-name', 'link-name', 'heading-order']).analyze();
    expect(violations.flatMap(({ id, nodes }) => nodes.map((node) => `${id}: ${node.target.join(' ')}`))).toEqual([]);
  });
}
