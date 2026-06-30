# APPLICATION_REVERSE_ENGINEERING.md

# Application Reverse Engineering & Discovery Engine

## Purpose

Before generating automation, the framework must understand the application.

Do **not** begin by writing Playwright tests.

The first executable phase of every fresh environment is **Discovery Mode**.

The objective is to build an accurate model of the application before generating any automation.

---

# Mission

Treat the application as an unknown system.

Discover it systematically.

Never rely on trial-and-error automation when the application can first be explored and modelled.

---

# Discovery First Principle

Execution order:

1. Read all project documents.
2. Read Handbook.
3. Read User Guide.
4. Launch the application.
5. Authenticate.
6. Explore the application.
7. Build an application model.
8. Compare discovered behaviour with documentation.
9. Generate workflow catalogue.
10. Generate automation.

Automation comes **after** discovery.

---

# Discovery Objectives

Automatically discover:

- Navigation structure
- Available modules
- Pages
- Routes
- Menus
- Buttons
- Forms
- Tables
- Filters
- Search boxes
- Dialogs
- File upload areas
- Wizards
- Status indicators
- Empty states
- Success states
- Error states (only those naturally encountered)
- User roles (if observable)
- Cross-module navigation

---

# Discovery Strategy

Perform a breadth-first exploration.

For every page:

- Record URL
- Page title
- Navigation path
- Visible actions
- Interactive controls
- Forms
- Tables
- Download actions
- Upload actions
- Child pages

Avoid destructive actions unless required for a documented Happy Path.

---

# DOM Intelligence

Build a UI inventory.

Capture:

- Accessible names
- Roles
- Labels
- Placeholders
- data-testid attributes
- Stable selectors
- Frequently reused components

Use this inventory to guide locator generation.

---

# Workflow Discovery

From the discovered application build:

- Module catalogue
- Page catalogue
- Navigation graph
- Workflow graph
- Cross-module dependency graph

Validate these against the Handbook and User Guide.

---

# Documentation Comparison

Compare:

Documented Features

↓

Discovered Features

Generate reports for:

- Missing in documentation
- Missing in application
- Naming inconsistencies
- Navigation inconsistencies
- Workflow inconsistencies

Do not classify these as product bugs automatically.

Store them as Documentation Gap Reports.

---

# Discovery Artifacts

Generate:

- application-map.json
- navigation-graph.json
- workflow-catalogue.json
- ui-inventory.json
- locator-catalogue.json
- requirement-mapping.json

Also generate readable Markdown summaries.

---

# Locator Catalogue

For every interactive element capture:

- Preferred locator
- Backup locator
- Page
- Module
- Business purpose

Use this catalogue when generating automation.

---

# Happy Path Identification

Identify complete business journeys from discovery.

Confirm that each documented journey exists in the application before automation begins.

---

# Unknown Features

If undocumented features are discovered:

- Record them.
- Mark as "Undocumented".
- Do not automate immediately.
- Present them in a discovery report.

---

# Discovery Validation

Before automation begins verify:

✓ Application map generated

✓ Navigation graph generated

✓ Module catalogue complete

✓ UI inventory generated

✓ Locator catalogue generated

✓ Workflow catalogue generated

✓ Documentation comparison complete

✓ Requirement mapping complete

Only then proceed to automation.

---

# Incremental Discovery

On subsequent executions:

- Detect application changes.
- Update only affected discovery artifacts.
- Preserve stable knowledge.
- Regenerate impacted workflows and tests only.

Avoid full rediscovery unless explicitly requested.

---

# Success Criteria

Discovery is successful when another engineer can understand the product structure without opening the application.

Automation should be generated from the discovery artifacts rather than directly from raw UI interactions whenever possible.
