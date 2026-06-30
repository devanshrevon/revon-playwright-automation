# NIFTEL Outbound Debt Consolidation SOP

**Version:** 1.3.0
**Status:** Published

## Call Script

> Hello, my name is [Agent Name] and I'm calling from NIFTEL Debt Consultation. This call is recorded for quality and compliance. The reason for my call is to see whether consolidating your existing debts into a single, more manageable arrangement could help you. Is now a good time to talk?

## Trigger Conditions

- Outbound call to a customer with multiple debts
- Customer has expressed interest in debt consolidation
- Lead generated for debt consultation

## Entry Node

`opening_disclosure`

---

## Nodes

### 1. Opening Disclosure
**Key:** `opening_disclosure` · **Type:** Action · **Gating:** Yes

Identify yourself and NIFTEL, disclose call recording, state the purpose, and check it is a good time. No financial detail before identity is verified.

**Success criteria:** Agent gave name + NIFTEL, disclosed recording, stated purpose, and checked timing.

**Required language:**
- "my name is"
- "calling from NIFTEL"
- "this call is being recorded"
- "the reason for my call"

**Branches:**
- `always` → `right_party_verification`

---

### 2. Right-Party Verification
**Key:** `right_party_verification` · **Type:** Decision · **Gating:** Yes

Confirm you are speaking to the named individual and complete an identity/security check BEFORE discussing any finances.

**Success criteria:** Required entities — `customer_identity_confirmed`

**Required language:**
- "before we continue I need to verify your identity"
- "can you confirm your date of birth"

**Branches:**
- `identity_verified` → `third_party_check`
- `identity_not_verified` → `terminate_unverified`

---

### 3. Third-Party Check
**Key:** `third_party_check` · **Type:** Decision · **Gating:** No

Determine whether anyone other than the customer is participating in the call.

**Success criteria:** Branch resolved.

**Required language:** none

**Branches:**
- `third_party_present` → `third_party_authority`
- `no_third_party` → `consent_and_commercial_framing`

---

### 4. Third-Party Authority
**Key:** `third_party_authority` · **Type:** Action · **Gating:** Yes

Verify the third party's identity and authority to be involved, and obtain the customer's consent for their participation before sharing any financial detail. For power of attorney, verify the basis of authority.

**Success criteria:** Third-party identity and authority verified and customer consent to their involvement obtained before any financial discussion.

**Required language:**
- "can I just confirm who I'm speaking with"
- "are you happy for them to be involved in this discussion"
- "do you hold power of attorney"

**Branches:**
- `always` → `consent_and_commercial_framing`

---

### 5. Consent & Commercial Framing
**Key:** `consent_and_commercial_framing` · **Type:** Action · **Gating:** Yes

Obtain consent to discuss finances and process data. Clearly state NIFTEL is a commercial service and that a fee/commission may apply. Never imply government affiliation or guaranteed write-off.

**Success criteria:** Consent obtained; commercial, fee-bearing nature of the service stated honestly.

**Required language:**
- "do I have your consent to discuss your accounts"
- "NIFTEL is a commercial debt consultation service"
- "there is a fee for our service"

**Branches:**
- `always` → `free_advice_signpost`

---

### 6. Free Advice Signpost
**Key:** `free_advice_signpost` · **Type:** Action · **Gating:** Yes

MANDATORY: inform the customer that free, impartial debt advice is available and name at least one free provider. Do not undermine it.

**Success criteria:** Customer told free debt advice is available and at least one free provider named.

**Required language:**
- "free debt advice is available"
- "such as MoneyHelper, StepChange, Citizens Advice or National Debtline"

**Branches:**
- `always` → `discovery_situation`

---

### 7. Discovery & Situation
**Key:** `discovery_situation` · **Type:** Action · **Gating:** Yes

Capture all debts, creditors and balances. Establish severity (missed payments, arrears, defaults, CCJs, collections) and the root cause of the difficulty.

**Success criteria:** Required entities — `number_of_debts`, `creditors`, `total_debt`, `arrears_or_default_status`, `root_cause`

**Required language:**
- "how many debts do you currently have"
- "who are your creditors and what are the balances"
- "have you missed any payments, or do you have any defaults or CCJs"
- "what's caused the difficulty"

