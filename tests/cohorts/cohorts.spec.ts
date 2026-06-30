/**
 * TC-COH-001 — Cohorts: Create cohort
 * TC-COH-002 — Cohorts: Add agent to cohort
 * REQ: REQ-COH-001, REQ-COH-002, REQ-COH-003
 * Journey: JRN-003
 */
import { test, expect } from '../../fixtures/index';
import { buildCohort, buildAgent } from '../../utils/testDataBuilder';

test.describe('Cohorts — Happy Path', () => {
  test.setTimeout(90000); // cohort creation + agent beforeAll + list refresh can take ~60s
  const cohort = buildCohort({ name: `QA Cohort ${Date.now()}` });
  const agent = buildAgent({ name: `QA Cohort Agent ${Date.now()}` });

  test.beforeAll(async ({ browser }) => {
    // Create an agent first so we can add them to a cohort
    const ctx = await browser.newContext({ storageState: '.auth/state.json' });
    const page = await ctx.newPage();
    const { AgentsPage } = await import('../../pages/AgentsPage');
    const agentsPage = new AgentsPage(page);
    await agentsPage.navigate();
    await agentsPage.addAgent(agent).catch(() => {
      // Agent may already exist from another test run; not fatal
    });
    await ctx.close();
  });

  test('TC-COH-001 — Create cohort with name and description', async ({ cohortsPage }) => {
    await test.step('Navigate to Cohorts', async () => {
      await cohortsPage.navigate();
    });

    await test.step('Create new cohort', async () => {
      await cohortsPage.createCohort(cohort);
    });

    await test.step('Verify cohort card visible', async () => {
      await cohortsPage.assertCohortExists(cohort.name);
    });
  });

  test('TC-COH-002 — Open cohort and add agent member', async ({ cohortsPage }) => {
    await test.step('Navigate to Cohorts', async () => {
      await cohortsPage.navigate();
    });

    await test.step('Open cohort detail', async () => {
      const detail = await cohortsPage.openCohort(cohort.name);

      await test.step('Add agent to cohort', async () => {
        await detail.addAgent(agent.name);
      });

      await test.step('Verify agent is listed in cohort', async () => {
        await detail.assertMemberExists(agent.name);
      });
    });
  });
});
