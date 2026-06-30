/**
 * TC-AUTH-001 — Authentication: Login with valid credentials
 * REQ: REQ-AUTH-001, REQ-AUTH-002, REQ-AUTH-003
 * Journey: JRN-001
 */
import { test, expect } from '../../fixtures/index';
import { LoginPage } from '../../pages/LoginPage';
import { ENV } from '../../data/test-data';

test.describe('Authentication — Happy Path', () => {
  test.use({ storageState: { cookies: [], origins: [] } }); // Use fresh context for login test

  test('TC-AUTH-001 — Login with valid credentials navigates to Dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    await test.step('Verify login form is visible', async () => {
      expect(await loginPage.isLoginFormVisible()).toBe(true);
    });

    await test.step('Submit valid credentials', async () => {
      await loginPage.login(ENV.LOGIN_EMAIL, ENV.LOGIN_PASSWORD);
    });

    await test.step('Verify user is redirected to Dashboard', async () => {
      await expect(page).not.toHaveURL(/login/i, { timeout: 30000 });
    });

    await test.step('Verify sidebar navigation is visible', async () => {
      const sidebar = page.locator('nav, aside, [role="navigation"]').first();
      await expect(sidebar).toBeVisible({ timeout: 15000 });
    });

    await test.step('Verify dashboard content is visible', async () => {
      // At least one sidebar link should be visible
      const sidebarLinks = page.getByRole('link').or(page.getByRole('navigation'));
      await expect(sidebarLinks.first()).toBeVisible({ timeout: 15000 });
    });
  });
});
