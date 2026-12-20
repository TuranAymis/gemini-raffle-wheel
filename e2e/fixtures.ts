import { test as base, expect } from '@playwright/test';

export const ANALYTICS_HOST = /^https:\/\/stats\.ventoride\.com\//;

/**
 * Every test runs with the analytics script replaced by an empty one, so the suite never reaches an
 * external service. Tests that check outgoing requests still see the blocked call and can ignore it.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(ANALYTICS_HOST, (route) =>
      route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }),
    );
    await use(page);
  },
});

export { expect };
