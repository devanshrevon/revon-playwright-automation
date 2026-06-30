import { Page, Locator } from '@playwright/test';
import * as path from 'path';

export class FileUploadComponent {
  private readonly page: Page;
  private readonly container: Locator;

  constructor(page: Page, containerSelector?: string) {
    this.page = page;
    this.container = containerSelector
      ? page.locator(containerSelector)
      : page.locator('body');
  }

  /** Upload files by clicking a file input (label or button) */
  async uploadViaInput(filePaths: string[]): Promise<void> {
    const absFilePaths = filePaths.map((f) =>
      path.isAbsolute(f) ? f : path.resolve(process.cwd(), f)
    );

    // Try multiple strategies to find the file input
    const inputStrategies = [
      () => this.container.locator('input[type="file"]').first(),
      () => this.page.locator('input[type="file"]').first(),
    ];

    for (const getInput of inputStrategies) {
      const input = getInput();
      if (await input.count() > 0) {
        await input.setInputFiles(absFilePaths);
        return;
      }
    }

    throw new Error('No file input found on the page');
  }

  /** Upload files via a "Choose Files" or "Upload" button that opens a file dialog */
  async uploadViaButton(buttonLocator: Locator, filePaths: string[]): Promise<void> {
    const absFilePaths = filePaths.map((f) =>
      path.isAbsolute(f) ? f : path.resolve(process.cwd(), f)
    );

    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser', { timeout: 10000 }),
      buttonLocator.click(),
    ]);

    await fileChooser.setFiles(absFilePaths);
  }

  /** Upload via drag-and-drop zone */
  async uploadViaDragDrop(filePaths: string[], dropZoneSelector: string): Promise<void> {
    const dropZone = this.page.locator(dropZoneSelector);
    await dropZone.waitFor({ state: 'visible' });

    // Use Playwright's file input hidden inside drop zone if available
    const input = dropZone.locator('input[type="file"]');
    if (await input.count() > 0) {
      const absFilePaths = filePaths.map((f) =>
        path.isAbsolute(f) ? f : path.resolve(process.cwd(), f)
      );
      await input.setInputFiles(absFilePaths);
    } else {
      await this.uploadViaInput(filePaths);
    }
  }

  /** Wait for an upload to complete (file appears in asset list or success indicator) */
  async waitForUploadSuccess(timeout = 60000): Promise<void> {
    await this.page.waitForFunction(
      () => {
        const spinner = document.querySelector('[class*="upload-progress"], [class*="uploading"], [role="progressbar"]');
        return !spinner || getComputedStyle(spinner).display === 'none';
      },
      undefined,
      { timeout }
    );
  }

  /** Check if a file has been selected (input has files) */
  async hasSelectedFiles(): Promise<boolean> {
    const input = this.container.locator('input[type="file"]').first();
    return (await input.inputValue()).length > 0;
  }
}
