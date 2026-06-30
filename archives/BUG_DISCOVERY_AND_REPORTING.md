# BUG_DISCOVERY_AND_REPORTING.md

# Bug Discovery & Reporting Standards

## Purpose

This document defines how defects are discovered, validated, classified, documented, and tracked during automated execution.

The objective is to maximize high-quality defect discovery while minimizing false positives and duplicate reports.

---

# QA Mindset

Do not try to prove the application works.

Continuously compare:

Documented Requirement
↓

Observed Behaviour
↓

Expected Behaviour

Any meaningful deviation should be investigated.

---

# What Qualifies as a Bug

Treat the following as potential defects:

- Functional failures
- Broken business workflows
- Incorrect navigation
- Data persistence issues
- Missing validation
- Incorrect success/error messages
- UI inconsistencies
- State management issues
- Loading state issues
- Broken permissions
- Workflow dead ends
- Documentation mismatches
- Regressions

Do not report implementation guesses.

---

# Product Bug vs Automation Bug

## Product Bug

Evidence indicates the application behaves incorrectly.

Examples:

- Button does nothing.
- Save fails.
- Data disappears.
- Wrong workflow.
- Incorrect status.

Generate a bug report.

## Automation Bug

Evidence indicates the automation is unstable.

Examples:

- Locator outdated.
- Timing issue.
- Incorrect assertion.
- Framework configuration.

Improve the automation first.

Only report a product bug after ruling out automation failure.

---

# Verification Before Reporting

Before creating a defect:

1. Retry the failing step if appropriate.
2. Verify automation stability.
3. Compare against handbook.
4. Compare against user guide.
5. Confirm reproducibility when practical.

Avoid duplicate or speculative bugs.

---

# Evidence Collection

For every confirmed bug capture:

- Screenshot
- Timestamp
- Test ID
- Module
- Requirement
- URL/Page
- Relevant logs
- Error message (if any)

Evidence should allow another engineer to reproduce the issue.

---

# Bug Report Format

Generate reports using exactly:

Title

Description

Background

Steps to Reproduce

Expected

Actual

Module

Severity

Test ID

Requirement Reference

Screenshot Path

Log Path (if available)

---

# Severity Guidelines

Critical

- Prevents core business workflow.
- Data corruption.
- Security exposure.
- Application unusable.

High

- Major documented functionality blocked.
- No practical workaround.

Medium

- Functionality partially works.
- Workaround exists.

Low

- Minor UI or usability issue.
- Cosmetic issue.
- Text/alignment inconsistency.

Enhancement

- Improvement request.
- Not a defect.

---

# Duplicate Detection

Before reporting:

- Search existing bug reports.
- Match by requirement, workflow and behaviour.
- If duplicate:
  - Append evidence.
  - Do not create another report.

---

# Documentation Gaps

If the application and documentation differ:

Create a Documentation Gap Report instead of immediately classifying as a product bug.

Include:

- Requirement
- Documentation behaviour
- Observed behaviour
- Recommendation

---

# Reporting Rules

Use objective language.

Avoid:

"I think..."

"Probably..."

"Seems like..."

State only observable facts.

---

# Bug Repository

Store reports under:

bugs/

Organize by:

- Module
- Date
- Test Run

Maintain an index of:

- Open
- Fixed
- Duplicate
- Deferred

---

# Regression Tracking

Whenever a bug is fixed:

Associate it with one or more regression tests.

Future executions should automatically verify that the issue has not reappeared.

---

# Completion Criteria

Before ending a test run verify:

- All product defects documented.
- Duplicate reports eliminated.
- Evidence attached.
- Bug format followed.
- Documentation gaps separated from product defects.
