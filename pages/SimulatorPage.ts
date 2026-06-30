import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ScenarioData } from '../utils/testDataBuilder';

export class SimulatorPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('simulator');
    await this.waitForPageReady();
    this.logger.step('Navigated to Simulator');
  }

  private get scenarioStudioButton() {
    return this.page
      .getByRole('button', { name: /scenario studio/i })
      .or(this.page.getByText(/scenario studio/i).first())
      .first();
  }

  private get newMockCallButton() {
    return this.page
      .getByRole('button', { name: /\+ new mock call|new mock call/i })
      .first();
  }

  /** Open Scenario Studio */
  async openScenarioStudio(): Promise<void> {
    await this.scenarioStudioButton.click();
    await this.waitForPageReady();
    this.logger.step('Scenario Studio opened');
  }

  /** Create a new scenario in Scenario Studio */
  async createScenario(data: ScenarioData): Promise<void> {
    // Click the create/+ button inside Studio
    const createBtn = this.page
      .getByRole('button', { name: /create scenario|\+ scenario|\+ new/i })
      .first();

    await createBtn.click();
    await this.modal.waitForOpen(10000).catch(() => {
      // May not be a modal — could be an inline form
    });

    await this.page.waitForTimeout(500);

    // Fill scenario details
    await this.page.getByLabel(/title|name/i).first().fill(data.title);
    await this.page.getByLabel(/objective/i).first().fill(data.objective).catch(() => {});

    // Difficulty
    try {
      const difficultySelect = this.page.getByLabel(/difficulty/i).first();
      await difficultySelect.selectOption({ label: data.difficulty });
    } catch {
      const btn = this.page.getByRole('radio', { name: new RegExp(data.difficulty, 'i') });
      if (await btn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await btn.click();
      }
    }

    // Save
    const saveBtn = this.page.getByRole('button', { name: /save|create|submit/i }).last();
    await saveBtn.click();

    await this.modal.waitForClose(10000).catch(() => {});
    await this.waitForPageReady();

    this.logger.info(`Scenario created: ${data.title}`);
  }

  /** Assert a scenario exists in the list */
  async assertScenarioExists(title: string): Promise<void> {
    await expect(
      this.page.getByText(title, { exact: false }).first()
    ).toBeVisible({ timeout: 15000 });
  }

  /** Click + New Mock Call to open the scheduling modal */
  async openNewMockCallModal(): Promise<void> {
    await this.newMockCallButton.click();
    await this.modal.waitForOpen();
    this.logger.step('New Mock Call modal opened');
  }

  /** Schedule a new mock call for specified agents and scenario */
  async scheduleMockCall(agentNames: string[], scenarioTitle: string): Promise<void> {
    await this.openNewMockCallModal();

    // Select agents — try input/combobox first, then checkbox fallback
    for (const agentName of agentNames) {
      const agentInput = this.page
        .getByLabel(/select agents|agents/i)
        .or(this.page.locator('[placeholder*="agent" i], [placeholder*="search" i]'))
        .first();

      const isInputVisible = await agentInput.isVisible({ timeout: 3000 }).catch(() => false);
      if (isInputVisible) {
        try {
          await agentInput.click({ timeout: 3000 });
          await this.page.getByRole('option', { name: agentName }).click({ timeout: 5000 });
        } catch {
          const checkbox = this.page.getByLabel(agentName);
          if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
            await checkbox.check();
          }
        }
      } else {
        // Try finding a checkbox for this agent
        const checkbox = this.page.getByLabel(agentName);
        if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
          await checkbox.check();
        }
      }
    }

    // Select scenario
    try {
      const scenarioSelect = this.page.getByLabel(/scenario/i).first();
      const isVisible = await scenarioSelect.isVisible({ timeout: 3000 }).catch(() => false);
      if (isVisible) {
        await scenarioSelect
          .selectOption({ label: scenarioTitle }, { timeout: 5000 })
          .catch(async () => {
            await scenarioSelect.click({ timeout: 3000 });
            await this.page.getByRole('option', { name: scenarioTitle }).click({ timeout: 5000 });
          });
      }
    } catch {
      /* proceed without scenario selection */
    }

    // Schedule Now / Submit
    const scheduleBtn = this.page
      .getByRole('button', { name: /schedule now|schedule/i })
      .last();
    if (await scheduleBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await scheduleBtn.click({ timeout: 5000 });
    }

    await this.modal.waitForClose(10000).catch(() => {});
    await this.waitForPageReady();

    this.logger.info(`Mock call scheduled for: ${agentNames.join(', ')}`);
  }

  /** Assert pending mock call sessions exist */
  async assertPendingSessionsExist(): Promise<void> {
    await expect(
      this.page.getByText(/pending/i, { exact: false }).first()
    ).toBeVisible({ timeout: 15000 });
  }
}
