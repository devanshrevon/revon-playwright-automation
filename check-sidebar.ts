import { chromium } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    storageState: path.resolve(__dirname, '.auth/state.json'),
  });
  const page = await context.newPage();

  await page.goto('https://v10-frontend-v10.up.railway.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  // Inspect sidebar structure
  const sidebarHTML = await page.locator('nav, aside, [role="navigation"]').first().innerHTML().catch(() => 'NOT FOUND');
  console.log('Sidebar HTML (first 2000 chars):\n', sidebarHTML.slice(0, 2000));

  // Count all interactive sidebar elements
  const buttons = await page.getByRole('button').count();
  const links = await page.getByRole('link').count();
  const navItems = await page.locator('nav li, nav a, nav button, aside li, aside a, aside button').count();

  console.log('\nButton count:', buttons);
  console.log('Link count:', links);
  console.log('Nav items count:', navItems);

  // Try clicking API Keys by text
  const apiKeysEl = page.getByText('API Keys', { exact: true });
  const apiKeysCount = await apiKeysEl.count();
  console.log('\ngetByText("API Keys") count:', apiKeysCount);

  if (apiKeysCount > 0) {
    await apiKeysEl.first().scrollIntoViewIfNeeded();
    console.log('Found API Keys element, clicking...');
    await apiKeysEl.first().click();
    await page.waitForTimeout(2000);
    console.log('URL after clicking API Keys:', page.url());
    await page.screenshot({ path: 'reports/screenshots/api-keys-after-click.png', fullPage: false });
    const bodyText = (await page.textContent('body'))?.slice(0, 500) ?? '';
    console.log('Page body after click:', bodyText);
  }

  await browser.close();
})().catch(console.error);
