/** Unique-name generator seeded on timestamp + counter to avoid conflicts across test runs */

let counter = 0;

function nextSuffix(): string {
  counter++;
  const ts = Date.now().toString(36).slice(-5).toUpperCase();
  return `${ts}${counter}`;
}

export interface AgentData {
  name: string;
  email: string;
  phone: string;
  type: 'human' | 'bot' | 'hybrid';
}

export interface CohortData {
  name: string;
  description: string;
}

export interface CallTypeData {
  name: string;
  riskLevel: 'low' | 'medium' | 'high';
  businessGoal: string;
}

export interface ScenarioData {
  title: string;
  objective: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface AssessmentData {
  moduleTitle: string;
}

export interface ApiKeyData {
  name: string;
}

/** Build a unique agent for a test run */
export function buildAgent(overrides: Partial<AgentData> = {}): AgentData {
  const suffix = nextSuffix();
  return {
    name: `Test Agent ${suffix}`,
    email: `agent.${suffix.toLowerCase()}@test.revon.ai`,
    phone: `+447700${suffix.replace(/[^0-9]/g, '').padStart(6, '0').slice(-6)}`,
    type: 'human',
    ...overrides,
  };
}

/** Build a unique cohort for a test run */
export function buildCohort(overrides: Partial<CohortData> = {}): CohortData {
  const suffix = nextSuffix();
  return {
    name: `Test Cohort ${suffix}`,
    description: `Automated test cohort created at ${new Date().toISOString()}`,
    ...overrides,
  };
}

/** Build a unique Call Type for a test run */
export function buildCallType(overrides: Partial<CallTypeData> = {}): CallTypeData {
  const suffix = nextSuffix();
  return {
    name: `Debt Consolidation Call ${suffix}`,
    riskLevel: 'high',
    businessGoal: 'Evaluate agent compliance with debt consolidation SOP',
    ...overrides,
  };
}

/** Build a unique Scenario */
export function buildScenario(overrides: Partial<ScenarioData> = {}): ScenarioData {
  const suffix = nextSuffix();
  return {
    title: `Refund Request Scenario ${suffix}`,
    objective: 'Handle a customer requesting a refund for a late delivery',
    difficulty: 'medium',
    ...overrides,
  };
}

/** Build a unique Assessment module */
export function buildAssessment(overrides: Partial<AssessmentData> = {}): AssessmentData {
  const suffix = nextSuffix();
  return {
    moduleTitle: `Compliance Assessment ${suffix}`,
    ...overrides,
  };
}

/** Build a unique API key name */
export function buildApiKey(overrides: Partial<ApiKeyData> = {}): ApiKeyData {
  const suffix = nextSuffix();
  return {
    name: `test-key-${suffix.toLowerCase()}`,
    ...overrides,
  };
}

/** A short sample transcript for paste-transcript tests (formatted as plain text dialog) */
export function getSampleTranscriptText(): string {
  return `Agent: Hello, my name is Sarah and I'm calling from NIFTEL Debt Consultation. This call is being recorded for quality and compliance. The reason for my call is to see whether consolidating your existing debts into a single, more manageable arrangement could help you. Is now a good time to talk?
Customer: Yes, now is fine.
Agent: Before we continue I need to verify your identity. Can you confirm your date of birth?
Customer: Yes, it's the 15th of March 1985.
Agent: Thank you. Do I have your consent to discuss your accounts and process your data today?
Customer: Yes, that's fine.
Agent: I should let you know that free debt advice is available from services such as MoneyHelper, StepChange, Citizens Advice or National Debtline. NIFTEL is a commercial debt consultation service and there is a fee for our service. How many debts do you currently have?
Customer: I have three debts.
Agent: Who are your creditors and what are the balances?
Customer: Barclays credit card around £4,000, a personal loan with HSBC about £8,000, and a catalogue debt of £1,200.
Agent: Thank you. Have you missed any payments, or do you have any defaults or CCJs?
Customer: I missed two payments on the credit card last month.
Agent: What's caused the difficulty?
Customer: My hours were cut at work.
Agent: I understand. Let's go through your income and expenditure. How much could you realistically afford each month?
Customer: Maybe around £250.
Agent: Based on your income and assets, consolidation appears suitable. I'm going to pass you over to my colleague who can provide more detail.
Advisor: Hi, I'm a qualified debt advisor and I've been briefed on your situation. The total amount you'll repay would be £14,500 over 60 months. The APR is 12.9%. Our fee and any commission will be explained in the full agreement. If you miss payments the consequences are further charges and credit file impact. You have the right to withdraw within 14 days. This will affect your credit file. Do you understand and accept that specific risk?
Customer: Yes, I understand.
Advisor: Can you tell me in your own words what your monthly payment and term will be?
Customer: I'll pay around £242 a month for 5 years.
Advisor: That's correct. What do you understand the main risks to be?
Customer: That I could end up paying more if I miss payments and it affects my credit.
Advisor: There's no pressure either way. You have a cooling-off period of 14 days. If you wish to complain you can contact the Financial Ombudsman. The next steps are we'll send you the full agreement documents. Are you happy for us to proceed on that basis?
Customer: Yes, please proceed.
Agent: Thank you. Have a great day.`;
}
