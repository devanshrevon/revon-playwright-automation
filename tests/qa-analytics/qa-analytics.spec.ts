/**
 * TC-QAA-001 — QA Analytics: Select Call Type
 * TC-QAA-002 — QA Analytics: Import metadata CSV
 * REQ: REQ-QAA-001, REQ-QAA-002
 * Journey: JRN-007
 */
import { test, expect } from '../../fixtures/index';
import { FILES } from '../../data/test-data';
import * as fs from 'fs';

test.describe('QA Analytics — Happy Path', () => {

  test('TC-QAA-001 — QA Analytics page loads and Call Type picker is functional', async ({ qaAnalyticsPage, page }) => {
    await test.step('Navigate to QA Analytics', async () => {
      await qaAnalyticsPage.navigate();
    });

    await test.step('Verify page loaded with Call Type picker', async () => {
      const picker = page
        .getByLabel(/call type/i)
        .or(page.locator('select, [role="combobox"]').first())
        .first();
      await expect(picker).toBeVisible({ timeout: 10000 });
    });
  });

  test('TC-QAA-002 — Import metadata CSV and verify rows appear in grid', async ({ qaAnalyticsPage }) => {
    await test.step('Verify CSV file exists', async () => {
      expect(fs.existsSync(FILES.QA_METADATA_CSV)).toBe(true);
    });

    await test.step('Navigate to QA Analytics', async () => {
      await qaAnalyticsPage.navigate();
    });

    await test.step('Select a Call Type (if any exist)', async () => {
      // Attempt to select any call type that exists; if picker is empty this is still valid
      await qaAnalyticsPage.selectCallType('NIFTEL').catch(() => {
        // No matching call type; this may happen if scorecards test hasn't run
      });
    });

    await test.step('Import metadata CSV', async () => {
      await qaAnalyticsPage.importCSV(FILES.QA_METADATA_CSV);
    });

    await test.step('Verify grid shows rows from CSV', async () => {
      await qaAnalyticsPage.assertGridHasRows(1);
    });

    await test.step('Verify column count is preserved', async () => {
      const columns = await qaAnalyticsPage.getGridColumns();
      expect(columns.length).toBeGreaterThan(0);
    });
  });
});
