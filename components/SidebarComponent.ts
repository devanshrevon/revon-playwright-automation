import { Page, Locator } from '@playwright/test';
import { waitForHashRoute } from '../utils/waitHelpers';

export type SidebarRoute =
  | 'dashboard'
  | 'qa-analytics'
  | 'agents'
  | 'cohorts'
  | 'knowledge'
  | 'qa-scorecards'
  | 'monitoring'
  | 'assessments'
  | 'simulator'
  | 'chat-simulator'
  | 'agent-performance'
  | 'cohort-gap-analysis'
  | 'api-keys';

const ROUTE_LABELS: Record<SidebarRoute, string> = {
  'dashboard': 'Dashboard',
  'qa-analytics': 'QA Analytics',
  'agents': 'Agents',
  'cohorts': 'Cohorts',
  'knowledge': 'Knowledge',
  'qa-scorecards': 'QA Scorecards',
  'monitoring': 'Monitoring',
  'assessments': 'Assessments',
  'simulator': 'Simulator',
  'chat-simulator': 'Chat Simulation',
  'agent-performance': 'Agent Performance',
  'cohort-gap-analysis': 'Cohort Gap Analysis',
  'api-keys': 'API Keys',
};

// Actual URL hash values discovered from the live app — sidebar uses buttons not links
const ROUTE_HASHES: Record<SidebarRoute, string> = {
  'dashboard': '',
  'qa-analytics': 'qa-analytics',
  'agents': 'agents',
  'cohorts': 'cohorts',
  'knowledge': 'knowledge',
  'qa-scorecards': 'qa-scorecards',
  'monitoring': 'monitoring',
  'assessments': 'assessments',
  'simulator': 'simulator',
  'chat-simulator': 'chat-simulator',
  'agent-performance': 'agent-report',     // actual hash
  'cohort-gap-analysis': 'cohort-gap',     // actual hash
  'api-keys': 'keys',                      // actual hash
};

export class SidebarComponent {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private get sidebar(): Locator {
    return this.page.locator('nav, aside, [role="navigation"]').first();
  }

  /** Navigate to a route by clicking the sidebar button */
  async navigateTo(route: SidebarRoute): Promise<void> {
    const label = ROUTE_LABELS[route];
    const hash = ROUTE_HASHES[route];

    // Sidebar uses <button class="side-link"> elements — NOT <a> links
    const strategies = [
      () => this.page.getByRole('button', { name: label, exact: true }),
      () => this.page.getByRole('button', { name: label }),
      () => this.page.getByText(label, { exact: true }).first(),
    ];

    for (const getLocator of strategies) {
      const locator = getLocator().first();
      try {
        const count = await locator.count();
        if (count > 0) {
          // scrollIntoViewIfNeeded handles items below the sidebar viewport fold
          await locator.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {});
          await locator.click({ timeout: 10000 });
          if (hash) {
            await waitForHashRoute(this.page, hash).catch(() => {});
          }
          return;
        }
      } catch {
        // Try next strategy
      }
    }

    // Fallback: direct URL navigation with the correct hash
    const baseUrl = process.env.WEB_APP_URL || 'https://v10-frontend-v10.up.railway.app';
    const hashStr = hash ? `#${hash}` : '';
    await this.page.goto(`${baseUrl}/${hashStr}`, { waitUntil: 'domcontentloaded' });
  }

  /** Check whether the sidebar is visible */
  async isVisible(): Promise<boolean> {
    return this.sidebar.isVisible();
  }

  /** Get all visible sidebar navigation items */
  async getNavItems(): Promise<string[]> {
    const btns = this.page.locator('button.side-link');
    const count = await btns.count();
    const labels: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await btns.nth(i).textContent();
      if (text?.trim()) labels.push(text.trim());
    }
    return labels;
  }

  /** Click the Logout link at the bottom of the sidebar */
  async logout(): Promise<void> {
    const logoutLocators = [
      this.page.getByRole('button', { name: /log out/i }),
      this.page.getByRole('link', { name: /log out/i }),
      this.page.getByText(/log out/i, { exact: false }),
    ];

    for (const locator of logoutLocators) {
      if (await locator.isVisible({ timeout: 2000 }).catch(() => false)) {
        await locator.click();
        return;
      }
    }
    throw new Error('Logout button not found in sidebar');
  }
}
