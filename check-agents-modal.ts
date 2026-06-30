import { chromium } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    storageState: path.resolve(__dirname, '.auth/state.json'),
  });
  const page = await context.newPage();

  await page.goto('https://v10-frontend-v10.up.railway.app/#agents', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  // Click the Add Agent button
  const addBtn = page.getByRole('button', { name: /add agent|\+ add/i }).first();
  const addBtnCount = await addBtn.count();
  console.log('Add Agent button count:', addBtnCount);

  if (addBtnCount === 0) {
    // Try other button texts
    const btns = page.getByRole('button');
    const count = await btns.count();
    const names: string[] = [];
    for (let i = 0; i < Math.min(count, 20); i++) {
      const text = (await btns.nth(i).textContent())?.trim() ?? '';
      if (text) names.push(text);
    }
    console.log('Available buttons:', JSON.stringify(names));
  } else {
    await addBtn.click();
    await page.waitForTimeout(2000);

    // Inspect what appeared
    const screenshot = 'reports/screenshots/agents-add-modal.png';
    fs.mkdirSync('reports/screenshots', { recursive: true });
    await page.screenshot({ path: screenshot });

    // Get the HTML of what appeared
    const bodyHTML = await page.content();
    // Find the modal-like element
    const overlayEls = [
      '[role="dialog"]',
      '[aria-modal]',
      '.overlay',
      '.popup',
      '.modal',
    ];

    for (const sel of overlayEls) {
      const count = await page.locator(sel).count();
      if (count > 0) {
        console.log(`\nFound: ${sel} (${count} elements)`);
        const html = await page.locator(sel).first().innerHTML();
        console.log('Inner HTML (first 500):', html.slice(0, 500));
      }
    }

    // Look at all elements that appeared after the click with specific attributes
    console.log('\nSearching for any overlay/modal class...');
    const allDivs = await page.evaluate(() => {
      const elements = document.querySelectorAll('div, section, article');
      const result: string[] = [];
      elements.forEach((el) => {
        const cls = el.className;
        if (typeof cls === 'string' && (cls.includes('modal') || cls.includes('overlay') || cls.includes('dialog') || cls.includes('popup') || cls.includes('drawer'))) {
          result.push(`TAG: ${el.tagName}, CLASS: ${cls.slice(0, 100)}, VISIBLE: ${el.getBoundingClientRect().width > 0}`);
        }
      });
      return result;
    });
    console.log('Modal-like elements:', JSON.stringify(allDivs, null, 2));

    // Also get the first visible div that appeared
    console.log('\nFixed position or high z-index elements:');
    const fixedEls = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      const result: string[] = [];
      elements.forEach((el) => {
        const style = window.getComputedStyle(el);
        if (style.position === 'fixed' || parseInt(style.zIndex) > 100) {
          const cls = (el as HTMLElement).className;
          if (typeof cls === 'string' && cls.length > 0) {
            result.push(`TAG: ${el.tagName}, POS: ${style.position}, Z: ${style.zIndex}, CLASS: ${cls.slice(0, 80)}`);
          }
        }
      });
      return result.slice(0, 20);
    });
    console.log(JSON.stringify(fixedEls, null, 2));
  }

  await browser.close();
})().catch(console.error);
