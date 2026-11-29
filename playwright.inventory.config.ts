import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/inventory',
  workers: 1,
  timeout: 60000,
  use: { baseURL: 'http://localhost:4200', headless: true, trace: 'retain-on-failure' },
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
      command: 'npm run api:dotnet',
      url: 'http://localhost:4401/inventory/health',
      reuseExistingServer: true,
      timeout: 120000,
    },
  ],
});
