import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TableComponent } from '../components/TableComponent';
import { waitForVisible } from '../utils/waitHelpers';
import { AgentData } from '../utils/testDataBuilder';

export class AgentsPage extends BasePage {
  private readonly table: TableComponent;

  constructor(page: Page) {
    super(page);
    this.table = new TableComponent(page);
  }

  async navigate(): Promise<void> {
    await this.sidebar.navigateTo('agents');
    await this.waitForPageReady();
    this.logger.step('Navigated to Agents');
  }

  private get addAgentButton() {
    return this.page
      .getByRole('button', { name: /add agent/i })
      .or(this.page.getByRole('button', { name: /\+ add/i }))
      .first();
  }

  /** Open the Add Agent modal/form */
  async openAddAgentForm(): Promise<void> {
    await this.addAgentButton.click();
    await this.modal.waitForOpen();
    this.logger.step('Opened Add Agent form');
  }

  /** Fill and submit the Add Agent form */
  async addAgent(data: AgentData): Promise<void> {
    await this.addAgentButton.click();

    // Wait for the form to appear — look for the Name input field
    const nameInput = this.page.getByLabel(/name/i).first();
    await nameInput.waitFor({ state: 'visible', timeout: 10000 });
    await nameInput.clear();
    await nameInput.fill(data.name);

    if (data.email) {
      const emailInput = this.page.getByLabel(/email/i).first();
      if (await emailInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailInput.fill(data.email);
      }
    }

    if (data.phone) {
      const phoneInput = this.page.getByLabel(/phone/i).first();
      if (await phoneInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await phoneInput.fill(data.phone);
      }
    }

    if (data.type) {
      const typeSelect = this.page.locator('select').first();
      if (await typeSelect.isVisible({ timeout: 2000 }).catch(() => false)) {
        await typeSelect.selectOption({ label: data.type }).catch(() =>
          typeSelect.selectOption({ value: data.type })
        );
      }
    }

    // Click the "Create Agent" submit button
    const submitBtn = this.page.getByRole('button', { name: /create agent/i }).first();
    await submitBtn.click();

    // Wait for form to close (name input disappears)
    await nameInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    await this.waitForPageReady();

    this.logger.info(`Agent added: ${data.name}`);
  }

  /** Assert that an agent with the given name exists in the table */
  async assertAgentExists(name: string): Promise<void> {
    await expect(this.page.getByText(name, { exact: false }).first()).toBeVisible({ timeout: 15000 });
    this.logger.info(`Agent verified in table: ${name}`);
  }

  /** Click on an agent's name to open their detail page */
  async openAgentDetail(name: string): Promise<AgentDetailPage> {
    const link = this.page.getByRole('link', { name, exact: false })
      .or(this.page.getByText(name, { exact: false }).first());

    await link.first().click();
    await this.waitForPageReady();

    this.logger.step(`Opened Agent Detail for: ${name}`);
    return new AgentDetailPage(this.page);
  }

  /** Get the count of agents in the table */
  async getAgentCount(): Promise<number> {
    return this.table.rowCount();
  }
}

export class AgentDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get nameField() {
    return this.page.getByLabel(/name/i).first();
  }

  private get emailField() {
    return this.page.getByLabel(/email/i).first();
  }

  private get phoneField() {
    return this.page.getByLabel(/phone/i).first();
  }

  private get saveButton() {
    return this.page.getByRole('button', { name: /save changes|save|update/i }).first();
  }

  private get backButton() {
    return this.page
      .getByRole('link', { name: /back to agents/i })
      .or(this.page.getByRole('button', { name: /back to agents/i }))
      .or(this.page.getByText(/← back/i))
      .first();
  }

  /** Assert the detail page is loaded */
  async assertDetailPageLoaded(): Promise<void> {
    await waitForVisible(this.nameField);
    this.logger.info('Agent Detail page loaded');
  }

  /** Update agent name */
  async updateName(name: string): Promise<void> {
    await this.nameField.clear();
    await this.nameField.fill(name);
  }

  /** Save changes */
  async saveChanges(): Promise<void> {
    await this.saveButton.click();
    await this.page.waitForTimeout(2000);
    this.logger.step('Agent detail changes saved');
  }

  /** Return to the Agents list */
  async goBack(): Promise<AgentsPage> {
    await this.backButton.click();
    await this.waitForPageReady();
    this.logger.step('Returned to Agents list');
    return new AgentsPage(this.page);
  }
}
