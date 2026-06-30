# PROJECT.md

# RevOn AI QA Automation Project

Version: 1.0

---

# Objective

Build a production-quality QA automation framework for the RevOn platform using Claude Code.

The framework shall prioritize:

1. Happy Path User Journeys
2. End-to-End Business Workflows
3. Functional Validation

Negative, performance, security, accessibility and exploratory testing are intentionally deferred.

---

# Product

RevOn is an AI-powered conversation intelligence and QA platform.

Core modules include:

- Authentication
- Dashboard
- Agents
- Cohorts
- Knowledge
- QA Scorecards
- Monitoring
- Analytics
- Reports
- Simulator
- Chat Simulation
- Assessments
- API Keys

---

# Available Resources

The automation should use:

- Latest Handbook
- Latest User Guide
- Sample SOPs
- Sample Audio Files
- Sample Transcripts
- Test Data
- URLs
- Credentials

These resources represent the product specification.

---

# Environment

Frontend

https://v10-frontend-v10.up.railway.app

Backend

https://revon-coach-v10.up.railway.app/v1

Credentials are supplied through environment variables.

---

# Overall Goal

Create an autonomous QA framework capable of:

- Discovering the application
- Understanding workflows
- Building an application model
- Generating Happy Path journeys
- Generating Playwright automation
- Executing tests
- Detecting bugs
- Producing reports
- Maintaining traceability

---

# Development Phases

## Phase 1

Discovery Engine

Outputs:

- application.json
- routes.json
- pages.json
- navigation-graph.json
- locator-catalogue.json
- workflow-catalogue.json

No Playwright tests should be generated before discovery completes.

---

## Phase 2

Application Knowledge Base

Persist discovered information so future executions reuse existing knowledge instead of rediscovering unchanged areas.

---

## Phase 3

Happy Path User Journey Generation

Generate complete business journeys from documentation and discovered workflows.

Examples:

- Login → Dashboard
- Create Agent
- Create Cohort
- Upload Knowledge → Index Knowledge
- Generate QA Scorecard
- Upload Conversation
- Evaluate Conversation
- View Analytics
- Generate Reports

---

## Phase 4

Automation Generation

Generate:

- Playwright project
- Page Objects
- Components
- Fixtures
- Utilities
- Helpers
- Test Data Builders
- Reports

---

## Phase 5

Execution

Run the generated automation.

Differentiate between:

- Product defects
- Automation defects

Improve automation when appropriate before reporting product defects.

---

## Phase 6

Reporting

Generate:

- HTML Report
- JUnit XML
- Coverage Report
- Requirement Traceability Matrix
- Test Inventory
- Bug Reports

---

# Engineering Principles

Always prefer:

- Readability
- Maintainability
- Reusability
- Stable locators
- Robust waiting
- Small focused abstractions

Avoid:

- Arbitrary sleeps
- Hardcoded values
- Duplicate code
- Brittle selectors

---

# Definition of Done

The project is complete only when:

✓ Discovery succeeds

✓ Knowledge base generated

✓ Happy Path journeys generated

✓ Playwright framework generated

✓ Tests execute successfully

✓ Reports generated

✓ RTM generated

✓ Test inventory generated

✓ Framework documented

Code generation alone is NOT considered completion.
