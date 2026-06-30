# RevOn Platform v1.0 — User Guide

**Conversation Execution Intelligence — Gap Analysis System**

This guide explains everything the RevOn v1.0 app can do, screen by screen. Nothing is left out: every tab, button, and option is documented here.

---

## 1. What RevOn v1.0 Is

RevOn observes real customer conversations (human agents **and** bots), checks them against the operating rules a business has defined (SOPs, policies, business rules), and reports exactly **where execution broke down and why**.

The output is a **Gap Analysis**: a clear picture of which rules were followed, which were missed, who/what caused each gap, and what to do about it (coach the agent, fix the bot, or change the process).

**The simple flow:**

```
   Upload your rules            Upload real conversations         Get the diagnosis
   (SOPs / policies)     ──►    (calls, chats, bot logs)   ──►    (gaps + fixes)
   = Knowledge                  = Monitoring                      = QA Analytics + reports
```

---

## 1b. What's New (updated 30 Jun 2026)

**🆕 Latest (30 Jun 2026)**
- **Reports are a clickable directory** — Agent Performance & Cohort Gap Analysis list report cards; clicking opens the full report (with a **Skill Radar** chart) on a separate page with a **Back** button.
- **Agent Detail** — click an agent's name to **edit** their Name/Email/Phone and see their report.
- **Scorecard traceability** — generated dimensions/criteria show **🔗 From SOP** (source node) and **💡 Why this weight** (AI rationale); generation now covers **every mandatory SOP node** and marks gating nodes **Critical**; Scoring Logic is collapsible.
- **Knowledge** — **JSON** uploads supported; each asset shows **size / uploader / upload + index time**, has a **🗑 delete** button, and clearer **indexed / needs-indexing** status.
- **Security** — you're **auto-logged-out after 30 minutes of inactivity**.


**🧩 QA Scorecards replace Journeys/Rubrics (3-level model)**
- A **Journey** is now a **Call Type**, and its rubric is a **QA Scorecard** with **three levels**: Call Type → **Dimensions** → **Criteria**.
- A **Dimension** is a weighted group of checks that owns the **scale** (Pass/Fail, /5, /10) and the level descriptions shared by its criteria. A **Criterion** is one rule inside a dimension, with its own weight and an optional **critical** flag.
- Overall scores are **dimension-weighted**: each dimension averages its criteria, then dimensions combine by their weights.
- **Scorecards are generated only from your indexed Knowledge** — there is no default template. A Call Type with no knowledge starts empty.

**📈 QA Analytics (new tab)**
- Import your operations **CSV** (keyed by `CONVERSATIONID`); **every column is preserved** and shown as a grid **before** analysis.
- Per-**dimension** score columns fill in as the matching calls are evaluated.
- **Agents auto-create** from the email column; calls match metadata by id or by filename.

**💬 Chat Simulation (new tab) — multi-scenario by Call Type**
- A **text** practice mode (no phone/voice needed). Pick a **Call Type** and **all** its active scenarios run **back-to-back in one session**.
- Each scenario is scored against the scorecard and **logged separately in Monitoring**; a header shows "Scenario N of M" with running scores.

