import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/api',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.API_URL ?? 'http://localhost:3005',
  },
});
