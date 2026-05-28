import fs from 'fs';
import path from 'path';

export type IntegrationConnection = {
  connected: boolean;
  connectedAt?: string;
  accountName?: string;
  accountId?: string;
  detail?: string;
};

type Persisted = Record<string, IntegrationConnection>;

const stateDir = path.join(process.cwd(), '.runtime');
const stateFile = path.join(stateDir, 'integrations.json');

function ensureDir() {
  fs.mkdirSync(stateDir, { recursive: true });
}

function readAll(): Persisted {
  try {
    return JSON.parse(fs.readFileSync(stateFile, 'utf8')) as Persisted;
  } catch {
    return {};
  }
}

function writeAll(payload: Persisted) {
  ensureDir();
  fs.writeFileSync(stateFile, JSON.stringify(payload, null, 2), 'utf8');
}

export function getIntegration(key: string): IntegrationConnection {
  const all = readAll();
  return all[key] ?? { connected: false };
}

export function setIntegration(key: string, value: IntegrationConnection) {
  const all = readAll();
  all[key] = value;
  writeAll(all);
}
