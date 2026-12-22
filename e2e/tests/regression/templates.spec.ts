import { expect, test } from '../../fixtures';
import { SharePage } from '../../pages/SharePage';
import { WheelPage } from '../../pages/WheelPage';

/**
 * Ready-made lists (issue #3, decision a): the 45 live templates stay, and the four first-version themes
 * (food, film, board games, team pairing) each have at least one list in the window.
 */
test.describe('ready-made lists @regression', () => {
  test('the window keeps every list and covers the four first-version themes', async ({ page }) => {
    const wheel = new WheelPage(page);
    await wheel.open();
    await wheel.openFromNav('Ready-made lists');

    const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });
    // 45 live templates plus Board Game Night, Team Pairing and IMDb Top 250.
    await expect(dialog.locator('section [data-template]')).toHaveCount(48);

    for (const title of ['What Should We Eat Today?', 'Movie Night', 'Board Game Night', 'Team Pairing']) {
      await expect(dialog.getByRole('button', { name: new RegExp(`^${title.replace(/[?]/g, '\\?')}`) })).toBeVisible();
    }
  });

  test('Team Pairing loads eight placeholder participants', async ({ page }) => {
    const wheel = new WheelPage(page);
    await wheel.open();
    await wheel.openFromNav('Ready-made lists');

    const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });
    await dialog.getByRole('button', { name: /^Team Pairing/ }).click();
    // With options already in the list the window asks how to add it; with an empty list it loads at once.
    const replace = dialog.getByRole('button', { name: 'Replace current list', exact: true });
    const loaded = page.getByText('Team Pairing loaded: 8 options. Replace the placeholder names with your own.', { exact: true });
    await expect(replace.or(loaded)).toBeVisible();
    if (await replace.isVisible()) await replace.click();

    await expect(loaded).toBeVisible();
    await wheel.expectOption('Participant 1');
    await wheel.expectOption('Participant 8');
  });

  test('IMDb Top 250 loads all 250 films onto one wheel', async ({ page }) => {
    const wheel = new WheelPage(page);
    await wheel.open();
    await wheel.openFromNav('Ready-made lists');

    const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });
    await dialog.getByRole('button', { name: /^IMDb Top 250 Movies/ }).click();
    const replace = dialog.getByRole('button', { name: 'Replace current list', exact: true });
    const loaded = page.getByText('IMDb Top 250 Movies loaded: 250 options.', { exact: true });
    await expect(replace.or(loaded)).toBeVisible();
    if (await replace.isVisible()) await replace.click();

    await expect(loaded).toBeVisible();
    // The list holds every film: none is cut by the option limit.
    await expect(page.getByRole('heading', { level: 2, name: 'Options 250' }).first()).toBeAttached();
    await wheel.expectOption('The Shawshank Redemption');
    await expect(page.getByText('Miracle in Cell No. 7', { exact: true }).first()).toBeAttached();
  });

  test('a ready-made list is shared with a short link that opens it', async ({ page, baseURL }) => {
    const share = new SharePage(page);
    await share.useClipboard('allowed');
    const wheel = new WheelPage(page);
    await wheel.open();
    await wheel.openFromNav('Ready-made lists');

    const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });
    await dialog.getByRole('button', { name: 'Share IMDb Top 250 Movies', exact: true }).click();
    await wheel.expectMessage('Link copied! Share it with your friends.');
    const link = (await share.copiedLinks()).at(-1)!;
    expect(link).toBe(`${baseURL}/#template=imdb-top-250`);

    // A fresh load, as when someone opens the link; a change of fragment alone does not reload the page.
    await page.goto('about:blank');
    await page.goto(link.replace(baseURL!, ''));
    await expect(share.openedNotice).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Options 250' }).first()).toBeAttached();
    await wheel.expectOption('The Shawshank Redemption');
  });

  test('the Share button sends an unchanged ready-made list as its short link', async ({ page, baseURL }) => {
    const share = new SharePage(page);
    await share.useClipboard('allowed');
    await page.goto('/#template=imdb-top-250');

    // 250 films do not fit in a list link, but the ready-made list's own link does.
    await expect(share.tooLongLine).toHaveCount(0);
    await share.button().click();
    expect((await share.copiedLinks()).at(-1)).toBe(`${baseURL}/#template=imdb-top-250`);

    // Once the list changes it is the user's own list, carried in the link: 249 films do not fit.
    await share.options.first().getByRole('button', { name: 'Delete option' }).click();
    await expect(share.tooLongLine).toBeVisible();
  });

  test('the wheel shows the ready-made list name as its title, and the link keeps a title the user writes', async ({ page, baseURL }) => {
    const share = new SharePage(page);
    await share.useClipboard('allowed');
    const wheel = new WheelPage(page);
    await wheel.open();
    await wheel.openFromNav('Ready-made lists');
    const dialog = page.getByRole('dialog', { name: 'Ready-made lists' });
    await dialog.getByRole('button', { name: /^IMDb Top 250 Movies/ }).click();
    const replace = dialog.getByRole('button', { name: 'Replace current list', exact: true });
    if (await replace.isVisible()) await replace.click();

    const title = page.getByRole('textbox', { name: 'Wheel title' });
    await expect(title).toHaveValue('IMDb Top 250 Movies');

    await title.fill('Friday movie night');
    await page.getByRole('button', { name: 'Share the wheel', exact: true }).click();
    const link = (await share.copiedLinks()).at(-1)!;
    expect(link).toBe(`${baseURL}/#template=imdb-top-250&title=Friday%20movie%20night`);

    await page.goto('about:blank');
    await page.goto(link.replace(baseURL!, ''));
    await expect(page.getByRole('textbox', { name: 'Wheel title' })).toHaveValue('Friday movie night');
    await expect(page.getByRole('heading', { level: 2, name: 'Options 250' }).first()).toBeAttached();
  });
});
