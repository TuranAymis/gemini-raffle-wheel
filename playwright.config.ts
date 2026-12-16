import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;

export default defineConfig({
  testDir: './e2e/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
  },
  projects: [
    // The full browser: at zoom levels other than 100% the light headless shell does not paint a blurred backdrop.
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chromium' } },
    // How the message is painted depends on the browser engine, so that spec runs in all three.
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, testMatch: /toast\.spec\.ts/ },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, testMatch: /toast\.spec\.ts/ },
  ],
  // The production build, served as it ships.
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
