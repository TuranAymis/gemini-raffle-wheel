import { expect, type Page } from '@playwright/test';

/**
 * Page object for the wheel screen: adding options, spinning and reading the result. Specs describe what
 * a person does; labels, placeholders and the English copy live here.
 */
export class WheelPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
    await expect(this.page.getByRole('heading', { level: 1, name: 'Kurala' })).toBeAttached();
  }

  private get optionInput() {
    return this.page.getByPlaceholder(/^Add an option/);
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

  async expectOption(name: string) {
    await expect(this.page.getByText(name, { exact: true }).first()).toBeVisible();
  }
}
