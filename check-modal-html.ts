import { chromium } from '@playwright/test';
import * as path from 'path';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    storageState: path.resolve(__dirname, '.auth/state.json'),
  });
  const page = await context.newPage();

  await page.goto('https://v10-frontend-v10.up.railway.app/#agents', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const addBtn = page.getByRole('button', { name: /add agent/i }).first();
  await addBtn.click();
  await page.waitForTimeout(1500);

  // Capture the full page HTML
  const content = await page.content();
  // Find all elements with z-index > 5 in computed style
  const result = await page.evaluate(() => {
    const items: string[] = [];
    document.querySelectorAll('*').forEach((el) => {
      const style = window.getComputedStyle(el);
      const zi = parseInt(style.zIndex);
      if (!isNaN(zi) && zi > 5) {
        items.push(`TAG=${el.tagName} ZI=${zi} CLS="${(el as HTMLElement).className?.toString()?.slice(0, 80)}"`);
      }
    });
    return items;
  });

  console.log('Elements with z-index > 5:');
  result.forEach((r) => console.log(r));

  // Also try to find the modal by looking at children of body
  const bodyChildren = await page.evaluate(() => {
    return Array.from(document.body.children).map((c) => {
      const s = window.getComputedStyle(c);
      return `TAG=${c.tagName} CLS="${(c as HTMLElement).className?.slice(0, 80)}" POS=${s.position} ZI=${s.zIndex} CHILDREN=${c.childElementCount}`;
    });
  });
  console.log('\nBody children:');
  bodyChildren.forEach((c) => console.log(c));

  // Try common modal selectors one by one
  const selectors = [
    '[role="dialog"]', '[aria-modal]', '[data-state="open"]',
    '.fixed', '[class*="fixed"]', '[class*="inset"]', '[class*="overlay"]',
    '[class*="backdrop"]', '[class*="drawer"]', '[class*="sheet"]',
  ];
  for (const sel of selectors) {
    const count = await page.locator(sel).count();
    if (count > 0) {
      console.log(`\nFound ${count}x "${sel}"`);
      const html = await page.locator(sel).first().innerHTML();
      console.log('HTML:', html.slice(0, 300));
    }
  }

  await browser.close();
})().catch(console.error);
