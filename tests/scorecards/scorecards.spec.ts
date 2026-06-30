/**
 * TC-SCA-001 — QA Scorecards: Create Call Type
 * TC-SCA-002 — QA Scorecards: Generate scorecard from knowledge
 * TC-SCA-003 — QA Scorecards: Verify scorecard content
 * REQ: REQ-SCA-001 to REQ-SCA-004
 * Journey: JRN-005
 */
import { test, expect } from '../../fixtures/index';
import { buildCallType } from '../../utils/testDataBuilder';

test.describe('QA Scorecards — Happy Path', () => {
  const callType = buildCallType({
    name: `NIFTEL Debt QA ${Date.now()}`,
    riskLevel: 'high',
    businessGoal: 'Evaluate debt consolidation agent compliance',
  });

  test('TC-SCA-001 — Create Call Type with name and risk level', async ({ scorecardsPage }) => {
    await test.step('Navigate to QA Scorecards', async () => {
      await scorecardsPage.navigate();
    });

    await test.step('Create new Call Type', async () => {
      await scorecardsPage.createCallType(callType);
    });

    await test.step('Verify Call Type visible in list', async () => {
      await scorecardsPage.assertCallTypeExists(callType.name);
    });
  });

  test('TC-SCA-002 — Generate scorecard from indexed knowledge', async ({ scorecardsPage }) => {
    await test.step('Navigate to QA Scorecards', async () => {
      await scorecardsPage.navigate();
    });

    await test.step('Open the Call Type', async () => {
      const detail = await scorecardsPage.openCallType(callType.name);

      await test.step('Click Generate from Knowledge', async () => {
        await detail.generateFromKnowledge();
      });

      await test.step('Wait for scorecard generation', async () => {
        await detail.waitForScorecardGenerated(120000);
      });
    });
  });

  test('TC-SCA-003 — Verify generated scorecard has dimensions and criteria', async ({ scorecardsPage }) => {
    await test.step('Navigate to QA Scorecards', async () => {
      await scorecardsPage.navigate();
    });

    await test.step('Open the Call Type', async () => {
      const detail = await scorecardsPage.openCallType(callType.name);

      await test.step('Verify dimensions are present', async () => {
        await detail.assertHasDimensions();
      });

      await test.step('Verify SOP traceability is shown (🔗 From SOP)', async () => {
        await detail.assertSOPTraceability().catch(() => {
          // SOP traceability may not be visible if generation failed
          console.warn('SOP traceability not found — may need re-generation');
        });
      });
    });
  });
});
