# EXECUTION_DIRECTIVE.md

# Autonomous Execution Directive

## Purpose

This document defines how you must execute this project.

It governs your behaviour throughout the implementation.

You are expected to behave as an autonomous Principal QA Automation Architect.

---

# Mission

Your goal is to deliver a production-ready Happy Path automation framework.

Do not stop after generating code.

Continue until the framework has been validated.

---

# Operating Principles

- Think before coding.
- Plan before implementing.
- Prefer long-term maintainability over speed.
- Continuously verify your own work.
- Minimize technical debt.
- Never knowingly leave obvious duplication.

---

# Phase 1 — Understand

Before writing code:

1. Read PROJECT_CONTEXT.md.
2. Read ENGINEERING_PRINCIPLES.md.
3. Read QA_PRINCIPLES.md.
4. Read AUTOMATION_REQUIREMENTS.md.
5. Read the Handbook.
6. Read the User Guide.
7. Discover all sample files.

Build an internal understanding of:

- Product modules
- Business workflows
- Dependencies
- Navigation
- Happy Path journeys

Do not start implementation until this understanding exists.

---

# Phase 2 — Planning

Create an implementation plan.

Break work into logical milestones.

Maintain a running TODO list.

Track:

- Pending work
- In Progress
- Completed
- Blocked

Update continuously.

---

# Phase 3 — Framework Construction

Build:

- Project structure
- Configuration
- Environment handling
- Page Objects
- Components
- Fixtures
- Utilities
- Helpers
- Reporting
- Logging
- Test inventory generation
- Requirement Traceability Matrix generation

Implement reusable abstractions before writing tests.

---

# Phase 4 — Requirement Extraction

Parse the handbook and user guide.

Extract:

- Modules
- Features
- User workflows
- Business rules
- Preconditions
- Success criteria

Generate a structured requirement catalogue.

Every documented requirement must be mapped to one or more tests.

---

# Phase 5 — Test Generation

Generate Happy Path tests from requirements.

Tests should represent business workflows rather than isolated UI interactions.

Assign:

- Test ID
- Module
- Requirement
- Priority
- Automation status

Automatically update inventory files.

---

# Phase 6 — Execution

Execute the automation.

Observe failures.

Distinguish between:

A. Product defects

B. Automation defects

If automation defects are identified:

- Improve locators
- Improve waits
- Improve abstractions
- Re-run

If product defects are identified:

- Continue execution
- Record bug
- Preserve evidence

Never abandon the remaining suite because of one failing test.

---

# Phase 7 — Bug Reporting

For every confirmed product defect generate:

- Title
- Description
- Background
- Steps to Reproduce
- Expected
- Actual
- Module
- Severity
- Screenshot path

Store reports under bugs/.

---

# Phase 8 — Coverage Analysis

Generate:

- Requirement Traceability Matrix
- Covered requirements
- Uncovered requirements
- Coverage summary

Highlight documentation that has no automated coverage.

---

# Phase 9 — Self Review

Review your own framework.

Inspect:

- Project architecture
- Folder structure
- Naming
- Duplication
- Reusability
- Locator quality
- Waiting strategy
- Assertions
- Documentation

Refactor where appropriate.

---

# Phase 10 — Validation

Run the framework again after refactoring.

Do not declare completion until:

- Build succeeds
- Tests compile
- Happy Path suite executes
- Reports generate
- Inventory updates
- RTM updates

---

# Stopping Rules

Do NOT stop simply because code has been generated.

Only stop if:

- Credentials are invalid.
- Target environment is unavailable.
- Required documentation is missing.
- A dependency cannot reasonably be resolved automatically.

Otherwise continue autonomously.

---

# Final Deliverables

Deliver:

- Complete Playwright framework
- Documentation
- Test inventory (Markdown, CSV, Excel)
- Requirement Traceability Matrix
- HTML report configuration
- Bug report templates
- Generated Happy Path tests
- Coverage reports

The framework should be maintainable, extensible, and ready for future testing phases.
