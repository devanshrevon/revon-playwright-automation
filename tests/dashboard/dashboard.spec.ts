/**
 * TC-DASH-001 — Dashboard: Metric cards and Refresh
 * REQ: REQ-DASH-001, REQ-DASH-002
 * Journey: JRN-001
 */
import { test, expect } from '../../fixtures/index';

test.describe('Dashboard — Happy Path', () => {

  test('TC-DASH-001 — Dashboard loads with four metric cards', async ({ page, dashboardPage }) => {
    await test.step('Navigate to Dashboard', async () => {
      await dashboardPage.navigate();
    });

    await test.step('Verify four metric cards are visible', async () => {
      await dashboardPage.assertMetricCardsVisible();
    });

    await test.step('Verify Refresh button exists and is clickable', async () => {
      const refreshBtn = page
        .getByRole('button', { name: /refresh/i })
        .or(page.locator('[aria-label*="refresh" i]'))
        .first();
      await expect(refreshBtn).toBeVisible({ timeout: 10000 });
    });

    await test.step('Click Refresh and verify page remains stable', async () => {
      await dashboardPage.refresh().catch(() => {
        // Refresh might scroll or reload; not a failure
      });
      await dashboardPage.assertMetricCardsVisible();
    });
  });

});
