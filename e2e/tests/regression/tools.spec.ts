import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../fixtures';
import { ToolPage } from '../../pages/ToolPage';

const PAGES = [
  ['/en/flip-a-coin/', '/tr/yazi-tura/', 'Flip a coin', 'Yazı Tura'],
  ['/en/what-to-cook/', '/tr/bugun-ne-pisirsem/', 'What should I cook today?', 'Bugün Ne Pişirsem?'],
  ['/en/random-number/', '/tr/rastgele-sayi/', 'Random number', 'Rastgele Sayı'],
  ['/en/roll-dice/', '/tr/zar-at/', 'Roll dice', 'Zar At'],
  ['/en/yes-or-no-wheel/', '/tr/evet-hayir-carki/', 'Yes or no wheel', 'Evet Hayır Çarkı'],
  ['/en/questions-for-couples/', '/tr/sevgiliye-sorulacak-sorular/', 'Questions for couples', 'Sevgiliye Sorulacak Sorular'],
  ['/en/rock-paper-scissors/', '/tr/tas-kagit-makas/', 'Rock paper scissors', 'Taş Kağıt Makas'],
  ['/en/countdown-timer/', '/tr/geri-sayim/', 'Countdown timer', 'Geri Sayım'],
] as const;

test('@smoke @regression the coin counts its flips, and the count can be reset', async ({ page }) => {
  const tool = new ToolPage(page);
  await tool.open('/en/flip-a-coin/');
  let heads = 0;
  for (let flips = 1; flips <= 3; flips++) {
    await tool.button('Flip the coin').click();
    await expect(tool.result).toHaveText(/^(Heads|Tails)$/);
    if ((await tool.result.textContent()) === 'Heads') heads++;
    await expect(page.getByTestId('coin-score')).toHaveText(`Heads: ${heads} · Tails: ${flips - heads}`);
  }
  await tool.button('Reset the count').click();
  await expect(page.getByTestId('coin-score')).toHaveText('Heads: 0 · Tails: 0');
});

test('@regression the side the coin shows is the side it names', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const tool = new ToolPage(page);
  await tool.open('/en/flip-a-coin/');
  for (let flips = 0; flips < 12; flips++) {
    await tool.button('Flip the coin').click();
    const named = await tool.result.textContent();
    const turn = await page.getByTestId('coin').evaluate((coin) => Number(/rotateX\((\d+)deg\)/.exec(coin.style.transform)![1]));
    expect(turn % 360).toBe(named === 'Heads' ? 0 : 180);
  }
});

test('@smoke @regression numbers come from the range, without repeats', async ({ page }) => {
  const tool = new ToolPage(page);
  await tool.open('/en/random-number/');
  await tool.setNumbers(-3, 6, 10);
  await tool.button('Pick a number').click();
  expect((await tool.numbers()).sort((a, b) => a - b)).toEqual([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6]);

  await tool.setNumbers(1, 3, 4);
  await tool.button('Pick a number').click();
  await expect(page.getByRole('alert')).toContainText('This range has only 3 different numbers.');

  await page.getByRole('checkbox', { name: 'No repeats' }).uncheck();
  await tool.button('Pick a number').click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  const picked = await tool.numbers();
  expect(picked).toHaveLength(4);
  for (const value of picked) expect([1, 2, 3]).toContain(value);

  await tool.setNumbers(9, 3, 1);
  await tool.button('Pick a number').click();
  await expect(page.getByRole('alert')).toContainText("The smallest number can't be larger than the largest.");
});

test('@smoke @regression the dice show as many sides as asked, and their total', async ({ page }) => {
  const tool = new ToolPage(page);
  await tool.open('/en/roll-dice/');
  for (const count of [1, 6]) {
    await page.getByRole('radio', { name: String(count), exact: true }).check();
    await tool.button('Roll').click();
    const dice = tool.result.getByRole('img');
    await expect(dice).toHaveCount(count);
    let total = 0;
    for (const die of await dice.all()) {
      const value = Number(await die.getAttribute('aria-label'));
      expect(await die.locator('circle').count()).toBe(value);
      total += value;
    }
    await expect(tool.result.getByText(/^Total/)).toHaveText(count === 1 ? [] : [`Total: ${total}`]);
  }
});

