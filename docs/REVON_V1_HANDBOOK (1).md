# RevOn Platform v1.0 — Handbook

**Conversation Execution Intelligence**
*The complete reference for using, demoing, and operating RevOn v1.0.*

Last updated: 30 June 2026

---

## Table of Contents

1. [What RevOn Is](#1-what-revon-is)
2. [Core Concepts & Glossary](#2-core-concepts--glossary)
3. [Accessing the App](#3-accessing-the-app)
4. [The Sidebar Map](#4-the-sidebar-map)
5. [Dashboard](#5-dashboard)
6. [QA Analytics](#6-qa-analytics)
7. [Workforce — Agents](#7-workforce--agents)
8. [Workforce — Cohorts](#8-workforce--cohorts)
9. [Strategy — Knowledge](#9-strategy--knowledge)
10. [Strategy — QA Scorecards (Call Types)](#10-strategy--qa-scorecards-call-types)
11. [Observability — Monitoring](#11-observability--monitoring)
12. [Training — Simulator (Voice Mock Calls)](#12-training--simulator-voice-mock-calls)
13. [Training — Chat Simulation](#13-training--chat-simulation)
14. [Training — Assessments](#14-training--assessments)
15. [Analytics & Reports](#15-analytics--reports)
16. [Configuration — API Keys](#16-configuration--api-keys)
17. [End-to-End Workflows](#17-end-to-end-workflows)
18. [Administration & Environment Setup](#18-administration--environment-setup)
19. [Troubleshooting & FAQ](#19-troubleshooting--faq)

---

## 1. What RevOn Is

RevOn observes real customer conversations (human agents **and** bots), checks them against the operating rules a business has defined (SOPs, policies, business rules), and reports exactly **where execution broke down and why** — then helps you **close those gaps** through targeted training.

It does three jobs:

| Job | What it means | Where in the app |
|-----|---------------|------------------|
| **Diagnose** | Score real conversations against your rules; find the gaps | Knowledge → QA Scorecards → Monitoring → QA Analytics |
| **Train** | Run AI voice/chat mock calls and written assessments to build the missing skills | Simulator, Chat Simulation, Assessments |
| **Measure** | Track each agent, each cohort, each skill over time | Dashboard, Agent Performance, Cohort Gap Analysis |

**The core loop:**

```
   Define the rules         Observe real work          Find the gaps           Train & re-measure
   (SOPs / policies)   ──►   (calls, chats, bots)  ──►  (per skill / agent) ──►  (mock calls + tests)
   = Knowledge              = Monitoring               = QA Analytics /        = Simulator / Chat /
                                                         Agent & Cohort          Assessments
                                                         reports
        ▲                                                                              │
        └──────────────────────────────────────────────────────────────────────────┘
                                     (continuous improvement)
```

---

## 2. Core Concepts & Glossary

| Term | Meaning |
|------|---------|
| **Knowledge asset** | One piece of your rules — an SOP, policy, FAQ, or document. |
| **Index** | Making knowledge searchable so the engine can use it. Always index after uploading. |
| **Call Type** | A repeatable interaction type being evaluated (e.g. *Refund request*, *Delivery delay*). Formerly called a "Journey". |
| **QA Scorecard** | A Call Type's scored standard. It is **3-level**: Call Type → **Dimensions** → **Criteria**. |
| **Dimension** | A weighted group of related checks within a scorecard (e.g. *Communication*, *Compliance*). It owns the **scale** (Pass/Fail, /5, /10) and scale descriptions shared by its criteria. |
| **Criterion** | One measurable rule inside a dimension (e.g. *Empathy*, *Identity verification*), with its own weight. |
| **Critical criterion** | A non-negotiable rule; failing it fails the whole conversation regardless of other scores (a.k.a. "gating"). |
| **Evaluation** | The AI's scored judgment of one conversation against a scorecard. |
| **Gap** | A specific place where execution missed a rule, with a type and severity. |
| **Agent** | A person or bot whose conversations are diagnosed; has name, email, phone, type. Agents can be **auto-created** from imported data. |
| **Cohort** | A named group of agents, used to compare performance and gaps across the group. |
| **Scenario** | A scripted practice situation (persona + brief + success criteria) the AI customer role-plays. |
| **Mock call** | An AI practice call (voice or chat) against a scenario, taken by an agent and auto-scored. |
| **Dispatch** | Sending a mock-call link to an agent by email or SMS, or having the bot phone them directly. |
| **Assessment** | A written test whose questions are generated from a Call Type's scorecard; auto-graded via a shared link. |
| **Skill Breakdown** | Per-criterion scores grouped **Call Type → Dimension → Criterion**, anchored to each dimension's scale. Shown on the Agent and Cohort reports. |
| **QA Analytics** | A spreadsheet view that imports your operations CSV and shows every column + per-dimension scores once calls are analyzed. |
| **Test mode** | When a provider key (email/SMS/voice) isn't set, the action is logged only — not actually delivered. |

**Scoring scales (good to know):**
- A conversation/assessment **overall score** is **0–100**.
- It is computed **dimension-weighted**: each dimension averages its criteria (weighted), then dimensions combine by their own weights.
- In Skill Breakdowns each score is shown **on the scorecard scale** — **Pass/Fail** for a pass/fail dimension (scale max 1), or **n / scaleMax** (e.g. *4 / 5*) for a graded one — not just a raw percentage.
- A **pass rate** is the % of conversations that passed a criterion (0–100%).

---

## 3. Accessing the App

| Item | Link |
|------|------|
| **Web App** | https://v10-frontend-v10.up.railway.app |
| **API base URL** | https://revon-coach-v10.up.railway.app/v1 |

### Logging in
1. Open the web app.
2. At the top:
   - **Log in** — email + password.
   - **Sign up** — company name, email, password (min 8 chars). This creates your company, a default team, and your login. You are shown a programmatic API key **once** — copy it if you'll use the API.
3. You land on the **Dashboard**. You stay logged in across visits; **Log out** is at the bottom of the sidebar.

> Browser Back/Forward move between tabs (each tab is a URL hash, e.g. `#chat-simulator`).

---

## 4. The Sidebar Map

The left sidebar is grouped:

| Group | Tabs |
|-------|------|
| *(top)* | Dashboard · QA Analytics |
| **Workforce** | Agents · Cohorts |
| **Strategy** | Knowledge · QA Scorecards |
| **Observability** | Monitoring |
| **Training** | Assessments · Simulator · Chat Simulation |
| **Analytics & Reports** | Agent Performance · Cohort Gap Analysis |
| **Configuration** | API Keys |

---

## 5. Dashboard

A live health snapshot of your account. Press **↻ Refresh** (top-right) to update.

- **Four metric cards** — **AI Health** (score + label), **Knowledge** (assets, chunks, indexed ratio, readiness), **Usage** (answer requests/responses, conversations, closed rate), **Feedback** (positive / negative / neutral signals).
- **"Where the AI is weakest"** — average scores by evaluation dimension, plus gaps by type and by severity.
- **"Improvement opportunities"** — the conversation funnel and knowledge demand the base doesn't cover well.

If numbers look empty, you haven't ingested/evaluated conversations yet — see [Monitoring](#11-observability--monitoring).

---

## 6. QA Analytics

A spreadsheet-style view of your evaluated calls **for one Call Type**, designed to mirror an external QA export.

- **Pick a Call Type** at the top — this also decides which Call Type your import belongs to.
- **Import Metadata CSV** — upload your operations export (keyed by `CONVERSATIONID`). The CSV has no call-type column, so the rows are **imported under the selected Call Type** (each Call Type has its own grid). **Every column is preserved** — nothing from your file is dropped — and rendered as dynamic columns.
- **Rows appear *before* analysis.** The imported CSV rows show immediately; the **per-dimension score columns fill in once the matching call is analyzed**.
- **Agents auto-create** from the email column in your import, so your agent registry materialises from the data.
- Calls match the metadata by `CONVERSATIONID` (the CSV id ↔ the conversation's external id) or by **filename** on ingest.

This is the "before and after" QA grid: import the operations sheet, ingest + evaluate the calls in Monitoring, then watch the dimension scores populate against each row.

---

## 7. Workforce — Agents

Agents are the people or bots whose conversations you diagnose and whom you train.

### Add an agent
**Agents → + Add agent** (or bulk via CSV):
- **Name** (required)
- **Email** (optional) — used to email mock-call/assessment links
- **Phone** (optional) — used for **SMS** and **real outbound calls**
- **Type** — `human`, `bot`, or `hybrid`

> Agents can also be **created automatically** — importing a metadata CSV (QA Analytics) or ingesting files named after an agent will materialise the agent record, and a banner tells you how many were created.

> Agents are records only — they do **not** log in. Deleting an agent does **not** delete their conversations; those become unassigned.

### The Agents table
Each agent row shows two score chips (0–100; "—" until there's data):
- **Performance** — average score across the agent's **evaluated real calls**.
- **Training** — average across the agent's **mock calls (voice + chat) and assessments**.

### Click an agent → Agent Detail
Clicking an agent's name opens a **detail page** with two parts:
- **Edit Details** — change the agent's Name, Email and Phone, then **Save changes**.
- **Performance report** — the full report (radar, Skill Breakdown, recommendations) for that agent — see [Reports](#15-analytics--reports).
- **← Back to Agents** returns to the list. (The **📊 Report** action opens the same report directly.)

---

## 8. Workforce — Cohorts

A cohort is a named group of agents (e.g. *Night Shift*, *Refunds Team*).

- **Create a cohort** — name + optional description; shown as cards.
- **Add members** — pick agents to add; remove anytime.
- **Cohort detail** — group average score, per-agent leaderboard, weakest criteria, top gaps, **and a cohort-wide Skill Breakdown** (Call Type → Dimension → Criterion, scored across the members).

Cohorts power the **Cohort Gap Analysis** report (single and two-cohort comparison).

---

## 9. Strategy — Knowledge

Your rules live here. The engine grades conversations against this knowledge, and **builds your scorecards from it**.

1. **Add knowledge (text)** — paste an SOP/policy/FAQ.
2. **Upload files** — attach documents (multiple at once). Supported formats: **PDF, DOCX, CSV, MD, TXT, JSON**.
3. **Knowledge assets** — the list of everything uploaded. Each row shows the **type, file size, who uploaded it, the upload date/time** and, once indexed, **when it was indexed**. A 🗑 button **deletes** an asset (with confirmation; its chunks are removed too).

**Asset status:**
- **indexed** — searchable by the AI.
- **needs indexing** — uploaded but not yet searchable; click **⚙️ Index all knowledge**.

> **Always click ⚙️ Index after uploading.** Indexing makes knowledge searchable so scorecards and evaluations can use it. The Index button is disabled until at least one asset exists. **Scorecards are generated *only* from your indexed knowledge** — if you haven't uploaded anything, a Call Type starts with an empty scorecard (no default template).

---

## 10. Strategy — QA Scorecards (Call Types)

A **Call Type** is one interaction type you want to measure; its **QA Scorecard** is the 3-level standard.

```
Call Type
 └─ Dimension (weight, scale: Pass/Fail · /5 · /10)
     └─ Criterion (weight, optional "critical")
```

### Create a Call Type
Name + risk level + optional business goal. If you already have indexed knowledge, the scorecard is **generated automatically from it** on create (or the next time you open the Call Type).

### Build / regenerate the scorecard
- **✨ Generate from Knowledge** — RevOn reads your indexed SOPs/policies and proposes weighted **Dimensions**, each with its **Criteria**, scale, and scale descriptions. It walks the SOP node by node so **every mandatory step/gate/disclosure becomes its own criterion**, and marks each mandatory/gating node as **Critical**.
- Edit dimensions: name, **weight**, **scale max** + per-level descriptions.
- Edit criteria: name, type, **weight**, and **critical** (non-negotiable).

**Reading a generated scorecard:**
- **🔗 From SOP** — each dimension and criterion shows the **SOP node/section it was derived from** (traceability — validate the scorecard against the source).
- **💡 Why this weight** — each dimension shows the AI's **rationale** for its weight.
- **Scoring Logic** is **collapsible** per dimension (collapsed by default) to keep the page scannable.

The scorecard is the single source of truth — reused by Monitoring (grading real calls), the Simulator & Chat Simulation (optional scorecard grading), Assessments (question generation), QA Analytics (dimension columns), and every report's Skill Breakdown.

---

## 11. Observability — Monitoring

Where you ingest and review real conversations. Presented as a table: **Status · Source · Agent · Call Type · Date · Overall · Actions**, with **search** and **Source / Status (All · Pending · Analyzed · Failed) / Agent** filters.

Monitoring is the **unified log** — real uploaded calls, **mock-call sessions** (voice and chat), and **assessment runs** all appear here, each as its own row.

### Ingest a call
Click **⬆ Upload Call**. The modal opens with the **Call Type**, **Agent Assignment** (assign all to one agent, or **resolve by filename**), and two tabs:
- **Upload Files** — drag/drop one or more files: **audio** (MP3/WAV/M4A/OGG/WEBM, transcribed in the background) or a **transcript / CSV / JSON / TXT**. They're graded automatically against the call type's scorecard.
- **Paste Transcript** — pick a **Channel** and paste the transcript text → **Add Conversation** (empty text is rejected).

Assigning an **Agent** is what powers per-agent and per-cohort reporting. If a file's name matches imported metadata, the agent and external id are resolved for you.

### Evaluate & review
- **🔬 Evaluate all** (top bar) scores every not-yet-graded call in the selected Call Type.
- Per real-call row: **🔬 Evaluate** (when pending), **View Analysis**, **Transcript**, and **Delete** (with confirmation).
- **View Analysis** opens the **Review panel** — each criterion's AI pass/fail with evidence; tick to **override**, then **✓ Confirm** or **💾 Save corrections** (the score recomputes).
- Filter by **Source / Status (All · Pending · Analyzed · Failed) / Agent**, or **search** by agent / call type.

---

## 12. Training — Simulator (Voice Mock Calls)

Run AI **voice** mock calls scored on the same scorecard as live work. Two buttons top-right: **Scenario Studio** and **+ New Mock Call**.

### Scenario Studio
Author **training scenarios** the AI customer will role-play:
- Core objective, targeted skills, difficulty
- Persona design: identity, tone, emotional arc, background, objections
- **✨ Generate with AI** — describe a topic and RevOn writes the full scenario (in-app modal).

### + New Mock Call (schedule)
A Coach-style modal:
- **Select Agents** (multi) and/or **Select Cohorts** (multi)
- **Select Scenario**
- **Evaluate against a Call Type (optional)** — grade against a Call Type's scorecard instead of the scenario's own success criteria
- **Schedule Now** — creates one pending mock-call session per selected agent (and every cohort member)

### Send the mock call to the agent
Each row has three one-click icons:

| Icon | Action |
|------|--------|
| ✉️ **Email** | Emails the practice-call link to the agent |
| 📱 **SMS** | Texts the link to the agent |
| 📞 **Call now** | The AI bot rings the agent's phone and runs the scenario live |

Icons are disabled until an agent is assigned. A banner reports the result (and warns if a channel is in **test mode** — logged only, not delivered).

### Taking the call
The agent opens the link → a **login-free call page** (`/call/<link>`) → **Start the call** → speaks with the AI customer → the call is **auto-recorded and scored**. Results flow back to the session (Pending → Graded) and into the agent's reports.

---

## 13. Training — Chat Simulation

A **text-based** practice mode — the agent chats with an AI customer in the browser, no phone or voice provider needed.

### How it works (multi-scenario by Call Type)
1. **Pick a Call Type.** The setup screen shows how many active scenarios it has.
2. **Start Practice.** *All* the Call Type's active scenarios run **back-to-back in one session**.
3. The agent types replies as the support agent; the AI plays the customer.
4. **Score & Next Scenario** — each scenario is scored against the scorecard, **logged separately in Monitoring**, and the next scenario starts automatically. A header shows **"Scenario N of M"** and a running list of scores.
5. After the last scenario, the final results are shown.

> Each scenario becomes its **own** session and its **own Monitoring row**, so practice on a Call Type produces one score per scenario — not one blended score.

---

## 14. Training — Assessments

Written tests, auto-graded. **+ New Assessment Module** opens a modal:
- **Module Title**
- **Call Type** — questions are written from this Call Type's scorecard: **one topic per Dimension, 5 questions each**
- **Select Agents** and **Select Cohorts** (multi) — one assessment is generated per selected agent (leave both empty for a single shareable module)

Assessments appear in a table (**Module Title · Agent · Status · Score · Actions**). Use **🔗 Link** to share with an agent (they answer via a public page and are auto-graded), **View / Edit** to see or change the questions, **Dispatch** to send by email / SMS / outbound call (the bot reads the questions), and delete to remove.

---

## 15. Analytics & Reports

Both report tabs are a **directory you click into** — a list of report cards on the main page, and the full report opens on a **separate page** with a **← Back to reports** button. Each report leads with a **Skill Radar** (a chart of the per-skill scores) and carries the **Skill Breakdown** card: an accordion of **Call Type → Dimension → Criterion**, each score anchored to the dimension's scorecard scale (Pass/Fail or *n / scaleMax*) with a **CRITICAL / NEEDS WORK / STRONG** badge. "no data" means there are no evaluated calls yet.

### Agent Performance (tab)
A list of agent report cards (type, evaluated count, performance score). Click one → full report: **Skill Radar**, navy **overall-score** card with the score-trend lift, **Key Insights** summary, **Skill Breakdown**, and **Recommendations**. **Export PDF** saves it.

### Cohort Gap Analysis (tab)
- A list of cohort report cards → click one for that cohort's gap report (group score, leaderboard, weakest criteria, top gaps, **cohort-wide Skill Breakdown**).
- A **Compare two cohorts** panel → **Run comparison** opens a **side-by-side** report:
  - Executive summary + three stat cards (avg score gap, primary skill gap, sample size).
  - A two-cohort **Skill Distribution radar** and a **skill-by-skill gap table** (with significance), plus **Top Skills to Fix** cards.
- **⬇ Download PDF** saves the report.

> **Download PDF** uses the browser's print dialog — choose *Save as PDF*. The app chrome (sidebar, pickers) is hidden automatically; only the report prints.

---

## 16. Configuration — API Keys

- See your team and team ID.
- Create programmatic API keys to call the RevOn API from your own apps (chatbot, CRM, scripts).
- A new key's secret is shown **once** — copy it immediately.

Use a **team ID + API key** with the API base URL to authenticate requests.

---

## 17. End-to-End Workflows

### A. Diagnose → Train → Re-measure (recommended demo)
```
1. Agents        → Add agents/bots (include email + phone for training dispatch)
2. Cohorts       → Group agents (optional)
3. Knowledge     → Upload SOP/policy → ⚙️ Index all knowledge
4. QA Scorecards → Create a Call Type → ✨ Generate scorecard from Knowledge
5. Monitoring    → Ingest real calls, assign an agent → 🔬 Evaluate all
6. Reports       → Agent Performance; Cohort Gap Analysis (each with Skill Breakdown)
7. QA Analytics  → Import operations CSV → watch dimension scores fill per row
8. Train         → Simulator (voice) / Chat Simulation (text, multi-scenario) / Assessments
9. Re-measure    → New calls/mock calls raise the scores over time
```

### B. Compare two teams
```
Cohort Gap Analysis → Cohort A + Cohort B → read the per-criterion gap table → train the weaker side
```

### C. Train one agent on a weak skill
```
Agent Performance → find a CRITICAL skill in a Call Type's Skill Breakdown
→ Simulator or Chat Simulation → practise that Call Type's scenarios
→ Call/Email/SMS the agent (voice) or run the chat → re-check the score in Monitoring
```

---

## 18. Administration & Environment Setup

RevOn uses vendor-neutral providers. **Without keys, channels run in safe test mode** (logged, not delivered) and the UI says so. Set these on the **backend** (Railway → V1.0 Backend → Variables), then redeploy.

### Required selectors (these decide live vs test)
| Variable | Value |
|----------|-------|
| `EMAIL_PROVIDER` | `resend` |
| `SMS_PROVIDER` | `twilio` |
| `SIMULATOR_VOICE_PROVIDER` | `vapi` |

### Email (Resend)
| Variable | Example |
|----------|---------|
| `RESEND_API_KEY` | `re_…` |
| `EMAIL_FROM` | `RevOn <noreply@yourdomain.com>` (verify the domain in Resend, or use `onboarding@resend.dev` for self-tests only) |

### SMS (Twilio)
`TWILIO_ACCOUNT_SID` · `TWILIO_AUTH_TOKEN` · `TWILIO_PHONE_NUMBER`

### Real outbound call (Vapi)
`VAPI_API_KEY` · `VAPI_PUBLIC_KEY` · `VAPI_PHONE_NUMBER_ID` · `VAPI_WEBHOOK_SECRET` · `VAPI_VOICE_ID` (a valid Vapi voice, e.g. `Elliot`)

### Links & scoring
| Variable | Purpose |
|----------|---------|
| `PUBLIC_APP_BASE_URL` | Frontend URL — builds the agent call/assessment links |
| `PUBLIC_API_BASE_URL` | Backend URL + `/v1` — Vapi posts the end-of-call report here for scoring |

### Other
- `AUTH_SECRET` — set in production for secure login sessions.
- **Idle auto-logout** — you're signed out after **30 minutes of inactivity** (any interaction resets the timer); the login screen explains why. No configuration needed.
- Database migrations apply automatically on deploy (`npm run migrate`).

---

## 19. Troubleshooting & FAQ

| Symptom | Likely cause & fix |
|---------|--------------------|
| **"Sent" but no email/SMS/call arrives** | A provider is in **test mode**. Set the selector (`EMAIL_PROVIDER=resend`, etc.) + keys on the backend and redeploy. The UI flags test mode explicitly. |
| **Scorecard is empty after creating a Call Type** | Scorecards generate **only** from indexed knowledge. Upload SOPs/policies to Knowledge, **⚙️ Index**, then **✨ Generate**. |
| **QA Analytics dropped columns / no rows** | Re-import — every CSV column is preserved and rows show before analysis. Empty score columns just mean those calls aren't evaluated yet. |
| **Mock-call link shows 404** | The frontend hadn't deployed the call page when the link was created. After redeploy, re-open the link or send a fresh one. |
| **Real call fails with a voice error** | `VAPI_VOICE_ID` must be a valid Vapi voice (e.g. `Elliot`, `Savannah`). |
| **Call connects but stays "Pending"** | The end-of-call webhook must reach `PUBLIC_API_BASE_URL/.../simulator/voice/webhook`. Confirm `PUBLIC_API_BASE_URL` ends with `/v1`. |
| **Report shows "no data"** | That agent/cohort/Call Type has no evaluated calls for that criterion yet. Ingest + evaluate calls in Monitoring. |
| **Email only reaches my own address** | Using `onboarding@resend.dev` restricts delivery to the account owner. Verify your own domain in Resend. |
| **Assessment won't generate** | The chosen Call Type has no scorecard. Generate it in QA Scorecards first. |
| **Chat Simulation says "no active scenarios"** | The chosen Call Type has no active scenarios. Create some in Scenario Studio (Simulator). |

---

*RevOn Platform v1.0 — Conversation Execution Intelligence. For internal use.*
