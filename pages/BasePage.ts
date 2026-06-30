import { Page, Locator } from '@playwright/test';
import { SidebarComponent } from '../components/SidebarComponent';
import { ToastComponent } from '../components/ToastComponent';
import { ModalComponent } from '../components/ModalComponent';
import { createLogger } from '../utils/logger';

const BASE_URL = process.env.WEB_APP_URL || 'https://v10-frontend-v10.up.railway.app';

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly logger;
  readonly sidebar: SidebarComponent;
  readonly toast: ToastComponent;
  readonly modal: ModalComponent;

  constructor(page: Page) {
    this.page = page;
    this.logger = createLogger(this.constructor.name);
    this.sidebar = new SidebarComponent(page);
    this.toast = new ToastComponent(page);
    this.modal = new ModalComponent(page);
  }

  /** Navigate to a URL relative to the base URL */
  async goto(path = ''): Promise<void> {
    const url = path.startsWith('http') ? path : `${BASE_URL}/${path}`.replace(/([^:])\/\/+/g, '$1/');
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.waitForPageReady();
  }

  /** Wait for the page to be in a stable, usable state */
  async waitForPageReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    // Give React/SPA a moment to hydrate
    await this.page.waitForTimeout(500);
  }

  /** Get the current page URL */
  get url(): string {
    return this.page.url();
  }

  /** Get the current page title */
  async title(): Promise<string> {
    return this.page.title();
  }

  /** Click a button by its accessible name */
  async clickButton(name: string | RegExp): Promise<void> {
    await this.page.getByRole('button', { name }).click();
  }

  /** Fill an input by its label */
  async fillByLabel(label: string, value: string): Promise<void> {
    const input = this.page.getByLabel(label, { exact: false }).first();
    await input.clear();
    await input.fill(value);
  }

  /** Fill an input by placeholder */
  async fillByPlaceholder(placeholder: string, value: string): Promise<void> {
    await this.page.getByPlaceholder(placeholder, { exact: false }).fill(value);
  }

  /** Select a dropdown option by label of the select */
  async selectOption(label: string, value: string): Promise<void> {
    const select = this.page.getByLabel(label, { exact: false }).first();
    try {
      await select.selectOption({ label: value });
    } catch {
      // Custom dropdown
      await select.click();
      await this.page.getByRole('option', { name: value }).click();
    }
  }

  /** Take a screenshot and save to reports/screenshots */
  async screenshot(name: string): Promise<void> {
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    const filePath = `reports/screenshots/${name}-${ts}.png`;
    await this.page.screenshot({ path: filePath, fullPage: true });
    this.logger.info(`Screenshot saved: ${filePath}`);
  }

  /** Refresh the current page */
  async refresh(): Promise<void> {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await this.waitForPageReady();
  }

  /** Get visible text from a heading */
  async getHeadingText(): Promise<string> {
    return (await this.page.getByRole('heading').first().textContent()) ?? '';
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
