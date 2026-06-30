import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ApiKeyData } from '../utils/testDataBuilder';

export class ApiKeysPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('api-keys');
    await this.waitForPageReady();
    this.logger.step('Navigated to API Keys');
  }

  private get createApiKeyButton() {
    return this.page
      .getByRole('button', { name: /create api key|create key|\+ api key/i })
      .first();
  }

  /** Assert the Team ID is visible on the page */
  async assertTeamInfoVisible(): Promise<void> {
    const teamEl = this.page.getByText(/team id|team name|this team/i, { exact: false }).first();
    await expect(teamEl).toBeVisible({ timeout: 10000 });
    this.logger.info('Team info visible on API Keys page');
  }

  /** Get the Team ID text */
  async getTeamId(): Promise<string> {
    const teamIdEl = this.page.getByText(/team id/i, { exact: false }).first();
    return (await teamIdEl.textContent()) ?? '';
  }

  /** Create a new API key — API Keys page uses an inline form, no modal */
  async createApiKey(data: ApiKeyData): Promise<string> {
    // The form is inline — label "NAME" is not associated via <for>, use placeholder
    const nameInput = this.page
      .getByPlaceholder(/production chatbot|key name|name/i)
      .or(this.page.getByLabel(/name/i))
      .first();
    await nameInput.waitFor({ state: 'visible', timeout: 10000 });
    await nameInput.clear();
    await nameInput.fill(data.name);

    // Wait for the button to become enabled (it's disabled until name is filled)
    const createBtn = this.page.getByRole('button', { name: /create api key/i }).first();
    await expect(createBtn).toBeEnabled({ timeout: 5000 });
    await createBtn.click();

    // Capture revealed secret if shown
    await this.page.waitForTimeout(2000);
    const secretEl = this.page.locator(
      '[class*="secret"], [class*="key-value"], code, pre, [data-testid*="secret"]'
    ).first();

    let keyValue = '';
    if (await secretEl.isVisible({ timeout: 5000 }).catch(() => false)) {
      keyValue = (await secretEl.textContent()) ?? '';
    }

    await this.waitForPageReady();
    this.logger.info(`API key created: ${data.name}`);
    return keyValue;
  }

  /** Assert an API key is listed by its name/prefix */
  async assertKeyExists(name: string): Promise<void> {
    await expect(
      this.page.getByText(name, { exact: false }).first()
    ).toBeVisible({ timeout: 15000 });
    this.logger.info(`API key verified: ${name}`);
  }

  /** Get all listed API key names */
  async getApiKeyNames(): Promise<string[]> {
    const rows = this.page.locator('table tbody tr');
    const count = await rows.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await rows.nth(i).locator('td:first-child').textContent();
      if (text?.trim()) names.push(text.trim());
    }
    return names;
  }
}
