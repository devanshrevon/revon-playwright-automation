import { chromium } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    storageState: path.resolve(__dirname, '.auth/state.json'),
  });
  const page = await context.newPage();

  await page.goto('https://v10-frontend-v10.up.railway.app/#api-keys', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  fs.mkdirSync('reports/screenshots', { recursive: true });
  await page.screenshot({ path: 'reports/screenshots/api-keys-direct.png', fullPage: true });

  console.log('URL:', page.url());
  const body = (await page.textContent('body')) ?? '';
  console.log('Body snippet:', body.slice(0, 600));

  const exactLink = await page.getByRole('link', { name: 'API Keys', exact: true }).count();
  const fuzzyLink = await page.getByRole('link', { name: /api/i }).count();
  console.log('API Keys link (exact):', exactLink);
  console.log('API-related links:', fuzzyLink);

  const links = page.getByRole('link');
  const count = await links.count();
  const linkTexts: string[] = [];
  for (let i = 0; i < Math.min(count, 40); i++) {
    const text = (await links.nth(i).textContent())?.trim() ?? '';
    if (text) linkTexts.push(text);
  }
  console.log('All link texts:', JSON.stringify(linkTexts, null, 2));

  await browser.close();
})().catch(console.error);
