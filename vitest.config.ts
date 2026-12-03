import path from 'path';
import { configDefaults, defineConfig } from 'vitest/config';

// Unit tests only: the Playwright specs under e2e/ run through `npm run test:e2e`.
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  test: {
    exclude: [...configDefaults.exclude, 'e2e/**'],
  },
});