**🎯 Simulator (AI voice mock calls)**
- Schedule a mock call (**+ New Mock Call**): pick **agents**/**cohorts**, a **scenario**, optionally a **Call Type to grade against**. Send it per row by **✉️ Email / 📱 SMS / 📞 Call now**. Agents take a **login-free** voice call that is auto-recorded and scored.
- **Scenario Studio** (Create scenario + **✨ Generate with AI**) is built in.

**📊 Skill Breakdown on every report**
- The **Skill Breakdown** (Call Type → Dimension → Criterion, anchored to the scorecard scale) appears on **both the Agent report and the Cohort report**.

**📞 Monitoring (formerly Conversations)** — a unified log of real calls, mock-call sessions (voice + chat), and assessment runs.

**🔧 Behind the scenes** — Email (Resend), SMS (Twilio), voice (Vapi) run behind vendor-neutral providers; without keys they run in safe **test mode**, which the UI flags.

---

## 2. Accessing the App

| Item | Link |
|------|------|
| **Web App** | https://v10-frontend-v10.up.railway.app |
| **API base URL** | https://revon-coach-v10.up.railway.app/v1 |

### Logging in
1. Open the web app.
2. Two options at the top:
   - **🔓 Log in** — enter your email + password.
   - **🆕 Sign up** — enter a company name, email, and password (min 8 characters). This creates your company, a default team, and your login automatically. After sign-up you are shown a **programmatic API key once** — copy it if you plan to use the API.
3. Once logged in, you land on the **Dashboard**. You stay logged in across visits; **Log out** is at the bottom of the left sidebar.

> The left sidebar is the main navigation, grouped into sections:
> - *(top)* — **Dashboard**, **QA Analytics**
> - **Workforce** — Agents, Cohorts
> - **Strategy** — Knowledge, **QA Scorecards**
> - **Observability** — Monitoring
> - **Training** — Assessments, **Simulator**, **Chat Simulation**
> - **Analytics & Reports** — **Agent Performance**, **Cohort Gap Analysis**
> - **Configuration** — API Keys
>
> The browser Back/Forward buttons also move between these tabs.

---

## 3. Dashboard

The Dashboard is a live health snapshot of your whole account. Press **↻ Refresh** (top-right) to update it.

### Top row — four metric cards
| Card | What it shows |
|------|---------------|
| **AI Health** | Overall health score + label (healthy / attention / unknown), with the evaluation score, feedback signal, and negative-feedback rate it is based on. |
| **Knowledge** | How many knowledge assets and text chunks you have, how many are indexed (searchable), embedded chunks, and a readiness status. |
| **Usage** | Number of answer requests + responses, conversations, open/closed counts, and closed rate. |
| **Feedback** | Total feedback signals with positive / negative / neutral counts. |

### "Where the AI is weakest"
- **Evaluation dimensions** — average scores across the evaluation dimensions.
- **Gaps by type** — which kinds of gaps occur most (human, process, knowledge, compliance, etc.).
- **Gaps by severity** — critical / high / medium / low breakdown.

### "Improvement opportunities"
- **Funnel** — where conversations drop off.
- **Knowledge demand** — what customers ask about that your knowledge base does not cover well.

> When the account is new, these panels read "None yet." They fill in automatically as you add knowledge and evaluate conversations.

---

## 4. QA Analytics

A spreadsheet-style view of evaluated calls **for one Call Type**, built to mirror an external QA export.

1. **Pick a Call Type** at the top — your import is tagged to it (each Call Type has its own grid). The Import button stays disabled until a Call Type is chosen.
2. **Import Metadata CSV** — upload your operations export, keyed by `CONVERSATIONID`. The CSV has no call-type column, so its rows are **imported under the selected Call Type**. **Every column in the file is preserved** (nothing is dropped) and rendered as dynamic columns.
3. **Rows appear immediately — before analysis.** The imported metadata shows first; the **per-dimension score columns fill in once the matching call is analyzed** in Monitoring.
4. **Agents auto-create** from the email column, so your registry materialises from the data — a banner reports how many were created.
5. Calls match the import by `CONVERSATIONID` (CSV id ↔ conversation external id) or by **filename** at ingest time.

Use this as the "before & after" QA grid: import the sheet → ingest + evaluate calls → watch dimension scores populate per row.

---

## 5. Knowledge

This is where you teach RevOn your **rules** — the SOPs, policies, FAQs, and business rules the engine evaluates conversations against **and builds your scorecards from**. The screen has three columns.

### Column 1 — Add knowledge (text)
1. Paste the **content** (an SOP, policy, FAQ, business rule, etc.). Type/title are optional — just paste and upload.
2. Click **Upload text**.

### Column 2 — Upload files
- Click **Choose Files** to upload **PDF, DOCX, CSV, MD, TXT, or JSON** (multiple at once). Each file becomes one knowledge asset (text extracted automatically).
- **⚙️ Index all knowledge** — **important:** after uploading anything, click this. Indexing makes the knowledge searchable so the engine can use it. Until indexed, knowledge is stored but not usable — and **scorecards can't be generated**. (The button is disabled until you have at least one asset.)

### Column 3 — Knowledge assets
- A live list of everything you've uploaded. Each row shows the **type, file size, who uploaded it, the upload date/time**, and (once indexed) **when it was indexed**, plus a status pill:
  - **indexed** — searchable by the AI.
  - **needs indexing** — uploaded but not yet searchable (click **⚙️ Index all knowledge**).
- A **🗑 delete** button on each row removes an obsolete or wrong asset (asks to confirm first).

> **Rule of thumb:** Upload → Index → it's ready. If answers or scorecards come back empty, the knowledge usually just needs indexing.

---

## 6. QA Scorecards (Call Types)

A **Call Type** is a repeatable interaction type you want to evaluate — e.g. "Refund request" or "Delivery delay." Its **QA Scorecard** is the 3-level standard the engine grades against.

```
Call Type
 └─ Dimension  (weight · scale: Pass/Fail · /5 · /10 · level descriptions)
     └─ Criterion  (weight · optional "critical")
```

### Create a Call Type
1. **Name** — e.g. "Refund request."
2. **Risk level** — low / medium / high.
3. Optional **business goal**.
4. Click **Create Call Type**. If you already have indexed knowledge, the scorecard is **generated from it automatically** (on create, or the next time you open the Call Type). With no knowledge it starts empty.

### Call Types list
- Every Call Type you've created, with its risk level. Click one to open its scorecard.

### The scorecard
When a Call Type is open, its scorecard is shown grouped by **Dimension**. Each dimension shows its **weight**, its **scale** (Pass/Fail · /5 · /10) and level descriptions; each **criterion** under it shows:
- **Name** — the rule (e.g. "Verify identity using Order ID and registered mobile number").
- **Type** — `process`, `compliance`, `knowledge`, or `communication`.
- **Weight** — its share within the dimension.
- **critical** (red tag) — a non-negotiable rule. If a critical criterion fails (e.g. "Never promise 'today' for bank refunds"), the whole conversation is treated as a failure regardless of other scores.

### ✨ Generate from Knowledge
- Click **✨ Generate** and RevOn reads your **indexed SOPs/policies** and builds the scorecard — proposing weighted **Dimensions**, their **Criteria**, scales, and level descriptions. (Requires knowledge uploaded **and indexed** first.)
- It walks the SOP **node by node** so **every mandatory step / gate / disclosure becomes its own criterion**, and marks each mandatory/gating node as **Critical**.

### Reading a generated scorecard
- **🔗 From SOP** — each dimension and criterion shows the **SOP node/section it came from**, so you can validate the scorecard against the source document.
- **💡 Why this weight** — each dimension shows the AI's **rationale** for its weight.
- **Scoring Logic** is **collapsible** per dimension (collapsed by default) to keep the page easy to scan.

The scorecard is the single source of truth — reused by Monitoring (grading), Simulator & Chat Simulation (optional grading), Assessments (question generation), QA Analytics (dimension columns), and every report's Skill Breakdown.

---

## 7. Monitoring

This is where you feed in **real conversations** and evaluate them, and the **unified log** where real calls, **mock-call sessions** (voice + chat), and **assessment runs** all appear. At the top, pick the **Call Type** these conversations belong to.

The list is a table — **Status · Source · Agent · Call Type · Date · Overall · Actions** — with a **search** box and **Source / Status (All · Pending · Analyzed · Failed) / Agent** filters.

### Upload Call (the ingest modal)
Click **⬆ Upload Call** (top-right). The modal has a **Call Type**, an **Agent Assignment** choice (assign all to one agent, or **resolve the agent by filename**), and two tabs:

**Tab 1 — Upload Files**
- Drag/drop one or more files: **audio** (MP3 / WAV / M4A / OGG / WEBM — transcribed automatically in the background), or a **transcript / CSV / JSON / TXT**. CSV can carry many conversations (transcript column; optional `channel`, `agent_type`, `outcome`, `external_id`, `csat`, `aht_seconds`, `escalated`). They're graded automatically against the call type's scorecard. If a filename matches imported metadata (QA Analytics), the **agent and external id resolve automatically**.

**Tab 2 — Paste Transcript**
- Pick a **Channel** (voice / chat / whatsapp / email / social / other), paste the **transcript**, and click **Add Conversation** (empty text is rejected):
  ```
  Customer: I still haven't received my refund
  Agent: Sorry about that — can I verify your Order ID and mobile number?
  ```

### Per-row actions
| Action | What it does |
|--------|--------------|
| **View Analysis** | Opens the evaluation — see *Reviewing an evaluation* below. |
| **🔬 Evaluate** | (Pending real calls) scores it against the scorecard. |
| **Transcript** | Opens the full transcript (speaker by speaker). |
| **Delete** | Removes the conversation and its evaluation (confirms first). |

- **🔬 Evaluate all** (top bar) — evaluates every not-yet-evaluated call for the selected Call Type in one go.

### Reviewing an evaluation
The Review panel shows the **overall score (/100)** and whether a critical rule failed; each criterion with the **AI's verdict** (pass/fail), the evidence quote, and a checkbox to override; and any **Gaps** (type + severity). Use **✓ Confirm** to accept, or **💾 Save corrections** to override and recompute. Human corrections teach the system over time.

---

## 8. Simulator (AI Voice Mock Calls)

Run AI **voice** mock calls scored on the same scorecard as live work. Two buttons top-right: **Scenario Studio** and **+ New Mock Call**.

### Scenario Studio
Author **scenarios** the AI customer role-plays — objective, targeted skills, difficulty, and persona (identity, tone, emotional arc, background, objections). **✨ Generate with AI** writes a full scenario from a topic (in-app modal).

### + New Mock Call
- **Select Agents** (multi) and/or **Select Cohorts** (multi)
- **Select Scenario**
- **Evaluate against a Call Type (optional)** — grade against that Call Type's scorecard instead of the scenario's own success criteria
- **Schedule Now** — one pending session per agent (and every cohort member)

### Dispatch (per row)
| Icon | Action |
|------|--------|
| ✉️ **Email** | Emails the practice-call link |
| 📱 **SMS** | Texts the link |
| 📞 **Call now** | The AI bot rings the agent's phone and runs the scenario live |

Icons are disabled until an agent is assigned. A banner reports the result and flags **test mode** (logged, not delivered). The agent opens the **login-free call page** (`/call/<link>`), takes the call, and it is auto-recorded and scored back into Monitoring + reports.

---

## 9. Chat Simulation (Text Practice)

A **text-based** practice mode — the agent chats with an AI customer in the browser, no phone or voice provider needed.

1. **Pick a Call Type.** The setup screen shows how many active scenarios it has.
2. **Start Practice.** *All* the Call Type's active scenarios run **back-to-back in one session**.
3. The agent types replies as the support agent; the AI plays the customer.
4. **Score & Next Scenario** — each scenario is scored against the scorecard, **logged separately in Monitoring**, and the next starts automatically. A header shows **"Scenario N of M"** plus a running list of scores.
5. After the last scenario, the final results are shown.

> Each scenario becomes its **own** session and its **own Monitoring row** — so a Call Type's practice yields one score per scenario, not a single blended score.

---

## 10. Assessments

Written tests, auto-graded. **+ New Assessment Module** opens a modal:
- **Module Title**
- **Call Type** — questions are written from this Call Type's scorecard: **one topic per Dimension, 5 questions each**
- **Select Agents** and **Select Cohorts** (multi) — one assessment per selected agent (leave both empty to create a single shareable module)

Assessments appear in a table (**Module Title · Agent · Status · Score · Actions**): **🔗 Link** to share (public page, auto-graded), **View / Edit** the questions, **Dispatch** by email / SMS / outbound call (the bot reads the questions), and delete.

---

## 11. Analytics & Reports

Both tabs are a **directory you click into**: the main page lists report cards, and the full report opens on a **separate page** with a **← Back to reports** button.

Each report leads with a **Skill Radar** (a chart of per-skill scores) and carries the **Skill Breakdown** card:
- An accordion of **Call Type → Dimension → Criterion**.
- Each score is shown **on the scorecard scale** (Pass/Fail or *n / scaleMax*) with a **CRITICAL / NEEDS WORK / STRONG** badge and a bar.
- "no data" means there are no evaluated calls for that criterion yet.

- **Agent Performance** — a list of agent cards → click one for that agent's report (radar, overall-score card with score-trend lift, Key Insights, Skill Breakdown, Recommendations). **Export PDF** saves it.
- **Cohort Gap Analysis** — a list of cohort cards → click one for that cohort's report; plus a **Compare two cohorts** panel (→ **Run comparison**) that opens a side-by-side report with a two-cohort radar, a skill-by-skill gap table, and **Top Skills to Fix** cards.

---

## 12. Agents

An **Agent** is a person (or bot) whose conversations you diagnose. Registering agents and linking conversations is what turns RevOn from "score this call" into "how is *this person/bot* performing over time."

### Add an agent
1. **Name** — e.g. "Ramesh Kumar".
2. **Email (optional)** — for emailing mock-call/assessment links.
3. **Phone (optional)** — for SMS and real outbound calls.
4. **Type** — **human**, **bot**, or **hybrid**.
5. Click **Add agent** (or bulk via CSV).

> Agents can also be **created automatically** — importing a metadata CSV (QA Analytics) or ingesting files named after an agent materialises the record. Agents are records only — they do **not** log in. Deleting an agent does **not** delete their conversations; those become unassigned.

### Score columns
The Agents table shows two score chips per agent (0–100; "—" until there's data):
- **Performance** — average across the agent's **evaluated real calls**.
- **Training** — average across the agent's **mock calls (voice + chat) and assessments**.

### Click an agent's name → Agent Detail
Clicking an agent's **name** opens a detail page with:
- **Edit Details** — change the agent's **Name, Email and Phone**, then **Save changes**.
- the agent's **performance report** below (same as the **📊 Report** action).
- a **← Back to Agents** button.

### 📊 Individual Agent Performance Report
Click **📊 Report** (or the agent's name) to open a charted report:

| Section | What it shows |
|---------|---------------|
| **Skill Radar** | A radar chart of the agent's per-criterion scores. |
| **Overall score** | Average score (/100) with the **score-trend lift** (first → latest). |
| **Key Insights** | A short summary (strongest/weakest skill, gating failures). |
| **Skill Breakdown** | Every Call Type; expand one to see per-criterion scores grouped by **Dimension**, on the scorecard scale. |
| **Recommendations** | Suggested focus areas derived from the agent's top gaps. |

Printable via **Export PDF**.

---

## 13. Cohorts

A **Cohort** is a group of agents (e.g. "Night shift", "New hires") for comparing performance and gaps across the group.

### Create and manage
1. **Create a cohort** — name + optional description.
2. The list shows each cohort's **member count** and **average score**.
3. Open a cohort to **Add an agent** (dropdown) or **remove** a member (✕).

### 📊 Cohort Gap Analysis
Opening a cohort shows a group-level report:

| Section | What it shows |
|---------|---------------|
| **Cohort score** | Group average, member count, evaluated count, gating failures. |
| **Member leaderboard** | Every member's average score, best first. |
| **Weakest criteria (cohort-wide)** | The criteria the group struggles with most. |
| **Skill Breakdown** | Call Type → Dimension → Criterion, scored **across the cohort's members**, on the scorecard scale. |
| **Top gaps / Gaps by severity** | The group's most frequent gaps and severity mix. |

The **Cohort Gap Analysis** tab also supports a **two-cohort A vs B comparison**: overall score cards with the leader highlighted, and a **per-criterion gap table** ranked by biggest difference, flagging the weaker side. Printable via **⬇ Download PDF**.

---

## 14. API Keys

For connecting RevOn to your own apps (a website, CRM, or scripts).

- **This team** — shows your Team name and **Team ID** (needed for API calls).
- **Create a key** — name it and click **Create API key**. The key is **shown only once** — copy it immediately.
- A list of existing keys (name + prefix + active/revoked status) is shown below.

---

## 15. Recommended End-to-End Demo

```
1. Agents        → Add agents (and bots) — include email + phone for training dispatch
2. Cohorts       → Create a cohort and add agents (optional)
3. Knowledge     → Upload your SOP/policy → ⚙️ Index all knowledge
4. QA Scorecards → Create a Call Type → ✨ Generate scorecard from Knowledge
5. Monitoring    → Add real calls (paste / CSV / audio), assign an agent → 🔬 Evaluate all
6. QA Analytics  → Import operations CSV → watch dimension scores fill per row
7. Reports       → Agent Performance; Cohort Gap Analysis (each with Skill Breakdown)
8. Train         → Simulator (voice) / Chat Simulation (text, multi-scenario) / Assessments
9. Re-measure    → New calls/mock calls raise the scores over time
```

---

## 16. Glossary

| Term | Meaning |
|------|---------|
| **Knowledge asset** | One piece of your rules — an SOP, policy, FAQ, or document. |
| **Index** | Making knowledge searchable so the engine can use it. Always index after uploading. |
| **Call Type** | A repeatable interaction type being evaluated (e.g. Refund request). Formerly "Journey". |
| **QA Scorecard** | A Call Type's scored standard — **3-level**: Call Type → Dimensions → Criteria. |
| **Dimension** | A weighted group of criteria that owns the scale (Pass/Fail, /5, /10) and level descriptions. |
| **Criterion** | One measurable rule inside a dimension, with its own weight. |
| **Critical criterion** | A non-negotiable rule; failing it fails the whole conversation (a.k.a. gating). |
| **Evaluation** | The AI's scored judgment of one conversation against the scorecard. |
| **Gap** | A specific place where execution missed a rule, with a type and severity. |
| **Automation readiness** | How safe a Call Type is to hand to a bot. |
| **Agent** | A person or bot whose conversations are diagnosed; can be auto-created from imported data. |
| **Cohort** | A named group of agents, used to compare performance and gaps across the group. |
| **Scenario** | A scripted practice situation (persona + brief + success criteria) the AI customer role-plays. |
| **Mock call** | An AI practice call (voice or chat) against a scenario, auto-scored. |
| **Dispatch** | Sending a mock-call link by email/SMS, or having the bot phone the agent directly. |
| **Assessment** | A written test whose 5 questions come from a Call Type's scorecard; auto-graded via a shared link. |
| **Skill Breakdown** | Per-criterion scores grouped Call Type → Dimension → Criterion; on the Agent and Cohort reports. |
| **QA Analytics** | A spreadsheet view importing your operations CSV with per-dimension scores per call. |
| **Test mode** | When a provider key (email/SMS/voice) isn't set, the action is logged only — not delivered. The UI flags this. |
| **Leaderboard** | The members of a cohort ranked by their average score. |
| **Team ID + API key** | The credentials used to call RevOn from external apps. |

---

*RevOn Platform v1.0 — Conversation Execution Intelligence. For questions, contact the RevOn team.*
