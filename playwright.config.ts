import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  testIgnore: ['pwa/**', 'inventory/**'],
  fullyParallel: true,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:4200',
    headless: true,
    trace: 'retain-on-failure',
    viewport: { width: 1440, height: 1000 },
  },
  webServer: [
    {
      command: 'npm start -- --host 127.0.0.1',
      url: 'http://localhost:4200',
      reuseExistingServer: true,
      timeout: 180000,
    },
    {
      command: 'npm run api',
      url: 'http://localhost:4300/api/health',
      reuseExistingServer: true,
      timeout: 30000,
    },
    {
      command: 'npm run ssr -- --host 127.0.0.1',
      url: 'http://localhost:4202/prompt-181',
      reuseExistingServer: true,
      timeout: 180000,
    },
  ],
});
