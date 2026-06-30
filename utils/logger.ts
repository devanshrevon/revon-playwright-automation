import * as fs from 'fs';
import * as path from 'path';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LOG_LEVEL = (process.env.LOG_LEVEL || 'info') as LogLevel;
const LOGS_DIR = path.resolve(process.cwd(), 'logs');

const levels: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };

function shouldLog(level: LogLevel): boolean {
  return levels[level] >= levels[LOG_LEVEL];
}

function timestamp(): string {
  return new Date().toISOString();
}

function formatMessage(level: LogLevel, context: string, message: string): string {
  return `[${timestamp()}] [${level.toUpperCase().padEnd(5)}] [${context}] ${message}`;
}

function writeToFile(line: string): void {
  try {
    if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });
    const file = path.join(LOGS_DIR, `test-run-${new Date().toISOString().slice(0, 10)}.log`);
    fs.appendFileSync(file, line + '\n', 'utf8');
  } catch {
    // Non-fatal: log to console only if file write fails
  }
}

export function createLogger(context: string) {
  return {
    debug(message: string) {
      if (!shouldLog('debug')) return;
      const line = formatMessage('debug', context, message);
      console.debug(line);
      writeToFile(line);
    },
    info(message: string) {
      if (!shouldLog('info')) return;
      const line = formatMessage('info', context, message);
      console.info(line);
      writeToFile(line);
    },
    warn(message: string) {
      if (!shouldLog('warn')) return;
      const line = formatMessage('warn', context, message);
      console.warn(line);
      writeToFile(line);
    },
    error(message: string, err?: unknown) {
      const detail = err instanceof Error ? ` | ${err.message}` : '';
      const line = formatMessage('error', context, message + detail);
      console.error(line);
      writeToFile(line);
    },
    step(stepName: string) {
      this.info(`→ ${stepName}`);
    },
  };
}
