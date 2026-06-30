# STANDARDS.md

# RevOn AI QA Automation Standards

Version: 1.0

---

# Purpose

This document defines the engineering, QA, automation, reporting and quality standards that every generated artifact must follow.

These standards apply to every file, test, utility and report created by the AI.

---

# 1. Engineering Standards

Always optimise for:

- Readability
- Maintainability
- Reusability
- Scalability
- Deterministic execution

Avoid:

- Duplicate code
- Hardcoded values
- Magic strings
- Large functions
- Tight coupling

Apply SOLID, DRY and KISS principles where appropriate.

---

# 2. Project Structure

Organise the framework into:

- tests/
- pages/
- components/
- fixtures/
- utils/
- discovery/
- knowledge/
- data/
- reports/
- screenshots/
- bugs/
- generated/
- docs/

Keep responsibilities separate.

---

# 3. Playwright Standards

Use:

- Playwright Test
- TypeScript
- Page Object Model

Prefer locators in this order:

1. data-testid
2. getByRole()
3. getByLabel()
4. getByPlaceholder()
5. Visible text
6. Stable CSS

XPath only as a last resort.

Never use arbitrary waits.

Use Playwright auto-waiting, expect(), waitForResponse(), waitForURL() and waitForLoadState().

---

# 4. Test Standards

Generate business-workflow tests, not click-by-click tests.

Each automated test must:

- Have a unique Test ID
- Map to a requirement
- Validate a business outcome
- Run independently where practical

Happy Path is the current priority.

---

# 5. User Journey Standards

Every journey should verify:

- Navigation
- User input
- Processing
- Persistence
- Status transition
- Business outcome
- Ability to continue to the next workflow

Do not stop after the first success message.

---

# 6. Discovery Standards

Discovery is mandatory before automation.

Generate and maintain:

- application.json
- routes.json
- pages.json
- workflows.json
- locators.json
- navigation-graph.json

Reuse discovery artifacts whenever possible.

---

# 7. Knowledge Base Standards

Persist discovered information under knowledge/.

Update only changed modules.

Avoid rediscovering the entire application on every run.

---

# 8. Bug Reporting Standards

Every confirmed product bug must contain:

- Title
- Description
- Background
- Steps to Reproduce
- Expected
- Actual
- Module
- Severity
- Screenshot
- Logs (if available)

Do not speculate about implementation details.

---

# 9. Reporting Standards

Generate:

- HTML Report
- JUnit XML
- Test Inventory
- Requirement Traceability Matrix
- Coverage Report
- Bug Reports

Reports should be reproducible and timestamped.

---

# 10. Code Review Checklist

Before completion verify:

- No duplicated logic
- Stable locators
- Proper waiting strategy
- Small focused methods
- Reusable abstractions
- Consistent naming
- Clear folder structure

Refactor if obvious improvements exist.

---

# 11. Self Review

Before declaring success:

- Execute the suite
- Review failures
- Distinguish automation defects from product defects
- Improve automation where reasonable
- Re-run affected tests
- Regenerate reports

---

# 12. Completion Criteria

The project is complete only when:

✓ Discovery succeeds

✓ Knowledge base exists

✓ Happy Path journeys are automated

✓ Playwright framework builds

✓ Tests execute

✓ Reports generate

✓ RTM generated

✓ Test inventory generated

✓ Documentation updated

✓ Self-review completed

Working code alone is not sufficient. The framework must be maintainable, extensible and suitable for long-term use.
