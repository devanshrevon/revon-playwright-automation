import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { AgentsPage } from '../pages/AgentsPage';
import { CohortsPage } from '../pages/CohortsPage';
import { KnowledgePage } from '../pages/KnowledgePage';
import { ScorecardsPage } from '../pages/ScorecardsPage';
import { MonitoringPage } from '../pages/MonitoringPage';
import { QAAnalyticsPage } from '../pages/QAAnalyticsPage';
import { SimulatorPage } from '../pages/SimulatorPage';
import { ChatSimulationPage } from '../pages/ChatSimulationPage';
import { AssessmentsPage } from '../pages/AssessmentsPage';
import { AgentPerformancePage } from '../pages/AgentPerformancePage';
import { CohortGapAnalysisPage } from '../pages/CohortGapAnalysisPage';
import { ApiKeysPage } from '../pages/ApiKeysPage';
import { attachConsoleLogger } from '../utils/reportHelpers';

export type RevOnPages = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  agentsPage: AgentsPage;
  cohortsPage: CohortsPage;
  knowledgePage: KnowledgePage;
  scorecardsPage: ScorecardsPage;
  monitoringPage: MonitoringPage;
  qaAnalyticsPage: QAAnalyticsPage;
  simulatorPage: SimulatorPage;
  chatSimulationPage: ChatSimulationPage;
  assessmentsPage: AssessmentsPage;
  agentPerformancePage: AgentPerformancePage;
  cohortGapAnalysisPage: CohortGapAnalysisPage;
  apiKeysPage: ApiKeysPage;
};

export const test = base.extend<RevOnPages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  agentsPage: async ({ page }, use) => {
    await use(new AgentsPage(page));
  },

  cohortsPage: async ({ page }, use) => {
    await use(new CohortsPage(page));
  },

  knowledgePage: async ({ page }, use) => {
    await use(new KnowledgePage(page));
  },

  scorecardsPage: async ({ page }, use) => {
    await use(new ScorecardsPage(page));
  },

  monitoringPage: async ({ page }, use) => {
    await use(new MonitoringPage(page));
  },

  qaAnalyticsPage: async ({ page }, use) => {
    await use(new QAAnalyticsPage(page));
  },

  simulatorPage: async ({ page }, use) => {
    await use(new SimulatorPage(page));
  },

  chatSimulationPage: async ({ page }, use) => {
    await use(new ChatSimulationPage(page));
  },

  assessmentsPage: async ({ page }, use) => {
    await use(new AssessmentsPage(page));
  },

  agentPerformancePage: async ({ page }, use) => {
    await use(new AgentPerformancePage(page));
  },

  cohortGapAnalysisPage: async ({ page }, use) => {
    await use(new CohortGapAnalysisPage(page));
  },

  apiKeysPage: async ({ page }, use) => {
    await use(new ApiKeysPage(page));
  },
});

export { expect } from '@playwright/test';
