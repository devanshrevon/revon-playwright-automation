/**
 * TC-MON-001 — Monitoring: Upload conversation (paste transcript)
 * TC-MON-002 — Monitoring: Evaluate conversation
 * TC-MON-003 — Monitoring: View Analysis panel
 * REQ: REQ-MON-001 to REQ-MON-004
 * Journey: JRN-006
 */
import { test, expect } from '../../fixtures/index';
import { getSampleTranscriptText } from '../../utils/testDataBuilder';

test.describe('Monitoring — Happy Path', () => {

  test('TC-MON-001 — Upload conversation by pasting transcript', async ({ monitoringPage, page }) => {
    const transcript = getSampleTranscriptText();

    await test.step('Navigate to Monitoring', async () => {
      await monitoringPage.navigate();
    });

    await test.step('Paste transcript into Monitoring', async () => {
      await monitoringPage.pasteTranscript(transcript, 'voice');
    });

    await test.step('Verify conversation row appears with Pending status', async () => {
      await monitoringPage.assertPendingConversationExists();
    });

    await test.step('Verify monitoring table shows expected columns', async () => {
      // Check that key column headers are visible
      const statusColEl = page.getByText(/status/i, { exact: false }).first();
      await expect(statusColEl).toBeVisible({ timeout: 10000 });
    });
  });

  test('TC-MON-002 — Evaluate conversation and verify Analyzed status', async ({ monitoringPage }) => {
    await test.step('Navigate to Monitoring', async () => {
      await monitoringPage.navigate();
    });

    await test.step('Trigger evaluate all', async () => {
      await monitoringPage.evaluateAll();
    });

    await test.step('Wait for Analyzed status (up to 120s for AI evaluation)', async () => {
      await monitoringPage.waitForAnalyzed(120000);
    });
  });

  test('TC-MON-003 — View Analysis panel shows score and criteria', async ({ monitoringPage }) => {
    await test.step('Navigate to Monitoring', async () => {
      await monitoringPage.navigate();
    });

    await test.step('Wait for analyzed conversation', async () => {
      await monitoringPage.waitForAnalyzed(30000).catch(() => {
        // May already be analyzed from previous test
      });
    });

    await test.step('Open View Analysis', async () => {
      await monitoringPage.viewAnalysis(0);
    });

    await test.step('Verify analysis panel shows a score', async () => {
      await monitoringPage.assertAnalysisVisible();
    });
  });

});
