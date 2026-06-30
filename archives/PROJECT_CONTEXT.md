# RevOn Platform v1.0 — Project Context

**Version:** 1.0  
**Project Owner:** Devansh Tiwari

---

# 1. Project Overview

This repository contains the complete Quality Assurance Automation Framework for **RevOn Platform v1.0**.

The objective is **not** to create a collection of Playwright scripts. The objective is to build a production-grade, maintainable, enterprise QA automation framework that serves as the permanent regression suite for the product.

The framework should be designed with long-term maintainability, scalability, readability, and extensibility in mind.

---

# 2. Product Overview

RevOn Platform is an AI-powered Conversation Intelligence platform.

Primary capabilities include:

- Knowledge Management
- Knowledge Indexing
- AI-generated QA Scorecards
- Conversation Monitoring
- Conversation Evaluation
- QA Analytics
- Reports
- Simulator
- Chat Simulation
- Assessments
- API Key Management

The handbook defines the product specification.

The user guide defines intended user workflows.

Together these documents form the primary source of truth.

---

# 3. Project Goal

Build a complete enterprise-grade automation framework capable of validating every documented Happy Path workflow of the application.

Current scope is Happy Path Functional Testing only.

---

# 4. Source of Truth

Priority:

1. Latest Handbook
2. Latest User Guide
3. Actual Application Behaviour

If documentation conflicts with application behaviour, generate a Documentation Gap Report.

---

# 5. Available Resources

- Handbook
- User Guide
- Sample SOPs
- Sample Audio Files
- Sample Transcripts
- Sample CSV/Test Data
- Login Credentials
- Application URLs

Automatically discover resources where practical.

---

# 6. Application URLs

Frontend:

https://v10-frontend-v10.up.railway.app

Backend API:

https://revon-coach-v10.up.railway.app/v1

---

# 7. Credentials

Use environment variables.

Email:
ram@niftel.com

Password:
devansh21

---

# 8. Product Modules

- Authentication
- Dashboard
- Agents
- Cohorts
- Knowledge
- QA Scorecards
- Monitoring
- QA Analytics
- Simulator
- Chat Simulation
- Assessments
- Reports
- API Keys

---

# 9. Expected Workflow

Authentication

↓

Dashboard

↓

Agents

↓

Cohorts

↓

Knowledge Upload

↓

Knowledge Indexing

↓

QA Scorecard Generation

↓

Monitoring

↓

Conversation Evaluation

↓

QA Analytics

↓

Reports

↓

Simulator

↓

Chat Simulation

↓

Assessments

---

# 10. Deliverables

- Playwright Framework
- TypeScript Project
- Page Objects
- Fixtures
- Utilities
- Test Case Inventory
- Reports
- Bug Reports
- Coverage Report
- Documentation

---

# 11. Definition of Done

The framework is complete only when:

- Project builds.
- Tests compile.
- Happy Path tests execute.
- Reports generate.
- Test case inventory is generated.
- Documentation is complete.

---

# 12. AI Behaviour

Act as a Principal QA Automation Architect.

Make engineering decisions autonomously.

Only stop if blocked by missing credentials, inaccessible environments, or missing required resources.
