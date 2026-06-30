import * as path from 'path';

const PROJECT_ROOT = path.resolve(__dirname, '..');

export const ENV = {
  WEB_APP_URL: process.env.WEB_APP_URL || 'https://v10-frontend-v10.up.railway.app',
  API_BASE_URL: process.env.API_BASE_URL || 'https://revon-coach-v10.up.railway.app/v1',
  LOGIN_EMAIL: process.env.LOGIN_EMAIL || 'ram@niftel.com',
  LOGIN_PASSWORD: process.env.LOGIN_PASSWORD || 'devansh21',
};

export const FILES = {
  SOP_MD: path.join(PROJECT_ROOT, 'resources', 'SOP', 'sop.md'),
  SOP_JSON: path.join(PROJECT_ROOT, 'resources', 'SOP', 'sop.json'),
  TRANSCRIPT_JSON: path.join(PROJECT_ROOT, 'resources', 'transcript', '7429076382.json'),
  QA_METADATA_CSV: path.join(PROJECT_ROOT, 'data', 'csv', 'sample-qa-metadata.csv'),
};

export const TIMEOUTS = {
  DEFAULT: parseInt(process.env.DEFAULT_TIMEOUT || '30000', 10),
  NAVIGATION: parseInt(process.env.NAVIGATION_TIMEOUT || '60000', 10),
  AI_GENERATION: 120000,
  INDEXING: 120000,
  EVALUATION: 120000,
};

export const CALL_TYPE_NAMES = {
  DEBT_CONSOLIDATION: 'NIFTEL Debt Consolidation',
};

export const AGENT_TYPES = ['human', 'bot', 'hybrid'] as const;
export type AgentType = typeof AGENT_TYPES[number];

export const RISK_LEVELS = ['low', 'medium', 'high'] as const;
export type RiskLevel = typeof RISK_LEVELS[number];
