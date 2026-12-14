import { expect, type Page } from '@playwright/test';

/** Page object for the option list, its empty state and the message with its undo offer. English copy. */
export class OptionsPanelPage {
  constructor(private readonly page: Page) {}

  private get panel() {
    return this.page.getByRole('region', { name: /^Options/ });
  }

  get emptyTitle() {
    return this.panel.getByText('Your option list is empty', { exact: true });
  }

  get undo() {
    return this.page.getByRole('button', { name: 'Undo', exact: true });
  }

  option(name: string) {
    return this.panel.getByRole('listitem').filter({ hasText: name });
  }

  get optionNames() {
    return this.panel.getByRole('listitem');
  }

  /** On phones the list is a sheet opened from the bottom bar; on desktop it is always there. */
  async openOnPhone() {
    await this.page.getByRole('navigation').getByRole('button', { name: 'Options' }).click();
  }

  async clear() {
    await this.panel.getByRole('button', { name: 'Clear', exact: true }).click();
    await this.page.getByRole('button', { name: 'Yes, clear', exact: true }).click();
    await expect(this.page.getByRole('dialog')).toHaveCount(0);
  }

  async remove(name: string) {
    await this.option(name).getByRole('button').click();
  }

  /** Moves the pointer away, so it does not keep the message open. */
  async leaveMessage() {
    await this.page.mouse.move(0, 0);
    await this.page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  }
}
