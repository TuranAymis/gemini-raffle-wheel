import { expect, test } from '../../fixtures';
import { MotionPage } from '../../pages/MotionPage';
import { WheelPage } from '../../pages/WheelPage';

/**
 * Design system section 6, in both settings of the system's motion preference. The normal run is the control:
 * without it, the reduced run would also pass on a page where nothing moves at all.
 */
const MODES = [
  // The spin is still going just before `before`, and has ended by `after` (milliseconds).
  { reducedMotion: 'reduce', before: 1400, after: 1700 },
  { reducedMotion: 'no-preference', before: 4300, after: 4500 },
] as const;

for (const { reducedMotion, before, after } of MODES) {
  const reduced = reducedMotion === 'reduce';

  test(`@regression motion preference "${reducedMotion}": spin length, pointer, confetti and result window`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    // Every spin takes the same random numbers: 4375 ms (1500 ms reduced) and a stop 135 degrees past full turns.
    await page.addInitScript(() => {
      Math.random = () => 0.375;
    });
    await page.clock.install();
    const wheel = new WheelPage(page);
    const motion = new MotionPage(page);
    await motion.recordPointer();
    await wheel.open();

    // At 135 degrees the pointer is on the seventh of the ten example slices.
    await expect(motion.rows).toHaveCount(10);
    const expected = (await motion.rows.allInnerTexts())[6]!.replace('✕', '').trim();

    await page.clock.pauseAt(Date.now() + 60_000);
    await wheel.spin();
    await page.clock.runFor(before);
    await expect(motion.result).toHaveCount(0);
    await page.clock.runFor(after - before);
    await expect(motion.result).toBeVisible();
    await expect(motion.result.getByText(expected, { exact: true })).toBeVisible();
    expect(await motion.resultAnimation()).toBe(reduced ? 'none' : 'modal-in');

    const flicks = await motion.pointerFlicks();
    expect(flicks.length).toBeGreaterThan(0);
    if (reduced) expect(flicks.every((degrees) => degrees === 0)).toBe(true);
    else expect(Math.max(...flicks)).toBeGreaterThan(0);

    // The first burst comes a quarter of a second after the result.
    await page.clock.runFor(300);
    await expect(motion.confetti).toHaveCount(reduced ? 0 : 1);
    // It is over 1.2 seconds after the result, particles included.
    await page.clock.runFor(1000);
    await expect(motion.confetti).toHaveCount(0);
  });

  test(`@regression motion preference "${reducedMotion}": only an added row slides in`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    const wheel = new WheelPage(page);
    const motion = new MotionPage(page);
    await wheel.open();
    const first = (await motion.rows.allInnerTexts())[0]!.replace('✕', '').trim();

    await wheel.addOption('Pizza');
    expect(await motion.rowAnimation('Pizza')).toBe(reduced ? 'none' : 'row-in');
    expect(await motion.rowAnimation(first)).toBe('none');
  });
}
