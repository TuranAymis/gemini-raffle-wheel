import { defineConfig, devices } from '@playwright/test';

// Checks the published site (kurala.fun). It starts nothing and changes nothing; see docs/DEPLOY.md.
// Run: npm run test:live
export default defineConfig({
  testDir: './live',
  timeout: 60_000,
  retries: 1,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: process.env.LIVE_BASE_URL ?? 'https://kurala.fun',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
