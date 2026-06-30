import { Page, Locator } from '@playwright/test';
import { waitForVisible, waitForHidden } from '../utils/waitHelpers';

export class ModalComponent {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private get modal(): Locator {
    // App uses z-index 99 divs with no class names — find by high z-index container
    // Fallback chain: ARIA dialog → common class names → any high-z-index div with content
    return this.page.locator(
      '[role="dialog"], [aria-modal="true"], .modal-content, [class*="modal"]:not([class*="backdrop"]), [class*="dialog"]'
    ).first();
  }

  /** Wait for the modal to become visible */
  async waitForOpen(timeout = 10000): Promise<void> {
    // App modals use z-index:99 divs without role="dialog" or class names.
    // Wait for any high-z-index container with meaningful size to appear.
    await this.page.waitForFunction(
      () => {
        for (const el of Array.from(document.querySelectorAll('div, section'))) {
          const zi = parseInt(window.getComputedStyle(el).zIndex);
          if (isNaN(zi) || zi < 50) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width > 200 && rect.height > 100) return true;
        }
        return false;
      },
      undefined,
      { timeout }
    );
  }

  /** Wait for the modal to close */
  async waitForClose(timeout = 10000): Promise<void> {
    await waitForHidden(this.modal, timeout);
  }

  /** Check if modal is currently visible */
  async isOpen(): Promise<boolean> {
    return this.modal.isVisible();
  }

  /** Get the modal title */
  async getTitle(): Promise<string> {
    const titleEl = this.modal.locator('h1, h2, h3, [role="heading"]').first();
    return (await titleEl.textContent()) ?? '';
  }

  /** Fill a form field within the modal by label */
  async fillByLabel(label: string, value: string): Promise<void> {
    const input = this.modal.getByLabel(label, { exact: false });
    await input.clear();
    await input.fill(value);
  }

  /** Select a dropdown option within the modal by label */
  async selectByLabel(label: string, value: string): Promise<void> {
    const select = this.modal.getByLabel(label, { exact: false });
    if (await select.evaluate((el) => el.tagName.toLowerCase() === 'select')) {
      await select.selectOption({ label: value });
    } else {
      // Custom dropdown — click the trigger and select the option
      await select.click();
      await this.page.getByRole('option', { name: value }).click();
    }
  }

  /** Click a button within the modal by name */
  async clickButton(name: string | RegExp): Promise<void> {
    const btn = this.modal.getByRole('button', { name });
    await btn.click();
  }

  /** Close the modal by pressing Escape */
  async closeByEscape(): Promise<void> {
    await this.page.keyboard.press('Escape');
    await this.waitForClose();
  }

  /** Click the close/cancel button in the modal header */
  async clickCancel(): Promise<void> {
    const cancelSelectors = [
      this.modal.getByRole('button', { name: /cancel/i }),
      this.modal.getByRole('button', { name: /close/i }),
      this.modal.getByLabel('Close'),
    ];

    for (const locator of cancelSelectors) {
      if (await locator.isVisible({ timeout: 1000 }).catch(() => false)) {
        await locator.click();
        return;
      }
    }

    await this.closeByEscape();
  }

  /** Return the modal body as a Locator for further interaction */
  get body(): Locator {
    return this.modal;
  }
}
