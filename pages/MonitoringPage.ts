import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TableComponent } from '../components/TableComponent';
import * as path from 'path';

type Channel = 'voice' | 'chat' | 'whatsapp' | 'email' | 'social' | 'other';

export class MonitoringPage extends BasePage {
  private readonly table: TableComponent;

  constructor(page: Page) {
    super(page);
    this.table = new TableComponent(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('monitoring');
    await this.waitForPageReady();
    this.logger.step('Navigated to Monitoring');
  }

  private get uploadCallButton() {
    return this.page
      .getByRole('button', { name: /upload call/i })
      .or(this.page.getByText(/⬆ upload call/i).first())
      .first();
  }

  private get evaluateAllButton() {
    return this.page
      .getByRole('button', { name: /🔬 evaluate all|evaluate all/i })
      .or(this.page.getByText(/evaluate all/i).first())
      .first();
  }

  /** Open the Upload Call modal */
  async openUploadModal(): Promise<void> {
    await this.uploadCallButton.click();
    // App uses z-index:99 divs with no role="dialog" — bypass ModalComponent,
    // wait for the modal content (tab or textarea) to appear directly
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
      { timeout: 10000 }
    );
    this.logger.step('Upload Call modal opened');
  }

  /** Select a Call Type inside the upload modal */
  async selectCallType(callTypeName: string): Promise<void> {
    const callTypeSelect = this.page
      .getByLabel(/call type/i)
      .or(this.page.locator('[placeholder*="call type" i]'))
      .or(this.page.locator('select').first())
      .first();

    try {
      await callTypeSelect.selectOption({ label: callTypeName });
    } catch {
      await callTypeSelect.click();
      await this.page.getByRole('option', { name: callTypeName }).click();
    }
    this.logger.info(`Call Type selected: ${callTypeName}`);
  }

  /** Select agent assignment in the upload modal */
  async selectAgent(agentName: string): Promise<void> {
    const agentInput = this.page
      .getByLabel(/agent/i)
      .or(this.page.locator('[placeholder*="agent" i]'))
      .first();

    try {
      await agentInput.selectOption({ label: agentName });
    } catch {
      await agentInput.click();
      await this.page.getByRole('option', { name: agentName }).click();
    }
    this.logger.info(`Agent selected: ${agentName}`);
  }

  /** Upload a conversation by pasting a transcript */
  async pasteTranscript(content: string, channel: Channel = 'voice', callTypeName?: string): Promise<void> {
    await this.openUploadModal();

    if (callTypeName) {
      await this.selectCallType(callTypeName).catch(() => {});
    }

    // Switch to Paste Transcript tab — app may use role="tab" or plain buttons
    for (const locStrategy of [
      this.page.getByRole('tab', { name: /paste transcript/i }),
      this.page.getByRole('button', { name: /paste transcript/i }),
      this.page.getByText('Paste Transcript', { exact: true }),
    ]) {
      if (await locStrategy.first().isVisible({ timeout: 2000 }).catch(() => false)) {
        await locStrategy.first().click();
        break;
      }
    }
    await this.page.waitForTimeout(500);

    // Select channel — label may not be formally associated with the select
    try {
      const channelSelect = this.page.getByLabel(/channel/i).first();
      if (await channelSelect.isVisible({ timeout: 2000 }).catch(() => false)) {
        await channelSelect.selectOption({ label: channel }, { timeout: 3000 });
      }
    } catch {
      // Channel dropdown not found or option not available — proceed with default
    }

    // Locate transcript textarea by placeholder (Paste Transcript tab must be active)
    const transcriptArea = this.page
      .getByPlaceholder(/Customer.*haven|still haven.*refund|Agent.*Sorry/i)
      .or(this.page.locator('textarea').first())
      .first();
    await transcriptArea.waitFor({ state: 'visible', timeout: 5000 });

    // Click to focus, fill with content, then force React state update via native events
    await transcriptArea.click();
    await transcriptArea.fill(content);
    await this.page.evaluate(() => {
      const ta = document.querySelector('textarea');
      if (ta) {
        ta.dispatchEvent(new Event('input', { bubbles: true }));
        ta.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    await this.page.waitForTimeout(300);

    // Wait for Add Conversation button to become enabled after React processes the input
    const addBtn = this.page.getByRole('button', { name: /add conversation/i }).first();
    await addBtn.waitFor({ state: 'visible', timeout: 5000 });
    await this.page.waitForFunction(
      () => {
        const btn = Array.from(document.querySelectorAll('button')).find((b) =>
          /add conversation/i.test(b.textContent || '')
        );
        return btn && !btn.disabled;
      },
      undefined,
      { timeout: 5000 }
    ).catch(() => {}); // click anyway if still disabled after 5s
    await addBtn.click({ timeout: 10000 });

    // Wait for modal to close after submission
    await this.page.waitForFunction(
      () => {
        // Returns true when no high-z-index modal overlay is visible
        for (const el of Array.from(document.querySelectorAll('div, section'))) {
          const zi = parseInt(window.getComputedStyle(el).zIndex);
          if (isNaN(zi) || zi < 50) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width > 200 && rect.height > 100) return false;
        }
        return true;
      },
      undefined,
      { timeout: 15000 }
    ).catch(() => {});
    await this.waitForPageReady();

    this.logger.info('Transcript submitted');
  }

  /** Upload a conversation file */
  async uploadFile(filePath: string, callTypeName?: string): Promise<void> {
    await this.openUploadModal();

    if (callTypeName) {
      await this.selectCallType(callTypeName);
    }

    // Stay on Upload Files tab (default)
    const absPath = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);

    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser', { timeout: 5000 }).catch(() => null),
      this.page.locator('input[type="file"]').first().setInputFiles(absPath).catch(async () => {
        const btn = this.page.getByRole('button', { name: /choose files|browse/i }).first();
        if (await btn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await btn.click();
        }
      }),
    ]);

