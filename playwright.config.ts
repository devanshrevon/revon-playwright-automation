import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const WEB_APP_URL = process.env.WEB_APP_URL || 'https://v10-frontend-v10.up.railway.app';
const HEADLESS = process.env.HEADLESS !== 'false';
const DEFAULT_TIMEOUT = parseInt(process.env.DEFAULT_TIMEOUT || '30000', 10);
const NAVIGATION_TIMEOUT = parseInt(process.env.NAVIGATION_TIMEOUT || '60000', 10);
const MAX_RETRIES = parseInt(process.env.MAX_RETRIES || '2', 10);

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: MAX_RETRIES,
  workers: 1,
  timeout: DEFAULT_TIMEOUT,

  reporter: [
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ['list'],
  ],

  use: {
    baseURL: WEB_APP_URL,
    headless: HEADLESS,
    navigationTimeout: NAVIGATION_TIMEOUT,
    actionTimeout: DEFAULT_TIMEOUT,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    storageState: '.auth/state.json',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  outputDir: 'reports/test-results',
  globalSetup: './global-setup.ts',
});
