import { expect, type Page } from '@playwright/test';

/**
 * Page object for the wheel screen: adding options, spinning and reading the result. Specs describe what
 * a person does; labels, placeholders and the English copy live here.
 */
export class WheelPage {
  constructor(private readonly page: Page) {}

  /** Picks the theme before the page loads, the same way a saved choice would. */
  async useTheme(theme: 'light' | 'dark') {
    await this.page.addInitScript((value) => localStorage.setItem('kurala-theme', value), theme);
  }

  /** Playwright's WebKit for Windows has no Web Audio, unlike Safari: a silent stand-in lets the wheel spin there. */
  async useSilentAudioIfMissing() {
    await this.page.addInitScript(() => {
      if (window.AudioContext) return;
      const param = { setValueAtTime() {}, exponentialRampToValueAtTime() {} };
      const node = { frequency: param, gain: param, connect() {}, start() {}, stop() {} };
      Object.assign(window, {
        AudioContext: class {
          currentTime = 0;
          destination = node;
          createOscillator = () => node;
          createGain = () => node;
        },
      });
    });
  }

  async open() {
    await this.page.goto('/');
    await expect(this.page.getByRole('heading', { level: 1, name: 'Kurala' })).toBeAttached();
  }

  private get optionInput() {
    return this.page.getByPlaceholder(/^Add an option/);
  }

  /** Opens a window from the top navigation, e.g. "Past results", and waits for it. */
  async openFromNav(name: string) {
    await this.page.getByRole('navigation').getByRole('button', { name, exact: true }).click();
    await expect(this.page.getByRole('dialog', { name })).toBeVisible();
  }

  async pickTemplate(title: string) {
    await this.page.getByRole('dialog').getByRole('button', { name: title }).click();
  }

  async askToClear() {
    await this.page.getByRole('button', { name: 'Clear', exact: true }).click();
    await expect(this.page.getByRole('dialog')).toBeVisible();
  }

  async closeDialog() {
    await this.page.keyboard.press('Escape');
    await expect(this.page.getByRole('dialog')).toHaveCount(0);
  }

  async addOption(name: string) {
    await this.optionInput.fill(name);
    await this.page.getByRole('button', { name: 'Add', exact: true }).click();
  }

  async spin() {
    await this.page.getByRole('button', { name: 'Spin', exact: true }).first().click();
  }

  async expectMessage(message: string) {
    await expect(this.page.getByText(message, { exact: true })).toBeVisible();
  }

  async expectResult() {
    // The wheel takes about four seconds to settle before the result dialog opens.
    await expect(this.page.getByRole('dialog', { name: 'Decided!' })).toBeVisible({ timeout: 15_000 });
  }

  async copyResult() {
    await this.page.getByRole('dialog', { name: 'Decided!' }).getByRole('button', { name: 'Share / copy result', exact: true }).click();
  }

  async expectOption(name: string) {
    await expect(this.page.getByText(name, { exact: true }).first()).toBeVisible();
  }
}
