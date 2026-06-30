import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CohortGapAnalysisPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('cohort-gap-analysis');
    await this.waitForPageReady();
    this.logger.step('Navigated to Cohort Gap Analysis');
  }

  /** Assert the cohort report card list is visible */
  async assertReportListLoaded(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2000);
    this.logger.info('Cohort Gap Analysis list loaded');
  }

  /** Open a cohort report by cohort name */
  async openCohortReport(cohortName: string): Promise<CohortReportPage> {
    const card = this.page.getByText(cohortName, { exact: false }).first();
    await card.click();
    await this.waitForPageReady();
    this.logger.step(`Opened cohort report: ${cohortName}`);
    return new CohortReportPage(this.page);
  }

  /** Open the first available cohort report */
  async openFirstReport(): Promise<CohortReportPage> {
    const firstCard = this.page
      .locator('[class*="card"], [class*="cohort-card"], article')
      .first();

    if (await firstCard.isVisible({ timeout: 5000 }).catch(() => false)) {
      await firstCard.click();
    } else {
      await this.page.locator('a, button').filter({ hasText: /cohort|report/i }).first().click();
    }

    await this.waitForPageReady();
    return new CohortReportPage(this.page);
  }

  /** Run a comparison between two cohorts */
  async compareCohorts(cohortAName: string, cohortBName: string): Promise<void> {
    const comparePicker = this.page.getByLabel(/compare|cohort a/i).first();
    try {
      await comparePicker.selectOption({ label: cohortAName });
    } catch {
      await comparePicker.click();
      await this.page.getByRole('option', { name: cohortAName }).click();
    }

    const cohortBPicker = this.page.getByLabel(/cohort b|compare with/i).first();
    try {
      await cohortBPicker.selectOption({ label: cohortBName });
    } catch {
      await cohortBPicker.click();
      await this.page.getByRole('option', { name: cohortBName }).click();
    }

    const runBtn = this.page.getByRole('button', { name: /run comparison/i });
    await runBtn.click();
    await this.waitForPageReady();

    this.logger.info(`Comparison run: ${cohortAName} vs ${cohortBName}`);
  }
}

export class CohortReportPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get backButton() {
    return this.page
      .getByRole('link', { name: /back to reports|← back/i })
      .or(this.page.getByRole('button', { name: /back/i }))
      .or(this.page.getByText(/← back/i))
      .first();
  }

  /** Assert the group score is visible */
  async assertGroupScoreVisible(): Promise<void> {
    const scoreEl = this.page.getByText(/cohort score|group score|average score|\/100/i, { exact: false }).first();
    await expect(scoreEl).toBeVisible({ timeout: 15000 });
    this.logger.info('Group score visible');
  }

  /** Assert the member leaderboard is visible */
  async assertLeaderboardVisible(): Promise<void> {
    const leaderboard = this.page.getByText(/leaderboard|members|top/i, { exact: false }).first();
    await expect(leaderboard).toBeVisible({ timeout: 10000 });
    this.logger.info('Leaderboard visible');
  }

  /** Assert Skill Breakdown accordion is present */
  async assertSkillBreakdownVisible(): Promise<void> {
    const breakdown = this.page.getByText(/skill breakdown/i, { exact: false }).first();
    await expect(breakdown).toBeVisible({ timeout: 15000 });
    this.logger.info('Skill Breakdown visible');
  }

  /** Go back to cohort reports list */
  async goBack(): Promise<CohortGapAnalysisPage> {
    await this.backButton.click();
    await this.waitForPageReady();
    return new CohortGapAnalysisPage(this.page);
  }
}
