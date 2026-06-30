# TEST_GENERATION_RULES.md

# Test Generation Rules

## Purpose

This document defines how automated test cases are discovered, generated, organized, maintained, and evolved.

The objective is to ensure every documented Happy Path workflow is represented by maintainable automated tests.

---

# 1. Source-Driven Generation

Generate tests from documentation, not from UI screens.

Priority:

1. Handbook
2. User Guide
3. Observed application behaviour

Never invent requirements.

---

# 2. Requirement Extraction

For every documented feature extract:

- Module
- Feature
- Business objective
- Preconditions
- Primary workflow
- Success criteria
- Dependencies

Store these in an internal requirement catalogue.

---

# 3. Test Granularity

Create tests at the business-workflow level.

Avoid tests that merely click buttons.

Each test should validate one meaningful user outcome.

---

# 4. Happy Path Strategy

For every workflow verify:

- Navigation succeeds
- Required inputs are accepted
- Expected processing completes
- Success feedback appears
- Data persists
- Next workflow can continue

---

# 5. Test Naming

Names should describe business intent.

Good:
- Create Agent Successfully
- Upload Knowledge and Index
- Generate QA Scorecard
- Evaluate Conversation

Avoid UI-centric names.

---

# 6. Test IDs

Generate stable IDs.

Format:

TC-<MODULE>-NNN

Examples:

TC-AUTH-001
TC-AGENT-001
TC-KNOWLEDGE-005

Never reuse IDs.

---

# 7. Test Inventory

Maintain:

- Test ID
- Module
- Feature
- Requirement
- Preconditions
- Priority
- Automation Status
- Execution Status
- Last Updated

Export:

- Markdown
- CSV
- Excel

Update automatically whenever tests change.

---

# 8. Requirement Traceability

Every requirement must map to one or more tests.

Generate an RTM showing:

Requirement
→ Test IDs
→ Coverage Status

Report uncovered requirements.

---

# 9. Duplicate Detection

Before generating a new test:

- Search existing inventory.
- Reuse or extend if appropriate.
- Avoid duplicate coverage.

---

# 10. Test Data

Use reusable fixtures.

Automatically discover sample files placed in project folders.

Avoid hardcoded filenames.

---

# 11. Assertions

Assert business outcomes only.

Examples:

- Agent exists
- Knowledge indexed
- Scorecard generated
- Conversation completed
- Report available

Do not over-assert cosmetic UI.

---

# 12. Documentation Changes

If handbook or user guide changes:

- Detect affected requirements.
- Update RTM.
- Update inventory.
- Add new tests.
- Mark obsolete tests for review.

Do not silently delete tests.

---

# 13. Execution Order

Prefer independent tests.

Where dependencies exist, create reusable setup rather than ordering tests.

---

# 14. Coverage Metrics

Generate:

- Total requirements
- Covered requirements
- Uncovered requirements
- Total tests
- Module-wise coverage
- Happy Path coverage percentage

---

# 15. Quality Checklist

Every generated test must:

- Map to documentation.
- Be readable.
- Be deterministic.
- Be maintainable.
- Avoid duplication.
- Use reusable abstractions.
- Produce meaningful assertions.

Do not consider generation complete until all documented Happy Path workflows are represented in the inventory.
