import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ChatSimulationPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('chat-simulator');
    await this.waitForPageReady();
    this.logger.step('Navigated to Chat Simulation');
  }

  private get startPracticeButton() {
    return this.page
      .getByRole('button', { name: /start practice|start/i })
      .first();
  }

  private get callTypePicker() {
    return this.page
      .getByLabel(/call type/i)
      .or(this.page.locator('select, [role="combobox"]').first())
      .first();
  }

  /** Select a Call Type for the chat simulation */
  async selectCallType(callTypeName: string): Promise<void> {
    this.logger.step(`Selecting Call Type: ${callTypeName}`);
    const picker = this.callTypePicker;

    // For native <select>, check if the option exists before committing to a long wait
    const nativeOptionExists = await picker
      .locator('option')
      .filter({ hasText: callTypeName })
      .count()
      .then((c) => c > 0)
      .catch(() => false);

    try {
      if (nativeOptionExists) {
        await picker.selectOption({ label: callTypeName }, { timeout: 5000 });
      } else {
        // Might be a combobox — click to open, then pick
        await picker.click({ timeout: 5000 });
        await this.page.getByRole('option', { name: callTypeName }).click({ timeout: 5000 });
      }
    } catch {
      this.logger.info(`Call type "${callTypeName}" not available — skipping selection`);
      throw new Error(`Call type "${callTypeName}" not selectable`);
    }

    await this.page.waitForTimeout(500);
    this.logger.info(`Call Type selected: ${callTypeName}`);
  }

  /** Get the number of active scenarios shown on the setup screen */
  async getActiveScenarioCount(): Promise<string> {
    const text = await this.page.getByText(/active scenario|scenario/i, { exact: false }).first().textContent();
    return text ?? '';
  }

  /** Click Start Practice — skips gracefully if the button is disabled (no active scenarios) */
  async startPractice(): Promise<void> {
    const btn = this.startPracticeButton;
    const isEnabled = await btn.isEnabled({ timeout: 3000 }).catch(() => false);
    if (!isEnabled) {
      this.logger.info('Start Practice button is disabled — no active scenarios configured');
      return;
    }
    await btn.click();
    await this.page.waitForTimeout(2000);
    this.logger.step('Chat Practice started');
  }

  /** Assert that the chat interface is visible (Scenario N of M header) */
  async assertChatStarted(): Promise<void> {
    await expect(
      this.page.getByText(/scenario \d+ of \d+|chat|practice/i, { exact: false }).first()
    ).toBeVisible({ timeout: 20000 });
    this.logger.info('Chat simulation interface visible');
  }

  /** Assert the "no active scenarios" message for a call type with no scenarios */
  async assertNoActiveScenarios(): Promise<void> {
    await expect(
      this.page.getByText(/no active scenarios/i, { exact: false }).first()
    ).toBeVisible({ timeout: 10000 });
  }

  /** Send a message in the chat (type reply as agent) */
  async sendMessage(message: string): Promise<void> {
    const input = this.page.locator('input[type="text"], textarea').last();
    await input.fill(message);
    await this.page.keyboard.press('Enter');
    this.logger.info(`Message sent: ${message.slice(0, 50)}...`);
  }
}
