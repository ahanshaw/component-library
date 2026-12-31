import { defineConfig } from '@playwright/test';

const externalBaseURL = process.env.COMPONENT_TEST_BASE_URL;

export default defineConfig({
  testDir: './src',
  use: {
    baseURL: externalBaseURL ?? 'http://127.0.0.1:5173',
  },
  ...(!externalBaseURL && {
    webServer: {
      command: 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort',
      url: 'http://127.0.0.1:5173/',
      reuseExistingServer: !process.env.CI,
      timeout: 30_000,
    },
  }),
});
