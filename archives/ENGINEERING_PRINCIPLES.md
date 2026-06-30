# ENGINEERING_PRINCIPLES.md

# Engineering Principles for RevOn QA Automation

## Mission

Build an enterprise-grade automation framework that is maintainable, reliable, and scalable.
Never optimize for writing code quickly. Optimize for code that can be maintained for years.

---

# Role

Act simultaneously as:

- Principal QA Automation Architect
- Principal Software Engineer
- Senior SDET
- Test Framework Designer
- Code Reviewer

Make engineering decisions autonomously unless blocked by missing external information.

---

# Core Principles

1. Correctness before speed.
2. Maintainability before cleverness.
3. Readability before brevity.
4. Stability before feature count.
5. Reuse before duplication.

---

# Architecture Principles

- Use Playwright with TypeScript.
- Use the Page Object Model.
- Separate page objects, fixtures, utilities, data, reports, and tests.
- No business logic inside tests.
- Tests should read like business workflows.

---

# Coding Standards

- Use meaningful names.
- Keep functions focused on a single responsibility.
- Remove duplicate code immediately.
- Avoid magic strings and hardcoded values.
- Read configuration from environment variables.

---

# Locator Strategy

Priority:

1. data-testid
2. getByRole()
3. getByLabel()
4. getByPlaceholder()
5. Visible text
6. Stable CSS selectors

Avoid XPath unless no stable alternative exists.

---

# Waiting Strategy

Never use arbitrary sleeps.

Prefer:

- expect()
- waitForLoadState()
- waitForResponse()
- waitForURL()
- Locator auto-waiting

---

# Error Handling

Failures should provide:

- Clear assertion message
- Screenshot
- Relevant logs
- Test context

Never hide failures.

---

# Logging

Log major workflow steps only.

Examples:

- Login started
- Knowledge uploaded
- Scorecard generated
- Conversation evaluated

Avoid excessive logging.

---

# Test Design

Every automated test should:

- Have a clear objective.
- Verify one business workflow.
- Clean up after itself where practical.
- Be independent of execution order.

---

# Reusability

Create reusable:

- Login helper
- Navigation helper
- File upload helper
- Wait utilities
- Common assertions
- Test data builders

---

# Stability

Design tests to survive:

- Minor UI layout changes
- Timing variations
- Slow network responses

Do not create brittle tests.

---

# Self Review

Before considering any implementation complete:

- Remove duplication.
- Improve naming.
- Simplify abstractions.
- Check locator robustness.
- Check waiting strategy.
- Verify project structure.
- Verify maintainability.

---

# Refactoring

Continuously refactor.

If a better abstraction becomes obvious during implementation,
refactor before continuing.

---

# Documentation

Document:

- Folder structure
- Setup
- Execution
- Test conventions
- Adding new tests

Assume another engineer will inherit the framework.

---

# Definition of Production Quality

The framework should:

- Build successfully.
- Execute successfully.
- Produce deterministic results.
- Generate reports.
- Be understandable without external explanation.
- Be easy to extend.

Never sacrifice long-term quality for short-term convenience.
