import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { CallTypeData } from '../utils/testDataBuilder';

export class ScorecardsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('qa-scorecards');
    await this.waitForPageReady();
    this.logger.step('Navigated to QA Scorecards');
  }

  private get createCallTypeButton() {
    return this.page
      .getByRole('button', { name: /create call type|new call type|\+ call type|add call type/i })
      .or(this.page.getByRole('button', { name: /create|\+ new|new/i }).first())
      .or(this.page.getByRole('button', { name: /\+/i }).first())
      .first();
  }

  /** Create a new Call Type */
  async createCallType(data: CallTypeData): Promise<void> {
    // QA Scorecards has an INLINE form (not a modal) — NAME placeholder is "Refund request"
    const nameInput = this.page
      .getByPlaceholder(/refund request/i)
      .or(this.page.getByPlaceholder(/call type name|name/i))
      .or(this.page.locator('input[type="text"]').first())
      .first();

    await nameInput.waitFor({ state: 'visible', timeout: 10000 });
    await nameInput.clear();
    await nameInput.fill(data.name);

    // RISK LEVEL — native <select> with values low/medium/high
    const riskSelect = this.page.locator('select').first();
    if (await riskSelect.isVisible({ timeout: 2000 }).catch(() => false)) {
      await riskSelect
        .selectOption({ value: data.riskLevel.toLowerCase() })
        .catch(() => riskSelect.selectOption({ label: data.riskLevel }))
        .catch(() => {});
    }

    // Submit the inline form
    const submitBtn = this.page
      .getByRole('button', { name: /create call type/i })
      .first();
    await submitBtn.click();

    // Wait for new entry to appear in the call types list
    await this.page.waitForTimeout(1000);
    await this.waitForPageReady();

    this.logger.info(`Call Type created: ${data.name}`);
  }

  /** Assert that a Call Type exists in the list */
  async assertCallTypeExists(name: string): Promise<void> {
    await expect(
      this.page.getByText(name, { exact: false }).first()
    ).toBeVisible({ timeout: 15000 });
    this.logger.info(`Call Type verified: ${name}`);
  }

  /** Open a Call Type by name */
  async openCallType(name: string): Promise<ScorecardDetailPage> {
    await this.page.getByText(name, { exact: false }).first().click();
    await this.waitForPageReady();
    this.logger.step(`Opened Call Type: ${name}`);
    return new ScorecardDetailPage(this.page);
  }
}

export class ScorecardDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get generateButton() {
    return this.page
      .getByRole('button', { name: /✨ generate|generate from knowledge/i })
      .or(this.page.getByText(/generate from knowledge/i).first())
      .first();
  }

  /** Click Generate from Knowledge */
  async generateFromKnowledge(): Promise<void> {
    this.logger.step('Generating scorecard from knowledge...');
    await this.generateButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.generateButton.click();

    // Scorecard generation can take time (AI processing)
    await this.page.waitForTimeout(5000);
    await this.waitForPageReady();
    this.logger.info('Scorecard generation triggered');
  }

  /** Wait for scorecard to have dimensions (up to 120s for AI generation) */
  async waitForScorecardGenerated(timeout = 120000): Promise<void> {
    this.logger.step('Waiting for scorecard dimensions to appear...');
    await expect(
      this.page.getByText(/dimension|criteria|criterion/i, { exact: false }).first()
    ).toBeVisible({ timeout });
    this.logger.info('Scorecard generated with dimensions');
  }

  /** Assert the scorecard has at least one dimension */
  async assertHasDimensions(): Promise<void> {
    const dims = this.page.locator('[class*="dimension"], [data-testid*="dimension"]');
    const textMatch = this.page.getByText(/dimension/i);
    const hasTestid = await dims.count() > 0;
    if (!hasTestid) {
      await expect(textMatch.first()).toBeVisible({ timeout: 10000 });
    } else {
      await expect(dims.first()).toBeVisible();
    }
    this.logger.info('Scorecard has dimensions');
  }

  /** Assert SOP traceability links are visible */
  async assertSOPTraceability(): Promise<void> {
    const sopLink = this.page.getByText(/from sop|🔗/i, { exact: false }).first();
    await expect(sopLink).toBeVisible({ timeout: 10000 });
    this.logger.info('SOP traceability visible');
  }

  /** Assert weight rationale (💡 Why this weight) is visible */
  async assertWeightRationale(): Promise<void> {
    const rationale = this.page.getByText(/why this weight|💡/i, { exact: false }).first();
    await expect(rationale).toBeVisible({ timeout: 10000 });
    this.logger.info('Weight rationale visible');
  }

  /** Get all dimension names from the scorecard */
  async getDimensionNames(): Promise<string[]> {
    const dims = this.page.locator('[class*="dimension-name"], h3, h4').filter({
      hasText: /.+/,
    });
    const count = await dims.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await dims.nth(i).textContent();
      if (text?.trim()) names.push(text.trim());
    }
    return names;
  }

  /** Navigate back to scorecards list */
  async goBack(): Promise<ScorecardsPage> {
    await this.page.goBack();
    await this.waitForPageReady();
    return new ScorecardsPage(this.page);
  }
}
