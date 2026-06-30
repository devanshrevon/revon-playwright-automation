/**
 * TC-E2E-001 — End-to-End: Full RevOn platform loop
 * Diagnose → Knowledge → Scorecard → Monitor → Evaluate → Report
 * REQ: REQ-AUTH-001, REQ-KNW-001, REQ-KNW-002, REQ-SCA-001, REQ-SCA-002, REQ-MON-001, REQ-MON-002, REQ-RPT-001
 * Journey: JRN-E2E-001
 *
 * This test validates the documented end-to-end Diagnose→Train→Re-measure workflow.
 * Preconditions:
 *  - Authenticated session (via globalSetup)
 *  - resources/SOP/sop.md exists
 */
import { test, expect } from '../../fixtures/index';
import { buildAgent, buildCohort, buildCallType, getSampleTranscriptText } from '../../utils/testDataBuilder';
import { FILES } from '../../data/test-data';
import * as fs from 'fs';

test.describe('End-to-End Full Platform Workflow', () => {

  test('TC-E2E-001 — Full platform loop: Create → Knowledge → Scorecard → Monitor → Evaluate', async ({
    page,
    agentsPage,
    cohortsPage,
    knowledgePage,
    scorecardsPage,
    monitoringPage,
    agentPerformancePage,
  }) => {
    // Unique identifiers for this run
    const agent = buildAgent({ name: `E2E Agent ${Date.now()}` });
    const cohort = buildCohort({ name: `E2E Cohort ${Date.now()}` });
    const callType = buildCallType({ name: `E2E Call Type ${Date.now()}` });
    const transcript = getSampleTranscriptText();

    // ──────────────────────────────────────────────────────────────
    // STEP 1: Create Agent
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 1: Create agent', async () => {
      await agentsPage.navigate();
      await agentsPage.addAgent(agent);
      await agentsPage.assertAgentExists(agent.name);
    });

    // ──────────────────────────────────────────────────────────────
    // STEP 2: Create Cohort and add agent
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 2: Create cohort and add agent', async () => {
      await cohortsPage.navigate();
      await cohortsPage.createCohort(cohort);
      await cohortsPage.assertCohortExists(cohort.name);
      const detail = await cohortsPage.openCohort(cohort.name);
      await detail.addAgent(agent.name);
    });

    // ──────────────────────────────────────────────────────────────
    // STEP 3: Upload Knowledge
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 3: Upload knowledge SOP file', async () => {
      expect(fs.existsSync(FILES.SOP_MD)).toBe(true);
      await knowledgePage.navigate();
      await knowledgePage.uploadFile(FILES.SOP_MD);
      await knowledgePage.assertAssetExists();
    });

    // ──────────────────────────────────────────────────────────────
    // STEP 4: Index Knowledge
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 4: Index all knowledge', async () => {
      await knowledgePage.indexAllKnowledge();
      await knowledgePage.assertAssetIndexed(120000);
    });

    // ──────────────────────────────────────────────────────────────
    // STEP 5: Create Call Type
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 5: Create Call Type', async () => {
      await scorecardsPage.navigate();
      await scorecardsPage.createCallType(callType);
      await scorecardsPage.assertCallTypeExists(callType.name);
    });

    // ──────────────────────────────────────────────────────────────
    // STEP 6: Generate Scorecard
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 6: Generate QA scorecard from knowledge', async () => {
      const detail = await scorecardsPage.openCallType(callType.name);
      await detail.generateFromKnowledge();
      await detail.waitForScorecardGenerated(120000);
      await detail.assertHasDimensions();
    });

    // ──────────────────────────────────────────────────────────────
    // STEP 7: Upload and Evaluate Conversation
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 7: Upload conversation in Monitoring', async () => {
      await monitoringPage.navigate();
      await monitoringPage.pasteTranscript(transcript, 'voice', callType.name);
      await monitoringPage.assertPendingConversationExists();
    });

    await test.step('Step 8: Evaluate conversation', async () => {
      await monitoringPage.evaluateAll();
      await monitoringPage.waitForAnalyzed(120000);
    });

    await test.step('Step 9: View analysis', async () => {
      await monitoringPage.viewAnalysis(0);
      await monitoringPage.assertAnalysisVisible();
    });

    // ──────────────────────────────────────────────────────────────
    // STEP 10: View Agent Performance Report
    // ──────────────────────────────────────────────────────────────
    await test.step('Step 10: Navigate to Agent Performance', async () => {
      await agentPerformancePage.navigate();
      await agentPerformancePage.assertReportListLoaded();
    });

    // ──────────────────────────────────────────────────────────────
    // JOURNEY COMPLETE
    // ──────────────────────────────────────────────────────────────
    test.info().annotations.push({
      type: 'pass',
      description: 'Full RevOn platform loop completed: Create → Knowledge → Scorecard → Monitor → Evaluate → Report',
    });
  });
});
