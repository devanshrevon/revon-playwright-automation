import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { AssessmentData } from '../utils/testDataBuilder';
import { TableComponent } from '../components/TableComponent';

export class AssessmentsPage extends BasePage {
  private readonly table: TableComponent;

  constructor(page: Page) {
    super(page);
    this.table = new TableComponent(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('assessments');
    await this.waitForPageReady();
    this.logger.step('Navigated to Assessments');
  }

  private get newAssessmentButton() {
    return this.page
      .getByRole('button', { name: /\+ new assessment|new assessment module|create assessment/i })
      .first();
  }

  /** Create a new assessment module */
  async createAssessment(data: AssessmentData, callTypeName: string): Promise<void> {
    await this.newAssessmentButton.click();
    await this.modal.waitForOpen();

    // Module Title
    await this.modal.fillByLabel('Module Title', data.moduleTitle).catch(() =>
      this.modal.fillByLabel('title', data.moduleTitle)
    );

    // Call Type
    const callTypeSelect = this.page.getByLabel(/call type/i).first();
    try {
      await callTypeSelect.selectOption({ label: callTypeName });
    } catch {
      await callTypeSelect.click();
      await this.page.getByRole('option', { name: callTypeName }).click();
    }

    // Submit
    const createBtn = this.page.getByRole('button', { name: /create|submit|generate/i }).last();
    await createBtn.click();

    await this.modal.waitForClose(15000).catch(() => {});
    await this.waitForPageReady();

    this.logger.info(`Assessment created: ${data.moduleTitle}`);
  }

  /** Assert an assessment module is in the table */
  async assertAssessmentExists(title: string): Promise<void> {
    await expect(
      this.page.getByText(title, { exact: false }).first()
    ).toBeVisible({ timeout: 15000 });
    this.logger.info(`Assessment verified: ${title}`);
  }

  /** Get all assessment titles from the table */
  async getAssessmentTitles(): Promise<string[]> {
    const cells = this.page.locator('table tbody tr td:first-child');
    const count = await cells.count();
    const titles: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await cells.nth(i).textContent();
      if (text?.trim()) titles.push(text.trim());
    }
    return titles;
  }
}
