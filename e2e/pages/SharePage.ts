import type { Page } from '@playwright/test';

/** Page object for sharing the wheel: the share button, what it says and the link it makes. */
export class SharePage {
  constructor(private readonly page: Page) {}

  /** Stands in for the system clipboard before the page loads; 'refused' is a browser that denies access. */
  async useClipboard(access: 'allowed' | 'refused') {
    await this.page.addInitScript((mode) => {
      const copied: string[] = [];
      Object.assign(window, { copiedLinks: copied });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            if (mode === 'refused') throw new DOMException('denied', 'NotAllowedError');
            copied.push(text);
          },
        },
      });
    }, access);
  }

  copiedLinks(): Promise<string[]> {
    return this.page.evaluate(() => (window as unknown as { copiedLinks: string[] }).copiedLinks);
  }

  get panel() {
    return this.page.getByRole('region', { name: /^Options/ });
  }

  get options() {
    return this.panel.getByRole('listitem');
  }

  button(name = 'Share') {
    return this.page.getByRole('button', { name, exact: true });
  }

  get copiedIcon() {
    return this.page.getByTestId('share-copied-icon');
  }

  get linkField() {
    return this.page.getByRole('textbox', { name: 'Copy the link:' });
  }

  get openedNotice() {
    return this.page.getByText(
      'This wheel was opened from a link. Your changes are saved only in this browser.',
      { exact: true },
    );
  }

  get tooLongLine() {
    return this.panel.getByText('The list is too long for a link. Use fewer options.', { exact: true });
  }
}
