import { Page, Locator, expect } from '@playwright/test';

/** Wait for a URL pattern to be reached */
export async function waitForNavigation(page: Page, urlPattern: string | RegExp, timeout = 30000): Promise<void> {
  await page.waitForURL(urlPattern, { timeout });
}

/** Wait for a hash route to be active (e.g., '#agents') */
export async function waitForHashRoute(page: Page, hash: string, timeout = 15000): Promise<void> {
  await page.waitForFunction(
    (h) => window.location.hash === h || window.location.hash.startsWith(h),
    `#${hash}`,
    { timeout }
  );
}

/** Wait for network to be idle — use sparingly, prefer semantic waits */
export async function waitForNetworkIdle(page: Page, timeout = 15000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/** Wait for a specific API response matching URL pattern */
export async function waitForResponse(page: Page, urlPattern: string | RegExp, timeout = 30000): Promise<void> {
  await page.waitForResponse(urlPattern, { timeout });
}

/** Wait for a locator to be visible */
export async function waitForVisible(locator: Locator, timeout = 15000): Promise<void> {
  await locator.waitFor({ state: 'visible', timeout });
}

/** Wait for a locator to be hidden */
export async function waitForHidden(locator: Locator, timeout = 15000): Promise<void> {
  await locator.waitFor({ state: 'hidden', timeout });
}

/** Wait for a locator to contain text */
export async function waitForText(locator: Locator, text: string | RegExp, timeout = 15000): Promise<void> {
  await expect(locator).toContainText(text, { timeout });
}

/** Wait for an element count to reach at least minCount */
export async function waitForAtLeast(locator: Locator, minCount: number, timeout = 30000): Promise<void> {
  await expect(locator).toHaveCount(minCount, { timeout });
}

/** Poll until a locator is visible (avoids arbitrary sleep) */
export async function pollUntilVisible(page: Page, selector: string, timeout = 60000): Promise<void> {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const el = page.locator(selector);
    if (await el.isVisible()) return;
    await page.waitForTimeout(500);
  }
  throw new Error(`Timeout waiting for selector: ${selector}`);
}

/** Retry an action up to maxAttempts times if it throws */
export async function retryAction<T>(
  action: () => Promise<T>,
  maxAttempts = 3,
  delayMs = 1000
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await action();
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError;
}

/** Wait for a toast/notification to appear and contain text */
export async function waitForToast(page: Page, text?: string | RegExp, timeout = 10000): Promise<Locator> {
  const toastSelectors = [
    '[role="alert"]',
    '[data-testid*="toast"]',
    '.toast',
    '.notification',
    '[class*="toast"]',
    '[class*="alert"]',
  ];

  for (const selector of toastSelectors) {
    const locator = page.locator(selector).first();
    try {
      await locator.waitFor({ state: 'visible', timeout: 3000 });
      if (text) {
        const content = await locator.textContent();
        if (content && (typeof text === 'string' ? content.includes(text) : text.test(content))) {
          return locator;
        }
      } else {
        return locator;
      }
    } catch {
      // Try next selector
    }
  }

  if (text) {
    const locator = page.getByText(text, { exact: false });
    await locator.waitFor({ state: 'visible', timeout });
    return locator;
  }

  throw new Error(`No toast notification found${text ? ` containing: ${text}` : ''}`);
}

/** Wait for modal/dialog to appear */
export async function waitForModal(page: Page, timeout = 10000): Promise<Locator> {
  const modal = page.locator('[role="dialog"]').first();
  await modal.waitFor({ state: 'visible', timeout });
  return modal;
}

/** Wait for a table to have rows */
export async function waitForTableRows(page: Page, minRows = 1, timeout = 15000): Promise<void> {
  await page.waitForFunction(
    (min) => {
      const rows = document.querySelectorAll('table tbody tr, [role="row"]:not([role="columnheader"])');
      return rows.length >= min;
    },
    minRows,
    { timeout }
  );
}

/** Smart wait — waits for any visible loading indicator to disappear */
export async function waitForLoadingComplete(page: Page, timeout = 30000): Promise<void> {
  const loadingSelectors = [
    '[data-testid*="loading"]',
    '[class*="loading"]',
    '[class*="spinner"]',
    '[role="progressbar"]',
    '.skeleton',
  ];

  for (const selector of loadingSelectors) {
    const el = page.locator(selector).first();
    if (await el.isVisible()) {
      await el.waitFor({ state: 'hidden', timeout });
      return;
    }
  }
}
