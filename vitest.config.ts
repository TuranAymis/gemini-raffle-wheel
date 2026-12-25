import path from 'path';
import { configDefaults, defineConfig } from 'vitest/config';

// Unit tests only: the Playwright specs under e2e/ and live/ run through `npm run test:e2e` and `npm run test:live`.
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  test: {
    exclude: [...configDefaults.exclude, 'e2e/**', 'live/**'],
  },
});
