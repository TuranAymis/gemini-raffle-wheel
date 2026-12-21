import { expect, test } from '../../fixtures';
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
    await expect(dialog.locator('section button')).toHaveCount(48);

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
});
