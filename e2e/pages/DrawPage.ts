import { expect, type Page } from '@playwright/test';

/** Page object for the name draw page. English copy. */
export class DrawPage {
  constructor(private readonly page: Page) {}

  async open(path = '/en/name-draw/') {
    await this.page.goto(path);
    await expect(this.page.getByLabel(path.startsWith('/tr/') ? 'Katılımcılar' : 'Participants', { exact: true })).toBeVisible();
  }

  get names() {
    return this.page.getByLabel('Participants', { exact: true });
  }

  get count() {
    return this.page.locator('#draw-count');
  }

  get places() {
    return this.page.getByTestId('draw-places');
  }

  /** The drawn names, winners first. */
  async drawn(): Promise<string[]> {
    return this.places.locator('li span:last-child').allTextContents();
  }

  get card() {
    return this.page.getByRole('img', { name: 'Result card with the names above' });
  }

  async setPlaces(winners: number, reserves: number) {
    await this.page.getByRole('spinbutton', { name: 'Winners' }).fill(String(winners));
    await this.page.getByRole('spinbutton', { name: 'Reserves' }).fill(String(reserves));
  }

  async draw() {
    await this.page.getByRole('button', { name: /^Draw/ }).click();
  }

  async importFile(name: string, content: string) {
    await this.page.getByLabel(/^Import CSV/).setInputFiles({ name, mimeType: 'text/csv', buffer: Buffer.from(content, 'utf8') });
  }
}
