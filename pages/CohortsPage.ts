import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { CohortData } from '../utils/testDataBuilder';
import { waitForVisible } from '../utils/waitHelpers';

export class CohortsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('cohorts');
    await this.waitForPageReady();
    this.logger.step('Navigated to Cohorts');
  }

  private get createCohortButton() {
    return this.page
      .getByRole('button', { name: /create cohort|new cohort|\+ cohort|add cohort/i })
      .or(this.page.getByRole('button', { name: /create|\+ new|new/i }).first())
      .or(this.page.getByRole('button', { name: /\+/i }).first())
      .first();
  }

  /** Create a new cohort */
  async createCohort(data: CohortData): Promise<void> {
    await this.createCohortButton.click();

    // Wait for modal to appear (z-index detection — app uses z-index:99 divs)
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

    // NAME field — label not associated via for= attribute; use placeholder "Night shift"
    const nameInput = this.page
      .getByPlaceholder(/night shift/i)
      .or(this.page.getByPlaceholder(/cohort name|name/i))
      .or(this.page.getByLabel(/^name$/i))
      .or(this.page.locator('input[type="text"]').first())
      .first();

    await nameInput.waitFor({ state: 'visible', timeout: 5000 });
    await nameInput.clear();
    await nameInput.fill(data.name);

    if (data.description) {
      const descInput = this.page
        .getByPlaceholder(/agents working|description/i)
        .or(this.page.getByLabel(/description/i))
        .or(this.page.locator('textarea').first())
        .first();
      if (await descInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await descInput.fill(data.description);
      }
    }

    // "ADD AGENTS *" is required — check the first available agent checkbox
    const firstAgentCheckbox = this.page.locator('input[type="checkbox"]').first();
    if (await firstAgentCheckbox.isVisible({ timeout: 3000 }).catch(() => false)) {
      const isChecked = await firstAgentCheckbox.isChecked().catch(() => false);
      if (!isChecked) {
        await firstAgentCheckbox.check();
      }
    }

    // Submit button says "Create cohort"
    const submitBtn = this.page.getByRole('button', { name: /create cohort|create|save/i }).first();
    await submitBtn.click();

    await nameInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    await this.waitForPageReady();

    this.logger.info(`Cohort created: ${data.name}`);
  }

  /** Assert a cohort card with the given name is visible */
  async assertCohortExists(name: string): Promise<void> {
    await expect(this.page.getByText(name, { exact: false }).first()).toBeVisible({ timeout: 15000 });
    this.logger.info(`Cohort verified: ${name}`);
  }

  /** Open a cohort by its name */
  async openCohort(name: string): Promise<CohortDetailPage> {
    const cohortCard = this.page.getByText(name, { exact: false }).first();
    await cohortCard.click();
    await this.waitForPageReady();
    this.logger.step(`Opened cohort: ${name}`);
    return new CohortDetailPage(this.page);
  }
}

export class CohortDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /** Add an agent to the cohort by their name */
  async addAgent(agentName: string): Promise<void> {
    // Look for an "Add member" or "Add agent" button/dropdown
    const addBtn = this.page
      .getByRole('button', { name: /add member|add agent/i })
      .or(this.page.getByText(/add member|add agent/i).first())
      .first();

    await addBtn.click();

    // A dropdown or modal should appear; search for the agent
    await this.page.waitForTimeout(500);

    // Try typing to filter in a search/dropdown
    const searchInput = this.page
      .getByPlaceholder(/search|filter|agent/i)
      .or(this.page.locator('[role="combobox"]'))
      .first();

    if (await searchInput.isVisible({ timeout: 3000 }).catch(() => false)) {
      await searchInput.fill(agentName);
      await this.page.waitForTimeout(500);
    }

    // Select the agent from list
    const option = this.page
      .getByRole('option', { name: agentName })
      .or(this.page.getByText(agentName, { exact: false }).first());

    await option.first().click();

    // Confirm / submit if needed
    const confirmBtn = this.page.getByRole('button', { name: /add|confirm|save/i }).last();
    if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await confirmBtn.click();
    }

    await this.waitForPageReady();
    this.logger.info(`Agent added to cohort: ${agentName}`);
  }

  /** Assert a member is listed in the cohort */
  async assertMemberExists(agentName: string): Promise<void> {
    await expect(this.page.getByText(agentName, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  }

  /** Get member count from the cohort detail */
  async getMemberCount(): Promise<number> {
    const rows = this.page.locator('table tbody tr, [role="row"]');
    return rows.count();
  }

  /** Navigate back to cohorts list */
  async goBack(): Promise<CohortsPage> {
    const backBtn = this.page
      .getByRole('link', { name: /back to cohorts/i })
      .or(this.page.getByRole('button', { name: /back/i }))
      .or(this.page.getByText(/← back/i))
      .first();

    await backBtn.click();
    await this.waitForPageReady();
    return new CohortsPage(this.page);
  }
}
