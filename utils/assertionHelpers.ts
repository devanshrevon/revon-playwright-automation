import { Page, Locator, expect } from '@playwright/test';

/** Assert that a page is on a specific hash route */
export async function assertHashRoute(page: Page, hash: string): Promise<void> {
  await expect(page).toHaveURL(new RegExp(`#${hash}`));
}

/** Assert that the page title contains text */
export async function assertPageTitle(page: Page, text: string | RegExp): Promise<void> {
  await expect(page).toHaveTitle(text);
}

/** Assert text is visible anywhere on the page */
export async function assertTextVisible(page: Page, text: string | RegExp, timeout = 10000): Promise<void> {
  await expect(page.getByText(text, { exact: false }).first()).toBeVisible({ timeout });
}

/** Assert a locator is visible */
export async function assertVisible(locator: Locator, timeout = 10000): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
}

/** Assert a locator is not visible */
export async function assertNotVisible(locator: Locator, timeout = 10000): Promise<void> {
  await expect(locator).not.toBeVisible({ timeout });
}

/** Assert a locator has specific text */
export async function assertHasText(locator: Locator, text: string | RegExp, timeout = 10000): Promise<void> {
  await expect(locator).toHaveText(text, { timeout });
}

/** Assert a locator contains text */
export async function assertContainsText(locator: Locator, text: string | RegExp, timeout = 10000): Promise<void> {
  await expect(locator).toContainText(text, { timeout });
}

/** Assert at least N items are in a list/table */
export async function assertAtLeastCount(locator: Locator, minCount: number, timeout = 10000): Promise<void> {
  const count = await locator.count();
  if (count < minCount) {
    throw new Error(`Expected at least ${minCount} elements but found ${count}`);
  }
}

/** Assert an entity exists in a table by searching for its name */
export async function assertEntityInTable(page: Page, entityName: string, timeout = 10000): Promise<void> {
  const cell = page.getByRole('cell', { name: entityName, exact: false }).first();
  await expect(cell).toBeVisible({ timeout });
}

/** Assert that a status chip/badge contains expected status text */
export async function assertStatus(page: Page, expectedStatus: string, timeout = 30000): Promise<void> {
  const statusEl = page.getByText(expectedStatus, { exact: false }).first();
  await expect(statusEl).toBeVisible({ timeout });
}

/** Assert that a form field is present and enabled */
export async function assertFormFieldEnabled(locator: Locator): Promise<void> {
  await expect(locator).toBeEnabled();
  await expect(locator).toBeVisible();
}

/** Assert that a button is enabled */
export async function assertButtonEnabled(page: Page, buttonName: string | RegExp): Promise<void> {
  const btn = page.getByRole('button', { name: buttonName });
  await expect(btn).toBeEnabled();
}

/** Assert that a button is disabled */
export async function assertButtonDisabled(page: Page, buttonName: string | RegExp): Promise<void> {
  const btn = page.getByRole('button', { name: buttonName });
  await expect(btn).toBeDisabled();
}

/** Assert that the modal is visible */
export async function assertModalVisible(page: Page, timeout = 10000): Promise<void> {
  const modal = page.locator('[role="dialog"]').first();
  await expect(modal).toBeVisible({ timeout });
}

/** Assert that the modal is closed */
export async function assertModalClosed(page: Page, timeout = 10000): Promise<void> {
  const modal = page.locator('[role="dialog"]').first();
  await expect(modal).not.toBeVisible({ timeout });
}

/** Assert navigation succeeded — page is past login */
export async function assertAuthenticated(page: Page): Promise<void> {
  const loginButton = page.getByRole('button', { name: /log in/i });
  await expect(loginButton).not.toBeVisible({ timeout: 5000 }).catch(() => {
    throw new Error('User does not appear to be authenticated — login button is still visible');
  });
}

/** Assert a metric card is visible with a heading */
export async function assertMetricCard(page: Page, cardTitle: string): Promise<void> {
  await assertTextVisible(page, cardTitle);
}
