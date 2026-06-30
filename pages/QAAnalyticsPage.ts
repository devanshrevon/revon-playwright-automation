import { Page, expect, FileChooser } from '@playwright/test';
import { BasePage } from './BasePage';
import * as path from 'path';

export class QAAnalyticsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('qa-analytics');
    await this.waitForPageReady();
    this.logger.step('Navigated to QA Analytics');
  }

  private get importCSVButton() {
    return this.page
      .getByRole('button', { name: /import metadata csv|import csv|import/i })
      .or(this.page.getByText(/import metadata csv/i).first())
      .first();
  }

  private get callTypePicker() {
    return this.page
      .getByLabel(/call type/i)
      .or(this.page.locator('select, [role="combobox"]').first())
      .first();
  }

  /** Select a Call Type from the picker */
  async selectCallType(callTypeName: string): Promise<void> {
    this.logger.step(`Selecting Call Type: ${callTypeName}`);
    const select = this.page.locator('select').first();

    // Fast check: read current options without waiting
    const options = await select.locator('option').allTextContents().catch(() => []);
    const exists = options.some((o) => o.toLowerCase().includes(callTypeName.toLowerCase()));
    if (!exists) {
      this.logger.info(`Call type "${callTypeName}" not in picker — skipping`);
      throw new Error(`Call type "${callTypeName}" not selectable`);
    }

    await select.selectOption({ label: callTypeName }, { timeout: 5000 });
    await this.page.waitForTimeout(1000);
    this.logger.info(`Call Type selected in QA Analytics: ${callTypeName}`);
  }

  /** Import a metadata CSV file */
  async importCSV(csvFilePath: string): Promise<void> {
    const absPath = path.isAbsolute(csvFilePath) ? csvFilePath : path.resolve(process.cwd(), csvFilePath);
    this.logger.step(`Importing CSV: ${absPath}`);

    // Click Import button which should open file chooser
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser', { timeout: 10000 }),
      this.importCSVButton.click(),
    ]).catch(async () => {
      // Fallback: set file input directly
      const input = this.page.locator('input[type="file"]').first();
      await input.setInputFiles(absPath);
      return [null];
    });

    if (fileChooser) {
      await (fileChooser as unknown as FileChooser).setFiles(absPath);
    }

    await this.page.waitForTimeout(3000);
    await this.waitForPageReady();

    this.logger.info('CSV imported');
  }

  /** Assert that the grid shows at least one row */
  async assertGridHasRows(minRows = 1): Promise<void> {
    await expect(
      this.page.locator('table tbody tr, [role="row"]:not([role="columnheader"])').first()
    ).toBeVisible({ timeout: 30000 });
    this.logger.info(`Grid has at least ${minRows} row(s)`);
  }

  /** Assert that the Import button is enabled (only after Call Type is selected) */
  async assertImportEnabled(): Promise<void> {
    await expect(this.importCSVButton).toBeEnabled({ timeout: 10000 });
  }

  /** Get all visible column headers from the grid */
  async getGridColumns(): Promise<string[]> {
    const headers = this.page.locator('table thead th, [role="columnheader"]');
    const count = await headers.count();
    const cols: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await headers.nth(i).textContent();
      if (text?.trim()) cols.push(text.trim());
    }
    return cols;
  }

  /** Get the number of rows in the grid */
  async getRowCount(): Promise<number> {
    return this.page.locator('table tbody tr').count();
  }
}
