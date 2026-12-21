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
    // 45 live templates plus Board Game Night and Team Pairing.
    await expect(dialog.locator('section button')).toHaveCount(47);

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
    const replace = dialog.getByRole('button', { name: 'Replace current list', exact: true });
    if (await replace.isVisible()) await replace.click();

    await wheel.expectMessage('Team Pairing loaded: 8 options. Replace the placeholder names with your own.');
    await wheel.expectOption('Participant 1');
    await wheel.expectOption('Participant 8');
  });
});
