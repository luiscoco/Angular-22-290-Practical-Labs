import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/pwa',
  workers: 1,
  use: { baseURL: 'http://localhost:4400', headless: true, serviceWorkers: 'allow' },
  webServer: [
    { command: 'npm run serve:pwa', url: 'http://localhost:4400', reuseExistingServer: true },
    { command: 'npm run api', url: 'http://localhost:4300/api/health', reuseExistingServer: true },
  ],
});
