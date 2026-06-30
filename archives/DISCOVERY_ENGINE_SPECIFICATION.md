# DISCOVERY_ENGINE_SPECIFICATION.md

# Discovery Engine Specification

## Purpose

The Discovery Engine is the first executable subsystem of the QA framework.

Its responsibility is to understand the application before automation is generated.

The automation framework MUST NOT begin generating Playwright tests until Discovery has completed successfully.

---

# Core Principle

Understand first.

Automate second.

Validate third.

---

# Discovery Lifecycle

```
Read Documentation
        ↓
Authenticate
        ↓
Discover Application
        ↓
Model Application
        ↓
Compare With Documentation
        ↓
Generate Knowledge Base
        ↓
Generate Automation
        ↓
Execute Tests
```

---

# Stage 1 – Documentation Analysis

Read:

- PROJECT_CONTEXT.md
- Handbook
- User Guide

Extract:

- Modules
- Features
- Business workflows
- User roles
- Expected navigation
- Expected outcomes

Generate:

documentation-model.json

---

# Stage 2 – Authentication

Authenticate using configured credentials.

Verify:

- Login success
- Landing page
- Available navigation
- User identity

Capture authentication state for reuse.

---

# Stage 3 – Route Discovery

Systematically visit every reachable page.

For every page collect:

- URL
- Title
- Breadcrumb
- Navigation source
- Accessible name
- Page purpose

Generate:

routes.json

---

# Stage 4 – Navigation Graph

Build a directed graph.

Capture:

Parent page

↓

Child page

↓

Available actions

↓

Reachable pages

Generate:

navigation-graph.json

---

# Stage 5 – UI Inventory

For every page catalogue:

- Buttons
- Inputs
- Tables
- Cards
- Modals
- Drawers
- Tabs
- Menus
- Upload controls
- Download controls
- Search
- Filters

Generate:

ui-inventory.json

---

# Stage 6 – Form Analysis

For every form identify:

- Required fields
- Optional fields
- Supported uploads
- Submit actions
- Cancel actions
- Success indicators

Generate:

forms.json

---

# Stage 7 – Table Analysis

For every table identify:

- Columns
- Sort
- Filter
- Search
- Pagination
- Row actions

Generate:

tables.json

---

# Stage 8 – Workflow Inference

Infer Happy Path workflows from:

Documentation

+

Navigation

+

Observed transitions

Generate:

workflow-catalogue.json

Every workflow should contain:

- Start
- Preconditions
- Steps
- Business outcome
- Exit state

---

# Stage 9 – Locator Catalogue

Generate preferred locators.

Priority:

1. data-testid
2. ARIA role
3. Label
4. Placeholder
5. Visible text
6. Stable CSS

Generate:

locator-catalogue.json

Score locator stability.

---

# Stage 10 – Requirement Mapping

Map:

Documentation Requirement

↓

Workflow

↓

Page

↓

Controls

↓

Automation Candidate

Generate:

requirement-map.json

---

# Stage 11 – Coverage Readiness

Generate:

- Covered workflows
- Missing workflows
- Undocumented pages
- Unreachable pages
- Discovery warnings

Output:

automation-readiness.md

Automation MUST begin only if:

✓ Authentication successful

✓ Navigation graph complete

✓ Workflow catalogue generated

✓ Locator catalogue generated

✓ Requirement mapping complete

---

# Knowledge Base

Maintain a persistent knowledge base.

Reuse previously discovered information.

Only rediscover changed modules when practical.

Avoid full rediscovery on every execution.

---

# Outputs

The Discovery Engine must generate:

- documentation-model.json
- routes.json
- navigation-graph.json
- ui-inventory.json
- forms.json
- tables.json
- workflow-catalogue.json
- locator-catalogue.json
- requirement-map.json
- automation-readiness.md

These artifacts become the single source of truth for automation generation.

---

# Success Criteria

Discovery is complete only when:

- Product structure is understood.
- Happy Path workflows are identified.
- Documentation has been mapped.
- Automation can be generated without trial-and-error.
