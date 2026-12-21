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

  get tip() {
    return this.panel.getByText('Build your own list', { exact: true });
  }

  get importStatus() {
    return this.panel.getByTestId('import-status');
  }

  get nameCounter() {
    return this.panel.getByTestId('name-counter');
  }

  get importArea() {
    return this.panel.getByTestId('import-area');
  }

  /** The hidden file field; people use the button that is its label. */
  get importInput() {
    return this.panel.getByLabel(/^Bulk add/);
  }

  get importButton() {
    return this.panel.getByText(/^Bulk add/);
  }

  get nameInput() {
    return this.panel.getByPlaceholder(/^Add an option/);
  }

  async dismissTip() {
    await this.panel.getByRole('button', { name: 'Got it', exact: true }).click();
  }

  async removeExamplesFromTip() {
    await this.panel.getByRole('button', { name: 'Remove examples', exact: true }).click();
  }

  async loadExamples() {
    await this.panel.getByRole('button', { name: 'Load examples', exact: true }).click();
  }

  /** Picks a file in the import field, as a person would from the file chooser. */
  async importFile(name: string, content: string | Buffer, mimeType = 'text/csv') {
    const buffer = typeof content === 'string' ? Buffer.from(content, 'utf8') : content;
    await this.importInput.setInputFiles({ name, mimeType, buffer });
  }

  /** Drops a file on the import area, as a person would drag it from the desktop. */
  async dropFile(name: string, text: string, mimeType = 'text/csv') {
    const transfer = await this.page.evaluateHandle(
      ([fileName, fileText, type]) => {
        const data = new DataTransfer();
        data.items.add(new File([fileText], fileName, { type }));
        return data;
      },
      [name, text, mimeType] as const,
    );
    await this.importArea.dispatchEvent('dragover', { dataTransfer: transfer });
    await this.importArea.dispatchEvent('drop', { dataTransfer: transfer });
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
