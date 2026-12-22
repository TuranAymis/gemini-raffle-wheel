import { expect, type Page } from '@playwright/test';

/** Page object for the tools that have an address of their own: coin, dish, number, dice, yes or no. English copy. */
export class ToolPage {
  constructor(private readonly page: Page) {}

  async open(path: string) {
    await this.page.goto(path);
    // The starting text of the built page has the same heading; the result line exists only once the tool runs.
    await expect(this.result).toBeAttached();
  }

  get result() {
    return this.page.getByTestId('tool-result');
  }

  button(name: string) {
    return this.page.getByRole('button', { name, exact: true });
  }

  async setNumbers(smallest: number, largest: number, count: number) {
    await this.page.getByRole('spinbutton', { name: 'Smallest' }).fill(String(smallest));
    await this.page.getByRole('spinbutton', { name: 'Largest' }).fill(String(largest));
    await this.page.getByRole('spinbutton', { name: 'How many' }).fill(String(count));
  }

  /** The numbers in the result, in the order they are shown. */
  async numbers(): Promise<number[]> {
    return (await this.result.locator('span').allTextContents()).map((text) => Number(text.replaceAll(',', '')));
  }

  /** Spins the wheel and gives back what it stopped on. */
  async spin(): Promise<string> {
    await this.button('Spin').click();
    await expect(this.result.locator('p').last()).toBeVisible({ timeout: 15_000 });
    return (await this.result.locator('p').last().textContent())!;
  }
}
