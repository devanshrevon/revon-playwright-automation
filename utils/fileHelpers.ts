import * as fs from 'fs';
import * as path from 'path';

const PROJECT_ROOT = path.resolve(__dirname, '..');

/** Resolve a path relative to the project root */
export function resolveFromRoot(...segments: string[]): string {
  return path.resolve(PROJECT_ROOT, ...segments);
}

/** Return the SOP file path for use in file upload tests */
export function getSopFilePath(): string {
  return resolveFromRoot('resources', 'SOP', 'sop.md');
}

/** Return the transcript JSON file path */
export function getTranscriptFilePath(): string {
  return resolveFromRoot('resources', 'transcript', '7429076382.json');
}

/** Return the sample QA Analytics CSV path */
export function getQAMetadataCSVPath(): string {
  return resolveFromRoot('data', 'csv', 'sample-qa-metadata.csv');
}

/** Read a JSON file and return parsed content */
export function readJson<T = unknown>(filePath: string): T {
  const content = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(content) as T;
}

/** Write JSON to file, creating parent directories as needed */
export function writeJson(filePath: string, data: unknown): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

/** Append to a JSON array file (for knowledge base appending) */
export function appendToJsonArray(filePath: string, item: unknown): void {
  let arr: unknown[] = [];
  if (fs.existsSync(filePath)) {
    arr = readJson<unknown[]>(filePath);
  }
  arr.push(item);
  writeJson(filePath, arr);
}

/** Ensure directory exists */
export function ensureDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/** Save a screenshot to the screenshots directory */
export function screenshotPath(name: string): string {
  const dir = resolveFromRoot('reports', 'screenshots');
  ensureDir(dir);
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  return path.join(dir, `${name}-${ts}.png`);
}

/** Discover all files under a directory matching an extension list */
export function discoverFiles(dir: string, extensions: string[]): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...discoverFiles(fullPath, extensions));
    } else if (extensions.some((ext) => entry.name.toLowerCase().endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results;
}

/** Read transcript JSON and convert to plain-text dialog format for paste */
export function transcriptToPlainText(transcriptPath: string): string {
  interface Segment { speaker: string; text: string; }
  interface Transcript { segments: Segment[] }
  const data = readJson<Transcript>(transcriptPath);
  if (!data.segments || !Array.isArray(data.segments)) {
    return fs.readFileSync(transcriptPath, 'utf8');
  }
  return data.segments
    .map((s) => `${s.speaker === 'SPEAKER_00' ? 'Agent' : 'Customer'}: ${s.text}`)
    .join('\n');
}

/** Check if knowledge checkpoint exists (for discovery resumption) */
export function hasCheckpoint(knowledgeDir: string): boolean {
  return fs.existsSync(path.join(knowledgeDir, 'checkpoint.json'));
}

/** Load checkpoint data */
export function loadCheckpoint(knowledgeDir: string): Record<string, unknown> {
  const file = path.join(knowledgeDir, 'checkpoint.json');
  if (!fs.existsSync(file)) return {};
  return readJson<Record<string, unknown>>(file);
}

/** Save checkpoint data */
export function saveCheckpoint(knowledgeDir: string, data: Record<string, unknown>): void {
  const file = path.join(knowledgeDir, 'checkpoint.json');
  writeJson(file, { ...data, lastUpdated: new Date().toISOString() });
}
