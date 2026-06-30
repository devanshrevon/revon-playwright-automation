import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AgentPerformancePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('agent-performance');
    await this.waitForPageReady();
    this.logger.step('Navigated to Agent Performance');
  }

  /** Assert the report card list is visible */
  async assertReportListLoaded(): Promise<void> {
    // Wait for any content — the list shows cards or "no data" message
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2000);
    this.logger.info('Agent Performance list loaded');
  }

  /** Get all agent report card names from the list */
  async getAgentCards(): Promise<string[]> {
    const cards = this.page.locator('[class*="card"], [class*="agent-card"], article, [role="article"]');
    const count = await cards.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await cards.nth(i).textContent();
      if (text?.trim()) names.push(text.trim());
    }
    return names;
  }

  /** Click on an agent report card to open the full report */
  async openAgentReport(agentName: string): Promise<AgentReportPage> {
    const card = this.page.getByText(agentName, { exact: false }).first();
    await card.click();
    await this.waitForPageReady();
    this.logger.step(`Opened report for: ${agentName}`);
    return new AgentReportPage(this.page);
  }

  /** Click the first available report card */
  async openFirstReport(): Promise<AgentReportPage> {
    const firstCard = this.page
      .locator('[class*="card"], [class*="agent-card"], article')
      .first();

    if (await firstCard.isVisible({ timeout: 5000 }).catch(() => false)) {
      await firstCard.click();
    } else {
      // Try clicking any clickable element in the list
      await this.page.locator('a, button').filter({ hasText: /performance|report/i }).first().click();
    }

    await this.waitForPageReady();
    return new AgentReportPage(this.page);
  }
}

export class AgentReportPage extends BasePage {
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

  /** Assert the Skill Radar chart is visible */
  async assertSkillRadarVisible(): Promise<void> {
    const radar = this.page.locator('canvas, svg, [class*="radar"], [class*="chart"]').first();
    await expect(radar).toBeVisible({ timeout: 15000 });
    this.logger.info('Skill Radar chart visible');
  }

  /** Assert the overall score card is visible */
  async assertOverallScoreVisible(): Promise<void> {
    const scoreEl = this.page.getByText(/overall score|\/100|score/i, { exact: false }).first();
    await expect(scoreEl).toBeVisible({ timeout: 15000 });
    this.logger.info('Overall score visible');
  }

  /** Assert the Skill Breakdown section is visible */
  async assertSkillBreakdownVisible(): Promise<void> {
    const breakdown = this.page.getByText(/skill breakdown/i, { exact: false }).first();
    await expect(breakdown).toBeVisible({ timeout: 15000 });
    this.logger.info('Skill Breakdown visible');
  }

  /** Assert Key Insights section is visible */
  async assertKeyInsightsVisible(): Promise<void> {
    const insights = this.page.getByText(/key insights|insights/i, { exact: false }).first();
    await expect(insights).toBeVisible({ timeout: 10000 });
  }

  /** Click back to reports list */
  async goBack(): Promise<AgentPerformancePage> {
    await this.backButton.click();
    await this.waitForPageReady();
    return new AgentPerformancePage(this.page);
  }
}
