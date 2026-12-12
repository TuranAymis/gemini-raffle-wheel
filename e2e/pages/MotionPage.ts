import type { Page } from '@playwright/test';

declare global {
  interface Window {
    pointerFlicks?: number[];
  }
}

/** Page object for what moves on screen: the pointer, the confetti, the result window and the option rows. */
export class MotionPage {
  constructor(private readonly page: Page) {}

  /** Records every value the pointer's flick takes. Call before the page is opened. */
  async recordPointer() {
    await this.page.addInitScript(() => {
      window.pointerFlicks = [];
      new MutationObserver((changes) => {
        for (const change of changes) {
          const value = (change.target as HTMLElement).getAttribute('data-pointer-flick');
          window.pointerFlicks?.push(Number(value));
        }
      }).observe(document, { subtree: true, attributeFilter: ['data-pointer-flick'] });
    });
  }

  pointerFlicks() {
    return this.page.evaluate(() => window.pointerFlicks ?? []);
  }

  /** The canvas the confetti draws on: it is added straight to the body and removed when the burst ends. */
  get confetti() {
    return this.page.locator('body > canvas');
  }

  get result() {
    return this.page.getByRole('dialog', { name: 'Decided!' });
  }

  resultAnimation() {
    return this.result.evaluate((element) => getComputedStyle(element).animationName);
  }

  get rows() {
    return this.page.getByRole('listitem').filter({ has: this.page.getByRole('button', { name: 'Delete option' }) });
  }

  rowAnimation(name: string) {
    return this.rows.filter({ hasText: name }).evaluate((element) => getComputedStyle(element).animationName);
  }
}