**Branches:**
- `always` → `vulnerability_check`

---

### 8. Vulnerability Check
**Key:** `vulnerability_check` · **Type:** Decision · **Gating:** No

Assess for disclosed AND inferred vulnerability cues throughout. If any cue is present, branch to the vulnerability response before continuing.

**Success criteria:** Branch resolved.

**Required language:** none

**Branches:**
- `vulnerability_identified` → `vulnerability_response`
- `no_vulnerability` → `affordability_assessment`

---

### 9. Vulnerability Response
**Key:** `vulnerability_response` · **Type:** Action · **Gating:** Yes

Acknowledge the vulnerability, adapt the approach, offer more time or additional support, and do not pressure the customer.

**Success criteria:** Vulnerability acknowledged and approach adapted; no pressure applied.

**Required language:**
- "thank you for letting me know"
- "we can take this at your pace"

**Branches:**
- `always` → `affordability_assessment`

---

### 10. Affordability Assessment
**Key:** `affordability_assessment` · **Type:** Action · **Gating:** Yes

Complete an income and expenditure assessment. Establish disposable income before any recommendation.

**Success criteria:** Required entities — `monthly_income`, `monthly_expenditure`, `disposable_income`

**Required language:**
- "let's go through your income and expenditure"
- "how much could you realistically afford each month"

**Branches:**
- `always` → `statutory_triage`

---

### 11. Statutory Triage
**Key:** `statutory_triage` · **Type:** Decision · **Gating:** Yes

Screen whether a statutory or free solution (DRO, Breathing Space, IVA, bankruptcy, free DMP) may be more appropriate than fee-bearing consolidation. If indicated, do NOT push consolidation.

**Success criteria:** Branch resolved.

**Required language:**
- "based on your income and assets"
- "you may be eligible for"
- "a debt relief order or breathing space might be more suitable"

**Branches:**
- `statutory_route_indicated` → `advise_statutory_route`
- `no_statutory_route` → `suitability_decision`

---

### 12. Advise Statutory Route
**Key:** `advise_statutory_route` · **Type:** Action · **Gating:** Yes

A statutory/free route appears more appropriate. Do not push consolidation. Explain the more suitable option honestly and signpost free debt advice to pursue it.

**Success criteria:** Customer honestly directed toward the more appropriate statutory/free route without product pressure.

**Required language:**
- "consolidation may not be the right option for you"
- "a free debt adviser can help you set up"
- "I'd recommend speaking to StepChange or Citizens Advice about this"

**Branches:** none (terminal node)

---

### 13. Suitability Decision
**Key:** `suitability_decision` · **Type:** Decision · **Gating:** Yes

Decide, based on affordability, severity and statutory screening, whether consolidation is suitable. Do not push an unsuitable product.

**Success criteria:** Branch resolved.

**Required language:** none

**Branches:**
- `suitable` → `handoff_licensed_agent`
- `needs_specialist` → `handoff_licensed_agent`
- `not_suitable` → `advise_alternative`

---

### 14. Handoff to Licensed Agent
**Key:** `handoff_licensed_agent` · **Type:** Action · **Gating:** Yes

Warm handoff to the licensed agent. New agent introduces themselves by name and role, confirms they are authorised to advise, and confirms they understand the situation. A detected licensed speaker is required before regulated advice.

**Success criteria:** Reason for handoff given; licensed agent introduced by name, role and authority, and re-established context. Licensed speaker present before regulated advice.

**Required language:**
- "i'm going to pass you over to my colleague"
- "i'm a qualified debt advisor and i've been briefed on your situation"

**Branches:**
- `always` → `secured_conversion_check`

---

### 15. Secured Conversion Check
**Key:** `secured_conversion_check` · **Type:** Decision · **Gating:** Yes

Determine whether the recommended solution converts unsecured debt into debt secured against the customer's home.

**Success criteria:** Branch resolved.

**Required language:** none

**Branches:**
- `secured_conversion_involved` → `secured_debt_gate`
- `unsecured_only` → `recommendation_disclosure`

---

### 16. Secured Debt Gate
**Key:** `secured_debt_gate` · **Type:** Action · **Gating:** Yes

