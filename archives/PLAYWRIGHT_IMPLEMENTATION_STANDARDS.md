# PLAYWRIGHT_IMPLEMENTATION_STANDARDS.md

# Playwright Implementation Standards

## Purpose

This document defines the mandatory implementation standards for the Playwright automation framework. Follow these rules to produce stable, maintainable, enterprise-quality automation.

---

# Technology

- Playwright Test
- TypeScript
- Node.js
- Native Playwright APIs where possible

---

# Page Object Model

Each application page must have exactly one Page Object.

Page Objects should expose business actions, not UI mechanics.

Examples:

- login()
- createAgent()
- uploadKnowledge()
- generateScorecard()
- evaluateConversation()

Do not expose clickButton(), typeTextbox() style APIs unless building reusable components.

---

# Component Objects

Extract reusable UI widgets into components.

Examples:

- Sidebar
- Header
- Toast
- Modal
- File Picker
- Table
- Pagination
- Search Bar

Pages should compose components instead of duplicating logic.

---

# Locator Strategy

Preferred order:

1. data-testid
2. getByRole()
3. getByLabel()
4. getByPlaceholder()
5. getByText()
6. Stable CSS

XPath is a last resort.

Centralize repeated locators.

---

# Waiting Strategy

Never use hardcoded delays.

Use:

- expect()
- locator.waitFor()
- waitForURL()
- waitForResponse()
- waitForLoadState()

Prefer waiting for business state rather than elapsed time.

---

# Assertions

Assert business outcomes.

Examples:

- Agent exists
- Knowledge indexed
- Scorecard generated
- Report visible

Avoid asserting layout unless it is a documented requirement.

---

# Authentication

Reuse authenticated sessions whenever appropriate.

Avoid repeated logins for every test if Playwright storage state can be safely used.

---

# Fixtures

Create fixtures for:

- Browser Context
- Authenticated User
- Test Data
- Common Navigation

Fixtures should reduce setup duplication.

---

# File Uploads

Support reusable upload helpers.

Automatically discover supported files from the project data folders.

Do not hardcode sample filenames.

---

# Test Isolation

Tests must:

- Run independently
- Avoid shared mutable state
- Clean up created entities when practical

---

# Parallel Execution

Design tests to support parallel execution where safe.

Avoid hidden dependencies between tests.

---

# Retry Policy

Retries should help identify transient failures, not hide genuine product defects.

If repeated retries are required, improve the automation instead.

---

# Failure Artifacts

On failure capture:

- Screenshot
- HTML report
- Relevant logs

Store artifacts in predictable locations.

---

# Reporting

Generate:

- Playwright HTML Report
- JUnit XML
- Test inventory updates
- Requirement Traceability updates

---

# Code Review Checklist

Verify:

- Stable locators
- No arbitrary waits
- Reusable abstractions
- Meaningful assertions
- Small focused methods
- Consistent naming
- Minimal duplication

---

# Definition of Good Automation

Automation should be:

- Deterministic
- Readable
- Maintainable
- Modular
- Extensible
- Fast enough for routine regression
- Easy for another engineer to understand without additional explanation
