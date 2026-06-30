import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('dashboard');
    await this.waitForPageReady();
    this.logger.step('Navigated to Dashboard');
  }

  private get refreshButton() {
    return this.page
      .getByRole('button', { name: /refresh/i })
      .or(this.page.locator('[aria-label*="refresh" i]'))
      .first();
  }

  /** Click the Refresh button to update dashboard metrics */
  async refresh(): Promise<void> {
    await this.refreshButton.click();
    await this.waitForPageReady();
    this.logger.step('Dashboard refreshed');
  }

  /** Assert all four metric cards are visible */
  async assertMetricCardsVisible(): Promise<void> {
    const cards = ['AI Health', 'Knowledge', 'Usage', 'Feedback'];
    for (const card of cards) {
      await expect(this.page.getByText(card, { exact: false }).first()).toBeVisible({ timeout: 15000 });
      this.logger.info(`Metric card visible: ${card}`);
    }
  }

  /** Assert the "Where the AI is weakest" section is present */
  async assertWeaknessSection(): Promise<void> {
    const sectionText = /where.*weakest|evaluation dimensions|gaps by type/i;
    const el = this.page.getByText(sectionText).first();
    await expect(el).toBeVisible({ timeout: 10000 });
  }

  /** Assert the "Improvement opportunities" section is present */
  async assertImprovementSection(): Promise<void> {
    const el = this.page.getByText(/improvement opportunities/i).first();
    await expect(el).toBeVisible({ timeout: 10000 });
  }

  /** Get the AI Health score text */
  async getAIHealthScore(): Promise<string> {
    const healthCard = this.page.getByText('AI Health', { exact: false }).locator('..').first();
    return (await healthCard.textContent()) ?? 'unknown';
  }

  /** Verify the dashboard page is loaded (sidebar + at least one metric visible) */
  async assertDashboardLoaded(): Promise<void> {
    await expect(this.sidebar.isVisible()).resolves.toBe(true);
    await this.assertMetricCardsVisible();
    this.logger.info('Dashboard verified as loaded');
  }
}
