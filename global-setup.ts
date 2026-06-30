import { chromium, FullConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

dotenv.config({ path: path.resolve(__dirname, '.env') });

async function globalSetup(config: FullConfig) {
  const WEB_APP_URL = process.env.WEB_APP_URL || 'https://v10-frontend-v10.up.railway.app';
  const LOGIN_EMAIL = process.env.LOGIN_EMAIL || '';
  const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || '';
  const AUTH_FILE = path.resolve(__dirname, '.auth/state.json');

  if (!LOGIN_EMAIL || !LOGIN_PASSWORD) {
    throw new Error('LOGIN_EMAIL and LOGIN_PASSWORD must be set in .env');
  }

  const authDir = path.dirname(AUTH_FILE);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log(`[GlobalSetup] Navigating to ${WEB_APP_URL}`);
    await page.goto(WEB_APP_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });

    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});

    const emailInput = page.getByLabel(/email/i).first();
    const passwordInput = page.getByLabel(/password/i).first();

    await emailInput.waitFor({ state: 'visible', timeout: 15000 });
    await emailInput.fill(LOGIN_EMAIL);
    await passwordInput.fill(LOGIN_PASSWORD);

    await page.locator('button.primary, button[type="submit"]').first().click();

    await page.waitForURL(/.*/, { timeout: 30000 });

    await page.waitForTimeout(2000);

    console.log(`[GlobalSetup] Logged in. Current URL: ${page.url()}`);
    console.log(`[GlobalSetup] Page title: ${await page.title()}`);

    await context.storageState({ path: AUTH_FILE });
    console.log(`[GlobalSetup] Auth state saved to ${AUTH_FILE}`);
  } catch (err) {
    const screenshotPath = path.resolve(__dirname, 'reports/screenshots/global-setup-failure.png');
    fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.error('[GlobalSetup] FAILED — screenshot saved:', screenshotPath);
    throw err;
  } finally {
    await browser.close();
  }
}

export default globalSetup;