test('@regression the dish comes from the chosen kind, and the list opens in the wheel', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const tool = new ToolPage(page);
  await tool.open('/en/what-to-cook/');
  await page.getByRole('radio', { name: 'Soup' }).check();
  expect(await tool.spin()).toMatch(/soup$/);

  await page.getByRole('link', { name: 'Edit this list in the wheel' }).click();
  await expect(page.getByRole('textbox', { name: 'Wheel title' })).toHaveValue('What should I cook today?');
  await expect(page.getByRole('region', { name: /^Options/ }).getByRole('listitem')).toHaveCount(6);
});

test('@regression the wheel answers the question, and the question stays in the browser', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const requests: string[] = [];
  page.on('request', (request) => requests.push(decodeURIComponent(`${request.url()} ${request.postData() ?? ''}`)));
  const tool = new ToolPage(page);
  await tool.open('/en/yes-or-no-wheel/');
  await page.getByLabel('Your question').fill('Zeppelin tonight?');
  expect(await tool.spin()).toMatch(/^(Yes|No)$/);
  await expect(tool.result).toContainText('Zeppelin tonight?');

  await page.getByRole('checkbox', { name: 'Add “Maybe”' }).check();
  expect(await tool.spin()).toMatch(/^(Yes|No|Maybe)$/);

  for (const request of requests) expect(request).not.toContain('Zeppelin');
  expect(page.url()).not.toContain('Zeppelin');
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain('Zeppelin');
});

test('@smoke @regression every question of a topic comes once before any comes back', async ({ page }) => {
  const tool = new ToolPage(page);
  await tool.open('/en/questions-for-couples/');
  await page.getByRole('radio', { name: 'Memories' }).check();
  const drawn: string[] = [];
  for (let n = 1; n <= 12; n++) {
    await tool.button('Draw a question').click();
    await expect(tool.result).toContainText(`${n} of 12`);
    drawn.push((await tool.result.locator('p').first().textContent())!);
  }
  expect(new Set(drawn).size).toBe(12);
  const listed = await page.getByRole('heading', { level: 3, name: 'Memories' }).locator('xpath=following-sibling::ol/li').allTextContents();
  expect([...drawn].sort()).toEqual([...listed].sort());

  await tool.button('Draw a question').click();
  await expect(tool.result).toContainText('1 of 12');
  expect(await tool.result.locator('p').first().textContent()).not.toBe(drawn[11]);
});

test('@smoke @regression rock paper scissors: the outcome follows the moves, and the score adds up', async ({ page }) => {
  const tool = new ToolPage(page);
  await tool.open('/en/rock-paper-scissors/');
  const beats: Record<string, string> = { Rock: 'Scissors', Scissors: 'Paper', Paper: 'Rock' };
  const score = { win: 0, lose: 0, draw: 0 };
  for (const mine of ['Rock', 'Paper', 'Scissors', 'Rock', 'Paper', 'Scissors']) {
    await tool.button(mine).click();
    const [shown, other] = await tool.result.locator('svg + p').allTextContents();
    expect(shown).toBe(mine);
    const result = mine === other ? 'draw' : beats[mine] === other ? 'win' : 'lose';
    score[result]++;
    await expect(page.getByTestId('rps-outcome')).toHaveText({ win: 'You win', lose: 'The computer wins', draw: "It's a draw" }[result]);
    await expect(page.getByTestId('rps-score')).toHaveText(`You: ${score.win} · Computer: ${score.lose} · Draws: ${score.draw}`);
  }
  await tool.button('Reset the score').click();
  await expect(page.getByTestId('rps-score')).toHaveText('You: 0 · Computer: 0 · Draws: 0');
});