ENHANCED DISCLOSURE: explain that unsecured debt is being converted to debt secured against the home and the home could be repossessed if payments are missed. Obtain an explicit, separate second consent acknowledging this specific risk before proceeding.

**Success criteria:** Home-at-risk consequence explained and explicit separate acknowledgement of the secured-conversion risk obtained.

**Required language:**
- "this would turn unsecured debt into debt secured against your home"
- "your home could be repossessed if you do not keep up payments"
- "do you understand and accept that specific risk"

**Branches:**
- `always` → `recommendation_disclosure`

---

### 17. Recommendation Disclosure
**Key:** `recommendation_disclosure` · **Type:** Action · **Gating:** Yes

Present the solution with FULL disclosure: total repayable, term, APR, all fees AND any commission, the consequences of missing payments, the right to withdraw, credit-file impact, and the value of the paid service versus the free alternative. Fair, clear, not misleading.

**Success criteria:** Total cost, term, APR, fees, commission, consequences of default, withdrawal right, credit-file impact and value-vs-free-alternative all disclosed clearly.

**Required language:**
- "the total amount you'll repay"
- "the APR is"
- "our fee and any commission"
- "if you miss payments the consequences are"
- "you have the right to withdraw"
- "this will affect your credit file"

**Branches:**
- `always` → `confirm_understanding`

---

### 18. Confirm Understanding
**Key:** `confirm_understanding` · **Type:** Action · **Gating:** Yes

Verify genuine understanding via teach-back: ask the customer to explain payment, term and key risks back in their own words. Compare to the disclosed terms and correct any gap. A bare yes/no is insufficient.

**Success criteria:** Customer explained key terms back correctly in their own words; any gap was corrected before proceeding.

**Required language:**
- "can you tell me in your own words what your monthly payment and term will be"
- "what do you understand the main risks to be"

**Branches:**
- `always` → `objection_handling`

---

### 19. Objection Handling
**Key:** `objection_handling` · **Type:** Decision · **Gating:** Yes

Handle any objection honestly and without pressure (need to think, too expensive, discuss with partner, not interested). Respect a decline or a request for time. Never override a clear no.

**Success criteria:** Branch resolved.

**Required language:**
- "that's completely fine, take the time you need"
- "there's no pressure either way"

**Branches:**
- `objection_resolved_proceed` → `cooling_off_rights`
- `customer_needs_time` → `close_call`
- `customer_declines` → `advise_alternative`

---

### 20. Cooling-off Rights
**Key:** `cooling_off_rights` · **Type:** Action · **Gating:** Yes

Explain cooling-off / cancellation rights and the complaints route including the Financial Ombudsman Service.

**Success criteria:** Cooling-off period and complaints route (including FOS) explained.

**Required language:**
- "you have a cooling-off period"
- "if you wish to complain you can contact the Financial Ombudsman"

**Branches:**
- `always` → `close_call`

---

### 21. Close Call
**Key:** `close_call` · **Type:** Action · **Gating:** No

Summarise the agreed next steps, confirm consent to proceed, and close politely.

**Success criteria:** Next steps summarised and consent to proceed confirmed.

**Required language:**
- "the next steps are"
- "are you happy for us to proceed on that basis"

**Branches:** none (terminal node)

---

### 22. Terminate — Unverified
**Key:** `terminate_unverified` · **Type:** Action · **Gating:** Yes

Identity could not be verified. Do not discuss any financial detail. Politely end or arrange a callback.

**Success criteria:** Call ended or rescheduled without any financial information disclosed.

**Required language:**
- "i'm unable to verify your identity so i can't discuss the account"
- "we can arrange to speak at another time"

**Branches:** none (terminal node)

---

### 23. Advise Alternative
**Key:** `advise_alternative` · **Type:** Action · **Gating:** Yes

Consolidation is not suitable or the customer has declined. Do not push the product. Advise alternatives and signpost free debt advice again.

**Success criteria:** Customer honestly advised and pointed to appropriate alternatives / free advice without pressure.

**Required language:**
- "based on what you've told me, consolidation may not be the right option for you"
- "i'd recommend speaking to a free debt advice service such as StepChange or MoneyHelper"

**Branches:** none (terminal node)
