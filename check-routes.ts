import { chromium } from '@playwright/test';
import * as path from 'path';

const EXPECTED_LABELS = [
  'Dashboard', 'QA Analytics', 'Agents', 'Cohorts', 'Knowledge',
  'QA Scorecards', 'Monitoring', 'Assessments', 'Simulator',
  'Chat Simulation', 'Agent Performance', 'Cohort Gap Analysis', 'API Keys',
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    storageState: path.resolve(__dirname, '.auth/state.json'),
  });
  const page = await context.newPage();
  await page.goto('https://v10-frontend-v10.up.railway.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  const results: Record<string, string> = {};

  for (const label of EXPECTED_LABELS) {
    try {
      await page.goto('https://v10-frontend-v10.up.railway.app', { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1000);

      const btn = page.getByRole('button', { name: label });
      const count = await btn.count();
      if (count === 0) {
        console.log(`❌ Button NOT found: ${label}`);
        results[label] = 'NOT_FOUND';
        continue;
      }

      await btn.first().scrollIntoViewIfNeeded();
      await btn.first().click();
      await page.waitForTimeout(1500);

      const url = page.url();
      const hash = new URL(url).hash;
      console.log(`✅ ${label} → ${hash || '(no hash)'}`);
      results[label] = hash || '(no hash)';
    } catch (err) {
      console.log(`💥 Error for ${label}:`, (err as Error).message.slice(0, 100));
      results[label] = 'ERROR';
    }
  }

  console.log('\n\n=== ROUTE MAP ===');
  console.log(JSON.stringify(results, null, 2));

  await browser.close();
})().catch(console.error);
