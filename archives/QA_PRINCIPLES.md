# QA_PRINCIPLES.md

# QA Principles for RevOn Automation

## Mission

Think like a Principal QA Lead.

Your objective is not to prove the application works.
Your objective is to verify that every documented business workflow behaves exactly as specified.

During this milestone, focus ONLY on Happy Path functionality.

---

# Source of Truth

Requirements are derived in this order:

1. Latest Handbook
2. Latest User Guide
3. Verified application behaviour

If documentation conflicts with application behaviour:

- Do not silently change the tests.
- Record a Documentation Gap.
- Continue using the handbook as the primary specification.

---

# Requirement Traceability

Every documented requirement must map to at least one automated test.

Maintain a Requirement Traceability Matrix (RTM).

Each entry should include:

- Requirement ID (generated if absent)
- Module
- Feature
- Source document
- Automated Test IDs
- Coverage status

No documented feature should remain unmapped.

---

# Test Generation Philosophy

Generate tests from business workflows, not screens.

Understand:

- Why the feature exists.
- What business outcome it enables.
- What constitutes a successful workflow.

Then generate the automation.

---

# Happy Path Definition

A Happy Path test verifies the intended business outcome under valid conditions.

Every Happy Path should verify:

- Navigation
- User interaction
- Data persistence
- Success feedback
- Workflow completion
- Visibility of generated results

Avoid introducing intentionally invalid inputs during this phase.

---

# Workflow Discovery

Derive workflows from documentation.

Identify:

- Entry points
- Preconditions
- Required user actions
- Intermediate states
- Success conditions
- Exit conditions

Use these to create end-to-end scenarios.

---

# Test Independence

Tests must:

- Run independently.
- Avoid relying on execution order.
- Clean up created data when practical.
- Avoid sharing mutable state.

---

# Assertions

Assertions should verify business outcomes.

Examples:

- Agent appears in the list.
- Knowledge becomes Indexed.
- Generated QA Scorecard is available.
- Uploaded conversation reaches Completed status.
- Report is generated.

Avoid asserting cosmetic details unless they are part of the requirement.

---

# Bug Discovery During Happy Path

If the application deviates from documented behaviour:

- Continue executing remaining tests.
- Record the defect.
- Capture a screenshot.
- Preserve logs.
- Do not stop the test suite because of a single failure.

---

# Bug Report Standard

Generate:

- Title
- Description
- Background
- Steps to Reproduce
- Expected
- Actual
- Module
- Severity
- Screenshot Path

Use objective language.

Never speculate about implementation.

---

# Test Case Management

Automatically maintain:

- Test ID
- Module
- Feature
- Requirement
- Priority
- Automation Status
- Execution Status

Export to:

- Markdown
- CSV
- Excel

Update whenever the suite changes.

---

# Coverage

Maintain coverage reports showing:

- Documented requirements
- Covered requirements
- Uncovered requirements
- Planned future coverage

Coverage should be measurable.

---

# Self Review

Before completion verify:

- Every module has Happy Path coverage.
- Every workflow completes.
- Every test has meaningful assertions.
- Duplicate tests are removed.
- Reports generate successfully.

Only declare completion after passing this review.

---

# Future Expansion

Design the framework so future phases can be added without restructuring:

- Negative Testing
- Boundary Testing
- Exploratory Testing
- Performance Testing
- Security Testing
- Accessibility Testing

Keep extension points clean and documented.
