import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export type XeroConnectionRecord = {
  connectedAt: string;
  tenantId: string;
  tenantName: string;
  tenantType?: string;
  expiresAt?: string;
};

type Persisted = {
  lastState?: string;
  lastConnected?: XeroConnectionRecord;
};

const stateDir = path.join(process.cwd(), '.runtime');
const stateFile = path.join(stateDir, 'xero-connection.json');

function ensureDir() {
  fs.mkdirSync(stateDir, { recursive: true });
}

function readPersisted(): Persisted {
  try {
    return JSON.parse(fs.readFileSync(stateFile, 'utf8')) as Persisted;
  } catch {
    return {};
  }
}

function writePersisted(payload: Persisted) {
  ensureDir();
  fs.writeFileSync(stateFile, JSON.stringify(payload, null, 2), 'utf8');
}

export function createOAuthState() {
  const state = crypto.randomBytes(24).toString('hex');
  const current = readPersisted();
  writePersisted({ ...current, lastState: state });
  return state;
}

export function consumeOAuthState(received?: string | null) {
  const current = readPersisted();
  const ok = Boolean(received && current.lastState && received === current.lastState);
  writePersisted({ ...current, lastState: undefined });
  return ok;
}

export function saveConnection(record: XeroConnectionRecord) {
  const current = readPersisted();
  writePersisted({ ...current, lastConnected: record });
}

export function getConnection() {
  return readPersisted().lastConnected;
}
