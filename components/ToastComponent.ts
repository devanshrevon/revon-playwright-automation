import { Page, Locator } from '@playwright/test';

/** Matches any toast/notification/alert element shown by the app */
const TOAST_SELECTORS = [
  '[role="alert"]',
  '[data-testid*="toast"]',
  '[data-testid*="notification"]',
  '[class*="toast"]',
  '[class*="notification"]',
  '[class*="alert"]',
  '[class*="snackbar"]',
  '[class*="banner"]',
];

export class ToastComponent {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private get toastLocator(): Locator {
    return this.page.locator(TOAST_SELECTORS.join(', ')).first();
  }

  /** Wait for any toast to appear and return its text */
  async waitForToast(timeout = 10000): Promise<string> {
    await this.toastLocator.waitFor({ state: 'visible', timeout });
    return (await this.toastLocator.textContent()) ?? '';
  }

  /** Wait for a toast containing specific text */
  async waitForToastContaining(text: string | RegExp, timeout = 10000): Promise<void> {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      for (const selector of TOAST_SELECTORS) {
        const els = this.page.locator(selector);
        const count = await els.count();
        for (let i = 0; i < count; i++) {
          const content = await els.nth(i).textContent().catch(() => '');
          if (!content) continue;
          const matches =
            typeof text === 'string'
              ? content.includes(text)
              : text.test(content);
          if (matches) return;
        }
      }
      await this.page.waitForTimeout(300);
    }

    // Also try page.getByText as a final fallback
    await this.page.getByText(text, { exact: false }).first().waitFor({ state: 'visible', timeout: 2000 });
  }

  /** Check if any toast is currently visible */
  async isVisible(): Promise<boolean> {
    for (const selector of TOAST_SELECTORS) {
      if (await this.page.locator(selector).first().isVisible()) return true;
    }
    return false;
  }

  /** Dismiss a visible toast if a dismiss/close button exists */
  async dismiss(): Promise<void> {
    const closeBtn = this.page.locator('[role="alert"] button, [class*="toast"] button').first();
    if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await closeBtn.click();
    }
  }
}
