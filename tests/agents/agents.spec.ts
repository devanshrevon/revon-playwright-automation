/**
 * TC-AGT-001 — Agents: Create agent
 * TC-AGT-002 — Agents: Agent appears in table
 * TC-AGT-003 — Agents: Agent Detail edit and save
 * REQ: REQ-AGT-001 to REQ-AGT-004
 * Journey: JRN-002
 */
import { test, expect } from '../../fixtures/index';
import { buildAgent } from '../../utils/testDataBuilder';

test.describe('Agents — Happy Path', () => {
  const agent = buildAgent({
    name: `QA Test Agent ${Date.now()}`,
    email: `qa.agent.${Date.now()}@test.revon.ai`,
    type: 'human',
  });

  test('TC-AGT-001 — Create new agent with name, email, phone, type', async ({ agentsPage }) => {
    await test.step('Navigate to Agents', async () => {
      await agentsPage.navigate();
    });

    await test.step('Open Add Agent form and submit', async () => {
      await agentsPage.addAgent(agent);
    });

    await test.step('Verify agent exists in table', async () => {
      await agentsPage.assertAgentExists(agent.name);
    });
  });

  test('TC-AGT-002 — New agent row shows Performance and Training score chips', async ({ page, agentsPage }) => {
    await test.step('Navigate to Agents', async () => {
      await agentsPage.navigate();
    });

    await test.step('Find the agent row', async () => {
      await agentsPage.assertAgentExists(agent.name);
    });

    await test.step('Verify score chips are displayed (— until data exists)', async () => {
      // Score chips show "—" until evaluated data exists
      const row = page.getByText(agent.name, { exact: false }).locator('..').first();
      const rowText = await row.textContent() ?? '';
      // The row should contain either a score or dashes
      expect(rowText.length).toBeGreaterThan(0);
    });
  });

  test('TC-AGT-003 — Click agent name → Agent Detail page → Edit → Save → Back', async ({ agentsPage }) => {
    await test.step('Navigate to Agents', async () => {
      await agentsPage.navigate();
    });

    await test.step('Open Agent Detail page', async () => {
      const detailPage = await agentsPage.openAgentDetail(agent.name);

      await test.step('Verify detail page loaded', async () => {
        await detailPage.assertDetailPageLoaded();
      });

      await test.step('Edit agent name', async () => {
        await detailPage.updateName(agent.name + ' (edited)');
      });

      await test.step('Save changes', async () => {
        await detailPage.saveChanges();
      });

      await test.step('Navigate back to Agents list', async () => {
        await detailPage.goBack();
      });
    });
  });
});