    if (fileChooser) {
      await fileChooser.setFiles(absPath);
    }

    // Submit
    const uploadBtn = this.page.getByRole('button', { name: /upload|add|submit/i }).last();
    if (await uploadBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await uploadBtn.click();
    }

    await this.modal.waitForClose(15000).catch(() => {});
    await this.waitForPageReady();

    this.logger.info(`File uploaded: ${path.basename(absPath)}`);
  }

  /** Click Evaluate All to score all pending conversations */
  async evaluateAll(): Promise<void> {
    this.logger.step('Clicking Evaluate All...');
    await this.evaluateAllButton.click();
    await this.page.waitForTimeout(3000);
    this.logger.info('Evaluate All triggered');
  }

  /** Evaluate a specific conversation row */
  async evaluateConversation(rowIndex = 0): Promise<void> {
    const evaluateBtn = this.table.rows.nth(rowIndex)
      .getByRole('button', { name: /🔬 evaluate|evaluate/i });
    await evaluateBtn.click();
    await this.page.waitForTimeout(3000);
    this.logger.step(`Evaluate button clicked for row ${rowIndex}`);
  }

  /** Wait for a conversation to reach Analyzed status */
  async waitForAnalyzed(timeout = 120000): Promise<void> {
    this.logger.step('Waiting for Analyzed status...');
    // getByText(/analyzed/) also matches hidden <option> elements in filter dropdowns;
    // use waitForFunction to require a visible element with "Analyzed" text
    await this.page.waitForFunction(
      () => {
        const candidates = Array.from(
          document.querySelectorAll('td, span, div, li, p, [class*="status"], [class*="badge"], [class*="chip"]')
        );
        return candidates.some((el) => {
          if (!/analyzed/i.test(el.textContent || '')) return false;
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0;
        });
      },
      undefined,
      { timeout }
    );
    this.logger.info('Conversation Analyzed');
  }

  /** Assert that a row with Pending status exists */
  async assertPendingConversationExists(): Promise<void> {
    await expect(
      this.page.getByText(/pending/i, { exact: false }).first()
    ).toBeVisible({ timeout: 30000 });
  }

  /** Open the View Analysis panel for a row */
  async viewAnalysis(rowIndex = 0): Promise<void> {
    // Search page-wide for View Analysis button — monitoring table structure may use divs or cards
    const viewBtns = this.page
      .getByRole('button', { name: /view analysis/i })
      .or(this.page.getByRole('link', { name: /view analysis/i }))
      .or(this.page.locator('button, a').filter({ hasText: /view analysis/i }));

    const count = await viewBtns.count();
    if (count === 0) {
      // Try clicking the analyzed row itself to open the detail panel
      const analyzedRow = this.page.locator('tr, [role="row"], [class*="row"]')
        .filter({ hasText: /analyzed/i })
        .first();
      if (await analyzedRow.isVisible({ timeout: 5000 }).catch(() => false)) {
        await analyzedRow.click();
      } else {
        this.logger.info('No "View Analysis" button found — skipping');
        return;
      }
    } else {
      await viewBtns.nth(Math.min(rowIndex, count - 1)).click({ timeout: 10000 });
    }

    await this.page.waitForTimeout(1000);
    this.logger.step('View Analysis opened');
  }

  /** Assert the Review/Analysis panel shows a score */
  async assertAnalysisVisible(): Promise<void> {
    const scoreEl = this.page.getByText(/overall score|\/100|score/i, { exact: false }).first();
    await expect(scoreEl).toBeVisible({ timeout: 15000 });
    this.logger.info('Analysis panel visible with score');
  }

  /** Filter by status */
  async filterByStatus(status: 'All' | 'Pending' | 'Analyzed' | 'Failed'): Promise<void> {
    const filter = this.page
      .getByRole('button', { name: status, exact: true })
      .or(this.page.getByRole('option', { name: status }))
      .first();

    if (await filter.isVisible({ timeout: 3000 }).catch(() => false)) {
      await filter.click();
    }
  }
}
