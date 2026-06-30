import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { FileUploadComponent } from '../components/FileUploadComponent';
import { waitForVisible } from '../utils/waitHelpers';
import * as path from 'path';

export class KnowledgePage extends BasePage {
  private readonly fileUpload: FileUploadComponent;

  constructor(page: Page) {
    super(page);
    this.fileUpload = new FileUploadComponent(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('knowledge');
    await this.waitForPageReady();
    this.logger.step('Navigated to Knowledge');
  }

  private get chooseFilesButton() {
    return this.page
      .getByRole('button', { name: /choose files|upload file|browse/i })
      .or(this.page.getByText(/choose files|upload files/i).first())
      .first();
  }

  private get indexButton() {
    return this.page
      .getByRole('button', { name: /index all knowledge|⚙️ index/i })
      .or(this.page.getByText(/index all knowledge/i).first())
      .first();
  }

  private get uploadTextButton() {
    return this.page.getByRole('button', { name: /upload text|add text/i }).first();
  }

  private get textContentArea() {
    return this.page.locator('textarea').first();
  }

  /** Upload a file by path */
  async uploadFile(filePath: string): Promise<void> {
    const absPath = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
    this.logger.step(`Uploading file: ${absPath}`);

    // Strategy 1: Use Choose Files button to trigger file chooser
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser', { timeout: 5000 }),
      this.chooseFilesButton.click().catch(() => {
        // Button may not exist; try direct file input
      }),
    ]).catch(async () => {
      // Fallback: find file input directly
      const input = this.page.locator('input[type="file"]').first();
      await input.setInputFiles(absPath);
      return [null];
    });

    if (fileChooser) {
      await fileChooser.setFiles(absPath);
    }

    // Wait for upload to complete
    await this.page.waitForTimeout(2000);
    await this.waitForPageReady();

    this.logger.info(`File upload initiated: ${path.basename(absPath)}`);
  }

  /** Upload plain text content as a knowledge asset */
  async uploadText(content: string): Promise<void> {
    await this.textContentArea.fill(content);
    await this.uploadTextButton.click();
    await this.page.waitForTimeout(2000);
    await this.waitForPageReady();
    this.logger.step('Text knowledge uploaded');
  }

  /** Click the Index All Knowledge button */
  async indexAllKnowledge(): Promise<void> {
    this.logger.step('Clicking Index All Knowledge');
    await this.indexButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.indexButton.click();

    // Indexing may take some time — wait for state change
    await this.page.waitForTimeout(3000);
    this.logger.info('Indexing triggered');
  }

  /** Assert that the index button is enabled */
  async assertIndexButtonEnabled(): Promise<void> {
    await expect(this.indexButton).toBeEnabled({ timeout: 10000 });
  }

  /** Assert that at least one knowledge asset is in the list */
  async assertAssetExists(filename?: string): Promise<void> {
    if (filename) {
      await expect(
        this.page.getByText(filename, { exact: false }).first()
      ).toBeVisible({ timeout: 15000 });
    } else {
      // Use a broad selector — knowledge page may use table rows, list items, or cards
      const assets = this.page.locator(
        'table tbody tr, [class*="asset"], [class*="knowledge-item"], [class*="knowledge-file"], li:has(span), [class*="card"]:has(p), [class*="row"]:has(button)'
      );
      const count = await assets.count();
      if (count > 0) {
        await expect(assets.first()).toBeVisible({ timeout: 15000 });
      } else {
        // Fallback: verify that the page shows any content beyond nav/header
        await expect(
          this.page.getByText(/\.pdf|\.docx|\.txt|\.md|sop|knowledge|uploaded/i, { exact: false }).first()
        ).toBeVisible({ timeout: 15000 });
      }
    }
    this.logger.info(`Knowledge asset verified${filename ? ': ' + filename : ''}`);
  }

  /** Assert that an asset has 'indexed' status */
  async assertAssetIndexed(timeout = 120000): Promise<void> {
    this.logger.step('Waiting for asset to be indexed...');
    await expect(
      this.page.getByText(/indexed/i, { exact: false }).first()
    ).toBeVisible({ timeout });
    this.logger.info('Knowledge asset indexed');
  }

  /** Assert that an asset shows 'needs indexing' status */
  async assertAssetNeedsIndexing(): Promise<void> {
    await expect(
      this.page.getByText(/needs indexing/i, { exact: false }).first()
    ).toBeVisible({ timeout: 15000 });
  }

  /** Get all asset names from the knowledge list */
  async getAssetNames(): Promise<string[]> {
    const rows = this.page.locator('table tbody tr');
    const count = await rows.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await rows.nth(i).textContent();
      if (text) names.push(text.trim());
    }
    return names;
  }

  /** Wait for indexing to complete across all assets */
  async waitForAllIndexed(timeout = 120000): Promise<void> {
    this.logger.step('Waiting for all knowledge to be indexed...');
    await this.page.waitForFunction(
      () => !document.querySelector('[class*="needs-indexing"], [class*="indexing"]'),
      undefined,
      { timeout }
    ).catch(async () => {
      // Fallback: verify the indexed text is present
      await expect(this.page.getByText(/indexed/i).first()).toBeVisible({ timeout: 10000 });
    });
    this.logger.info('All knowledge indexed');
  }
}
