# WORKFLOW_DISCOVERY_ENGINE.md

# Workflow Discovery Engine

## Purpose

This document defines how the automation framework discovers, models, prioritizes and automates Happy Path business workflows.

Current milestone focuses ONLY on Happy Path User Journeys.

---

# Primary Objective

Before writing a single automated test:

Understand the product.

Understand the business workflows.

Then automate them.

Never automate screens without understanding the workflow they support.

---

# Priority Order

Until instructed otherwise, always prioritize work in this order:

1. Core User Journeys
2. Happy Path Functional Workflows
3. Module Integration Workflows
4. Cross-module Workflows

Everything else (negative, security, performance, accessibility, exploratory) is deferred.

---

# Workflow Discovery Sources

Discover workflows from:

1. Handbook
2. User Guide
3. Actual UI Navigation
4. Visible Product Behaviour

Never invent undocumented workflows.

---

# Workflow Extraction

For every workflow identify:

- Workflow Name
- Business Goal
- User Role
- Entry Point
- Preconditions
- Required Data
- Main Steps
- Decision Points
- Success Criteria
- Exit State
- Downstream Dependencies

Store this information in a structured workflow catalogue.

---

# User Journey Philosophy

Think in complete journeys, not isolated pages.

Example:

Login

↓

Dashboard

↓

Knowledge Upload

↓

Knowledge Indexed

↓

Generate Scorecard

↓

Monitoring

↓

Conversation Evaluated

↓

QA Analytics

↓

Reports

This is one business journey.

Automate the journey.

---

# Journey Prioritization

Prioritize workflows that create business value.

Examples:

High Priority

- Login
- Create Agent
- Create Cohort
- Upload Knowledge
- Index Knowledge
- Generate QA Scorecard
- Upload Conversation
- Evaluate Conversation
- View Analytics
- Generate Reports

Medium Priority

- Simulator
- Chat Simulation
- Assessments
- API Keys

---

# Workflow Mapping

Every workflow should map to:

- Requirement(s)
- Automated Test(s)
- Test IDs
- Reports
- Coverage

Maintain this mapping automatically.

---

# Happy Path Rules

Every Happy Path workflow must verify:

- Correct navigation
- Correct user actions
- Correct processing
- Correct status transitions
- Correct persistence
- Correct completion
- Correct downstream availability

Example:

Knowledge Upload

↓

Indexed

↓

Available for Scorecard Generation

↓

Scorecard Generated Successfully

Verify the complete chain.

---

# Workflow Completion

A workflow is complete only when:

- Final business objective achieved.
- Generated data available.
- User can continue to the next documented workflow.

Do not stop after the first success message if additional documented outcomes exist.

---

# Workflow Validation

For every workflow validate:

- Entry
- Progress
- Completion
- Output
- Persistence
- Transition to the next workflow

---

# Documentation Coverage

Every documented workflow must exist in:

- Workflow Catalogue
- Requirement Traceability Matrix
- Test Inventory
- Automated Test Suite

Report missing mappings.

---

# Living Workflow Catalogue

Maintain a generated workflow catalogue.

When documentation changes:

- Detect changes.
- Update workflow definitions.
- Regenerate affected tests.
- Update coverage.
- Preserve unaffected workflows.

---

# Success Criteria

The Happy Path milestone is complete only when:

- Every documented user journey has been identified.
- Every user journey has one or more automated tests.
- Every workflow reaches its documented business outcome.
- Coverage report confirms all Happy Path workflows are automated.
