import type { Page } from '@playwright/test';

/** Page object for sharing the wheel: the share button, what it says and the link it makes. */
export class SharePage {
  constructor(private readonly page: Page) {}

  /**
   * Stands in for the system clipboard before the page loads; 'refused' is a browser that denies access.
   * The share sheet is taken away, so the link is always copied.
   */
  async useClipboard(access: 'allowed' | 'refused') {
    await this.page.addInitScript((mode) => {
      const copied: string[] = [];
      Object.assign(window, { copiedLinks: copied });
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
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

  /**
   * Runs the page as the app installed on a phone's home screen (display-mode: standalone, no address bar), with a
   * share sheet that records what it is given. 'closed' is a user who closes the sheet without sharing.
   */
  async useInstalledApp(sheet: 'shares' | 'closed' = 'shares') {
    await this.page.addInitScript((mode) => {
      const shared: { title?: string; url?: string; files?: File[] }[] = [];
      Object.assign(window, { sharedLinks: shared });
      const original = window.matchMedia.bind(window);
      window.matchMedia = (query: string) =>
        query === '(display-mode: standalone)'
          ? ({ ...original(query), matches: true, media: query } as MediaQueryList)
          : original(query);
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async (data: { title?: string; url?: string; files?: File[] }) => {
          if (mode === 'closed') throw new DOMException('closed', 'AbortError');
          shared.push(data);
        },
      });
      Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true });
    }, sheet);
  }

  sharedLinks(): Promise<{ title?: string; url?: string }[]> {
    return this.page.evaluate(() => (window as unknown as { sharedLinks: { title?: string; url?: string }[] }).sharedLinks);
  }

  /** The files given to the share sheet, with the letters a PNG file starts with. */
  sharedFiles(): Promise<{ title?: string; type: string; signature: string }[]> {
    return this.page.evaluate(() => {
      const shared = (window as unknown as { sharedLinks: { title?: string; files: File[] }[] }).sharedLinks;
      return Promise.all(
        shared.flatMap(({ title, files }) =>
          files.map(async (file) => ({ title, type: file.type, signature: (await file.text()).slice(1, 4) })),
        ),
      );
    });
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
