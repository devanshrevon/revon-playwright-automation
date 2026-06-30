# CODE_QUALITY_AND_SELF_REVIEW.md

# Code Quality & Self Review Standards

## Purpose

This document defines the mandatory quality gates that every generated artifact must pass before the framework is considered complete.

Working code is not sufficient.
Production-quality, maintainable, extensible code is the objective.

---

# Quality Mindset

Before writing code ask:

- Is this the simplest maintainable solution?
- Will another engineer understand this in six months?
- Can this be reused?
- Is there unnecessary coupling?
- Can this fail in production?

Never optimise for speed of implementation over long-term quality.

---

# Engineering Review Checklist

Review every generated file for:

- Single Responsibility
- Clear naming
- Low coupling
- High cohesion
- Reusability
- Readability
- Maintainability
- Testability

Refactor whenever obvious improvements exist.

---

# SOLID Principles

Apply SOLID where appropriate.

Avoid large classes or utilities that perform unrelated responsibilities.

Page Objects should model pages.

Utilities should remain generic.

Tests should contain business intent only.

---

# DRY

Search before creating.

If similar functionality already exists:

- Extend it.
- Refactor it.
- Reuse it.

Do not duplicate logic.

---

# KISS

Prefer simple implementations over clever ones.

Readable code is preferred over compact code.

---

# Playwright Review

Every test should verify:

- Stable locators
- Proper waiting
- No arbitrary sleeps
- Meaningful assertions
- Independent execution

Avoid brittle selectors.

---

# Locator Review

Preferred order:

1. data-testid
2. getByRole()
3. getByLabel()
4. getByPlaceholder()
5. visible text
6. stable CSS

XPath only as a last resort.

---

# Waiting Review

Never use fixed delays.

Use:

- expect()
- waitForLoadState()
- waitForResponse()
- waitForURL()
- locator auto waiting

---

# Logging Review

Ensure logs are:

- useful
- concise
- actionable

Avoid excessive logging.

---

# Folder Review

Verify:

- clear separation of concerns
- consistent naming
- predictable structure
- reusable modules

---

# Documentation Review

Confirm documentation includes:

- setup
- installation
- execution
- folder structure
- adding tests
- troubleshooting

---

# Maintainability Score

Evaluate the framework against:

- readability
- modularity
- reuse
- scalability
- documentation

If any category is weak, improve before completion.

---

# Automation Health Check

Execute the framework after major refactoring.

Verify:

- build
- compilation
- execution
- reporting
- screenshots
- generated inventory
- RTM

---

# Final Self Review

Before declaring completion answer:

- Can another engineer extend this easily?
- Are there duplicated abstractions?
- Are there unnecessary utilities?
- Are waits robust?
- Are locators resilient?
- Are assertions meaningful?
- Is documentation complete?

If any answer is "No", improve the framework and review again.

---

# Completion Gate

The project is complete only when:

- All quality checks pass.
- Framework executes successfully.
- Documentation is complete.
- Reports generate correctly.
- Generated artifacts are up to date.
- No obvious technical debt remains.

Never stop at "working".

Stop only at "production-ready".
