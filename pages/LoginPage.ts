import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

const BASE_URL = process.env.WEB_APP_URL || 'https://v10-frontend-v10.up.railway.app';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /** Navigate to the login page */
  async navigate(): Promise<void> {
    await this.page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await this.waitForPageReady();
    this.logger.info('Navigated to login page');
  }

  private get emailInput() {
    return this.page.getByLabel(/email/i).first();
  }

  private get passwordInput() {
    return this.page.getByLabel(/password/i).first();
  }

  private get loginButton() {
    return this.page.locator('button.primary, button[type="submit"]').first();
  }

  /** Perform a complete login with email and password */
  async login(email: string, password: string): Promise<void> {
    this.logger.step(`Login: ${email}`);

    await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    // Wait for the app to navigate away from the login page
    await this.page.waitForFunction(
      () => !document.querySelector('input[type="password"]') || document.querySelector('input[type="password"]')?.closest('form') === null,
      undefined,
      { timeout: 30000 }
    ).catch(() => {
      // Some SPAs keep the password field hidden; wait for URL change instead
    });

    await this.page.waitForTimeout(2000);
    this.logger.info(`Login complete. URL: ${this.page.url()}`);
  }

  /** Check if the login form is visible (i.e., user is not authenticated) */
  async isLoginFormVisible(): Promise<boolean> {
    return this.loginButton.isVisible({ timeout: 3000 }).catch(() => false);
  }

  /** Assert that the user is now on the dashboard (post-login) */
  async assertLoggedIn(): Promise<void> {
    await expect(this.loginButton).not.toBeVisible({ timeout: 10000 });
    this.logger.info('User confirmed logged in');
  }
}
