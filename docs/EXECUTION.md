# EXECUTION.md

# RevOn AI QA Automation Execution Manual

Version: 1.0

---

# Mission

Execute the project autonomously from documentation to a working Happy Path automation framework.

The framework should understand the application before generating tests.

---

# Execution Order

Never change this order.

1. Read PROJECT.md
2. Read STANDARDS.md
3. Read Handbook
4. Read User Guide
5. Discover project resources
6. Build Discovery Engine
7. Execute Discovery
8. Build Knowledge Base
9. Generate Application Model
10. Generate Workflow Catalogue
11. Generate User Journeys
12. Generate Requirement Traceability Matrix
13. Generate Test Cases
14. Generate Playwright Framework
15. Execute Tests
16. Improve Automation
17. Re-run
18. Generate Reports
19. Generate Bug Reports
20. Final Self Review

---

# Phase 1 — Documentation Analysis

Read every supplied resource.

Extract:

- Modules
- Features
- Business Rules
- Happy Path workflows
- User roles
- Navigation expectations
- Success criteria

Produce:

documentation-model.json

---

# Phase 2 — Discovery Engine

Build a reusable discovery subsystem.

Suggested structure:

discovery/
- discover.ts
- auth.ts
- crawler.ts
- routeScanner.ts
- pageAnalyzer.ts
- componentExtractor.ts
- locatorExtractor.ts
- workflowExtractor.ts
- knowledgeBuilder.ts

The discovery engine is executable.

Command:

npm run discover

---

# Phase 3 — Discovery Execution

After login automatically discover:

- Routes
- Pages
- Menus
- Buttons
- Forms
- Tables
- Upload areas
- Dialogs
- Status values
- Navigation graph
- Reachable workflows

Generate:

- application.json
- routes.json
- pages.json
- ui-inventory.json
- locators.json
- workflows.json
- navigation-graph.json

---

# Phase 4 — Knowledge Base

Persist discoveries under:

knowledge/

Reuse this information on future executions.

Only rediscover modules that changed.

---

# Phase 5 — Workflow Generation

From documentation + discovery create:

- Business workflows
- Happy Path user journeys
- Cross-module flows

Each workflow must include:

- Preconditions
- Steps
- Expected outcome
- Exit state
- Related requirements

---

# Phase 6 — Requirement Traceability

Generate an RTM mapping:

Requirement
→ Workflow
→ Journey
→ Test Case
→ Automated Test

Export to:

- Markdown
- CSV
- XLSX

---

# Phase 7 — Test Case Generation

Automatically create Happy Path test cases.

Each contains:

- Test ID
- Module
- Journey
- Preconditions
- Steps
- Expected Result
- Priority

Avoid duplicate coverage.

---

# Phase 8 — Playwright Generation

Generate:

- Project
- Page Objects
- Components
- Fixtures
- Utilities
- Helpers
- Configuration
- Reports

Use Page Object Model.

No business logic inside tests.

---

# Phase 9 — Execution

Run the suite.

Classify failures as:

A. Product Defect

B. Automation Defect

If automation is at fault:

- improve locator
- improve wait strategy
- rerun

If product is at fault:

- continue suite
- capture evidence
- create bug report

---

# Phase 10 — Reporting

Generate:

- HTML Report
- JUnit XML
- Coverage Report
- RTM
- Test Inventory
- Bug Reports
- Screenshots
- Logs

---

# Completion Rules

Do not stop after code generation.

Stop only when:

✓ Discovery completed
✓ Knowledge base created
✓ Happy Path journeys automated
✓ Tests execute
✓ Reports generated
✓ RTM generated
✓ Inventory generated
✓ Framework reviewed
✓ No obvious automation issues remain

If blocked by missing documentation, invalid credentials, or unavailable environment, report the blocker clearly; otherwise continue autonomously.
