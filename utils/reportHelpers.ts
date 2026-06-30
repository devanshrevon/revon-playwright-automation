import * as fs from 'fs';
import * as path from 'path';
import { Page } from '@playwright/test';
import { ensureDir, writeJson } from './fileHelpers';

const PROJECT_ROOT = path.resolve(__dirname, '..');
const BUGS_DIR = path.join(PROJECT_ROOT, 'bugs');
const SCREENSHOTS_DIR = path.join(PROJECT_ROOT, 'reports', 'screenshots');

export interface BugReport {
  id: string;
  title: string;
  description: string;
  module: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: 'product-defect' | 'automation-defect';
  testId: string;
  stepsToReproduce: string[];
  expected: string;
  actual: string;
  url: string;
  screenshotPath?: string;
  consoleLogs?: string[];
  networkLogs?: string[];
  timestamp: string;
}

let bugCounter = 0;

/** Generate a unique bug report ID */
function nextBugId(): string {
  bugCounter++;
  return `BUG-${String(bugCounter).padStart(4, '0')}`;
}

/** Capture a screenshot on failure and return the path */
export async function captureFailureScreenshot(page: Page, testId: string): Promise<string> {
  ensureDir(SCREENSHOTS_DIR);
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const filePath = path.join(SCREENSHOTS_DIR, `${testId}-${ts}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  return filePath;
}

/** Capture browser console logs (call before test ends) */
const consoleMessages: Map<string, string[]> = new Map();

export function attachConsoleLogger(page: Page, testId: string): void {
  const logs: string[] = [];
  consoleMessages.set(testId, logs);
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      logs.push(`[${msg.type().toUpperCase()}] ${msg.text()}`);
    }
  });
}

export function getConsoleLogs(testId: string): string[] {
  return consoleMessages.get(testId) ?? [];
}

/** Save a bug report JSON file */
export function saveBugReport(report: Omit<BugReport, 'id' | 'timestamp'>): BugReport {
  ensureDir(BUGS_DIR);
  const full: BugReport = {
    ...report,
    id: nextBugId(),
    timestamp: new Date().toISOString(),
  };
  const fileName = `${full.id}-${full.testId.replace(/[^a-zA-Z0-9-]/g, '_')}.json`;
  writeJson(path.join(BUGS_DIR, fileName), full);
  return full;
}

/** Generate the final execution summary markdown */
export function generateExecutionSummary(results: Array<{
  testId: string;
  name: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  bugs: string[];
}>): void {
  const passed = results.filter((r) => r.status === 'passed').length;
  const failed = results.filter((r) => r.status === 'failed').length;
  const skipped = results.filter((r) => r.status === 'skipped').length;
  const total = results.length;
  const passRate = total > 0 ? Math.round((passed / total) * 100) : 0;

  const lines = [
    '# RevOn QA Automation — Execution Summary',
    '',
    `**Generated:** ${new Date().toISOString()}`,
    `**Total Tests:** ${total}`,
    `**Passed:** ${passed} | **Failed:** ${failed} | **Skipped:** ${skipped}`,
    `**Pass Rate:** ${passRate}%`,
    '',
    '---',
    '',
    '## Test Results',
    '',
    '| Test ID | Name | Status | Duration (s) | Bugs |',
    '|---------|------|--------|--------------|------|',
    ...results.map((r) => {
      const status = r.status === 'passed' ? '✅ PASS' : r.status === 'failed' ? '❌ FAIL' : '⏭ SKIP';
      const bugs = r.bugs.length > 0 ? r.bugs.join(', ') : '—';
      return `| ${r.testId} | ${r.name} | ${status} | ${(r.duration / 1000).toFixed(1)} | ${bugs} |`;
    }),
    '',
    '---',
    '',
    '## Bug Reports',
    '',
  ];

  const bugsDir = BUGS_DIR;
  if (fs.existsSync(bugsDir)) {
    const bugFiles = fs.readdirSync(bugsDir).filter((f) => f.endsWith('.json'));
    if (bugFiles.length === 0) {
      lines.push('No bugs reported in this run.');
    } else {
      for (const f of bugFiles) {
        const bug = JSON.parse(fs.readFileSync(path.join(bugsDir, f), 'utf8')) as BugReport;
        lines.push(`### ${bug.id} — ${bug.title}`);
        lines.push(`- **Severity:** ${bug.severity}`);
        lines.push(`- **Type:** ${bug.type}`);
        lines.push(`- **Module:** ${bug.module}`);
        lines.push(`- **Test:** ${bug.testId}`);
        lines.push(`- **URL:** ${bug.url}`);
        lines.push('');
      }
    }
  }

  const outputPath = path.join(PROJECT_ROOT, 'reports', 'execution-summary.md');
  ensureDir(path.dirname(outputPath));
  fs.writeFileSync(outputPath, lines.join('\n'), 'utf8');
  console.info(`[ReportHelpers] Execution summary saved: ${outputPath}`);
}

/** Generate automation readiness report from knowledge base */
export function generateAutomationReadinessReport(knowledgeDir: string): void {
  const report = [
    '# Automation Readiness Report',
    '',
    `**Generated:** ${new Date().toISOString()}`,
    `**Discovery Source:** ${knowledgeDir}`,
    '',
    '## Status',
    '',
  ];

  const files = [
    'application.json',
    'routes.json',
    'pages.json',
    'workflow-catalogue.json',
    'navigation-graph.json',
    'locator-catalogue.json',
  ];

  for (const f of files) {
    const exists = fs.existsSync(path.join(knowledgeDir, f));
    report.push(`- ${exists ? '✅' : '❌'} ${f}`);
  }

  report.push('');
  report.push('## Readiness Decision');
  const allPresent = files.every((f) => fs.existsSync(path.join(knowledgeDir, f)));
  if (allPresent) {
    report.push('✅ All required discovery artifacts present. Automation may proceed.');
  } else {
    report.push('⚠️ Some discovery artifacts are missing. Run `npm run discover` first.');
  }

  const outputPath = path.join(knowledgeDir, 'automation-readiness.md');
  fs.writeFileSync(outputPath, report.join('\n'), 'utf8');
}