test('@smoke @regression the countdown pauses, goes on and says when the time is up', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-22T09:00:00Z') });
  const tool = new ToolPage(page);
  await tool.open('/en/countdown-timer/');
  const title = await page.title();
  const clock = page.getByTestId('countdown-clock');
  await tool.button('3 min').click();
  await expect(clock).toHaveText('3:00');
  await tool.button('Start').click();
  await expect(page.getByRole('spinbutton', { name: 'Minutes' })).toBeDisabled();

  await page.clock.runFor(60_000);
  await expect(clock).toHaveText('2:00');
  await expect(page).toHaveTitle('2:00 · Countdown timer');

  await tool.button('Pause').click();
  await page.clock.runFor(30_000);
  await expect(clock).toHaveText('2:00');
  await tool.button('Continue').click();

  // A page that slept in the background is right again as soon as it wakes up.
  await page.clock.fastForward(119_000);
  await expect(clock).toHaveText('0:01');
  await expect(tool.result).toHaveText('');
  await page.clock.runFor(1_200);
  await expect(tool.result).toHaveText("Time's up!");
  await expect(clock).toHaveText('0:00');
  await expect(page).toHaveTitle(title);

  await tool.button('Reset').click();
  await expect(clock).toHaveText('3:00');
});

test('@regression a countdown of nothing does not start', async ({ page }) => {
  const tool = new ToolPage(page);
  await tool.open('/en/countdown-timer/');
  await page.getByRole('spinbutton', { name: 'Minutes' }).fill('0');
  await tool.button('Start').click();
  await expect(page.getByRole('alert')).toContainText('Set a time first.');
  await expect(tool.button('Start')).toBeVisible();
});

test('@regression every page leads to the others in the same language', async ({ page }) => {
  await page.goto('/tr/');
  for (const [, path, , heading] of PAGES) {
    await page.getByRole('navigation', { name: 'Diğer araçlar' }).getByRole('link', { name: heading, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible();
  }
  await page.getByLabel('Dil', { exact: true }).selectOption('de');
  await expect(page).toHaveURL(/\/en\/countdown-timer\/#lang=de$/);
  await page.getByRole('navigation', { name: 'Weitere' }).getByRole('link').first().click();
  await expect(page).toHaveURL(/\/en\/name-draw\/#lang=de$/);
});

test('@regression every page is served with its own title, address and text', async ({ request }) => {
  const map = await (await request.get('/sitemap.xml')).text();
  const titles = new Set<string>();
  for (const [en, tr, enHeading, trHeading] of PAGES) {
    for (const [path, heading] of [[en, enHeading], [tr, trHeading]] as const) {
      const html = await (await request.get(path)).text();
      expect(html).toContain(`<link rel="canonical" href="https://kurala.fun${path}" />`);
      expect(html).toContain(`>${heading}</h1>`);
      titles.add(/<title>([^<]+)<\/title>/.exec(html)![1]!);
      expect(map).toContain(`<loc>https://kurala.fun${path}</loc>`);
    }
  }
  expect(titles.size).toBe(PAGES.length * 2);
});

for (const theme of ['light', 'dark'] as const) {
  test(`@regression ${theme} theme: every tool has readable text and fits a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript((value) => localStorage.setItem('kurala-theme', value), theme);
    const tool = new ToolPage(page);
    const act: Record<string, () => Promise<unknown>> = {
      '/en/flip-a-coin/': () => tool.button('Flip the coin').click(),
      '/en/what-to-cook/': () => tool.spin(),
      '/en/random-number/': async () => {
        await tool.setNumbers(-1_000_000_000, -999_999_990, 1);
        await tool.button('Pick a number').click();
      },
      '/en/roll-dice/': async () => {
        await page.getByRole('radio', { name: '6', exact: true }).check();
        await tool.button('Roll').click();
      },
      '/en/yes-or-no-wheel/': async () => {
        await page.getByLabel('Your question').fill('W'.repeat(120));
        await tool.spin();
      },
      '/en/questions-for-couples/': () => tool.button('Draw a question').click(),
      '/en/rock-paper-scissors/': () => tool.button('Paper').click(),
      '/en/countdown-timer/': async () => {
        await page.getByRole('spinbutton', { name: 'Hours' }).fill('23');
        await tool.button('Start').click();
        await tool.button('Pause').click();
      },
    };
    for (const [path] of PAGES) {
      await tool.open(path);
      await act[path]!();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
      await page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));
      const { violations } = await new AxeBuilder({ page })
        .withRules(['color-contrast', 'label', 'button-name', 'link-name', 'heading-order', 'svg-img-alt', 'nested-interactive'])
        .analyze();
      expect(violations.flatMap(({ id, nodes }) => nodes.map((node) => `${path} ${id}: ${node.target.join(' ')}`))).toEqual([]);
    }
  });
}
